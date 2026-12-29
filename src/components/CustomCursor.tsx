import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useLocation } from "react-router-dom"
import { ArrowUpRight, Clock } from "@phosphor-icons/react"
import { useLanguage } from "@/context/LanguageContext"
import { UI_COPY } from "@/data/portfolio"
import { cn } from "@/lib/utils"

function isFinePointerAndMotionAllowed() {
  if (typeof window === "undefined") return false
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

type CardHoverMode = "none" | "project" | "in-progress"

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, summary, label[for]'

export function CustomCursor() {
  const { language } = useLanguage()
  const { pathname } = useLocation()
  const cursorCopy = UI_COPY[language].cursor

  const [enabled, setEnabled] = useState(isFinePointerAndMotionAllowed)
  const [visibleState, setVisibleState] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [interactiveHoverState, setInteractiveHoverState] = useState<{
    path: string
    active: boolean
  }>({
    path: pathname,
    active: false,
  })
  const [cardHoverState, setCardHoverState] = useState<{
    path: string
    mode: CardHoverMode
  }>({
    path: pathname,
    mode: "none",
  })

  const isVisible = enabled && visibleState
  const isInteractiveHover =
    enabled &&
    interactiveHoverState.path === pathname &&
    interactiveHoverState.active
  const cardHoverMode: CardHoverMode =
    enabled && cardHoverState.path === pathname ? cardHoverState.mode : "none"
  const isCardHover = cardHoverMode !== "none"
  const activeLabel =
    cardHoverMode === "in-progress"
      ? cursorCopy.inProgress
      : cursorCopy.viewProject

  const pathnameRef = useRef(pathname)
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const isVisibleRef = useRef(false)
  const cardHoverModeRef = useRef<CardHoverMode>("none")
  const isInteractiveHoverRef = useRef(false)
  const posRef = useRef({
    pointerX: -100,
    pointerY: -100,
  })

  useEffect(() => {
    pathnameRef.current = pathname
    cardHoverModeRef.current = "none"
    isInteractiveHoverRef.current = false
  }, [pathname])

  useEffect(() => {
    if (typeof window === "undefined") return

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)")
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const handleCapabilityChange = () => {
      const nextEnabled = pointerQuery.matches && !motionQuery.matches
      setEnabled(nextEnabled)
      if (!nextEnabled) {
        isVisibleRef.current = false
        cardHoverModeRef.current = "none"
        isInteractiveHoverRef.current = false
        setVisibleState(false)
        setPressed(false)
        setInteractiveHoverState({ path: pathnameRef.current, active: false })
        setCardHoverState({ path: pathnameRef.current, mode: "none" })
      }
    }

    pointerQuery.addEventListener("change", handleCapabilityChange)
    motionQuery.addEventListener("change", handleCapabilityChange)

    return () => {
      pointerQuery.removeEventListener("change", handleCapabilityChange)
      motionQuery.removeEventListener("change", handleCapabilityChange)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const root = document.documentElement
    root.classList.add("custom-cursor-active")

    const setCardMode = (next: CardHoverMode) => {
      if (cardHoverModeRef.current !== next) {
        cardHoverModeRef.current = next
        setCardHoverState({ path: pathnameRef.current, mode: next })
      }
    }

    const setInteractiveState = (next: boolean) => {
      if (isInteractiveHoverRef.current !== next) {
        isInteractiveHoverRef.current = next
        setInteractiveHoverState({ path: pathnameRef.current, active: next })
      }
    }

    const updateHoverFromElement = (el: Element | null) => {
      const mode: CardHoverMode = el?.closest('[data-cursor="project"]')
        ? "project"
        : el?.closest('[data-cursor="in-progress"]')
          ? "in-progress"
          : "none"
      const overInteractive =
        mode === "none" && Boolean(el?.closest(INTERACTIVE_SELECTOR))
      setCardMode(mode)
      setInteractiveState(overInteractive)
    }

    const applyTransform = (x: number, y: number) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return
      }

      const targetEl = e.target instanceof Element ? e.target : null
      updateHoverFromElement(targetEl)

      posRef.current.pointerX = e.clientX
      posRef.current.pointerY = e.clientY
      applyTransform(e.clientX, e.clientY)

      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        setVisibleState(true)
      }
    }

    const handleScroll = () => {
      if (!isVisibleRef.current) return
      const { pointerX, pointerY } = posRef.current
      const el = document.elementFromPoint(pointerX, pointerY)
      updateHoverFromElement(el)
    }

    const handlePointerDown = () => setPressed(true)
    const handlePointerUp = () => setPressed(false)

    const hideCursor = () => {
      if (isVisibleRef.current) {
        isVisibleRef.current = false
        setVisibleState(false)
      }
      setCardMode("none")
      setInteractiveState(false)
      setPressed(false)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("pointerdown", handlePointerDown, { passive: true })
    window.addEventListener("pointerup", handlePointerUp, { passive: true })
    document.addEventListener("mouseleave", hideCursor)
    window.addEventListener("blur", hideCursor)

    return () => {
      root.classList.remove("custom-cursor-active")
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("pointerdown", handlePointerDown)
      window.removeEventListener("pointerup", handlePointerUp)
      document.removeEventListener("mouseleave", hideCursor)
      window.removeEventListener("blur", hideCursor)
    }
  }, [enabled])

  if (!enabled || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-200 will-change-transform",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      <div
        className={cn(
          "inline-grid items-center rounded-full bg-cursor-accent text-cursor-accent-foreground transition-[grid-template-columns,height,padding,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isCardHover
            ? "h-10 grid-cols-[1fr] px-4"
            : "h-4 grid-cols-[0fr] px-2",
          !isCardHover && isInteractiveHover && "scale-[1.35]",
          pressed && "scale-90"
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-[0.875rem] font-medium leading-none tracking-tight">
          <span
            className={cn(
              "transition-opacity duration-200",
              isCardHover ? "opacity-100 delay-75" : "opacity-0"
            )}
          >
            {activeLabel}
          </span>
          {cardHoverMode === "in-progress" ? (
            <Clock
              className={cn(
                "size-4 shrink-0 transition-opacity duration-200",
                isCardHover ? "opacity-100 delay-75" : "opacity-0"
              )}
              weight="bold"
              aria-hidden="true"
            />
          ) : (
            <ArrowUpRight
              className={cn(
                "size-4 shrink-0 transition-opacity duration-200",
                isCardHover ? "opacity-100 delay-75" : "opacity-0"
              )}
              weight="bold"
              aria-hidden="true"
            />
          )}
        </span>
      </div>
    </div>,
    document.body
  )
}
