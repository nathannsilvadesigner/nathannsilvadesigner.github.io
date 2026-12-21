import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useLocation } from "react-router-dom"
import { ArrowUpRight } from "@phosphor-icons/react"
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

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, summary, label[for]'

export function CustomCursor() {
  const { language } = useLanguage()
  const { pathname } = useLocation()
  const label = UI_COPY[language].cursor.viewProject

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
  const [projectHoverState, setProjectHoverState] = useState<{
    path: string
    active: boolean
  }>({
    path: pathname,
    active: false,
  })

  const isVisible = enabled && visibleState
  const isInteractiveHover =
    enabled &&
    interactiveHoverState.path === pathname &&
    interactiveHoverState.active
  const isProjectHover =
    enabled &&
    projectHoverState.path === pathname &&
    projectHoverState.active

  const pathnameRef = useRef(pathname)
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const isVisibleRef = useRef(false)
  const isProjectHoverRef = useRef(false)
  const isInteractiveHoverRef = useRef(false)
  const posRef = useRef({
    pointerX: -100,
    pointerY: -100,
  })

  useEffect(() => {
    pathnameRef.current = pathname
    isProjectHoverRef.current = false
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
        isProjectHoverRef.current = false
        isInteractiveHoverRef.current = false
        setVisibleState(false)
        setPressed(false)
        setInteractiveHoverState({ path: pathnameRef.current, active: false })
        setProjectHoverState({ path: pathnameRef.current, active: false })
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

    const setProjectState = (next: boolean) => {
      if (isProjectHoverRef.current !== next) {
        isProjectHoverRef.current = next
        setProjectHoverState({ path: pathnameRef.current, active: next })
      }
    }

    const setInteractiveState = (next: boolean) => {
      if (isInteractiveHoverRef.current !== next) {
        isInteractiveHoverRef.current = next
        setInteractiveHoverState({ path: pathnameRef.current, active: next })
      }
    }

    const updateHoverFromElement = (el: Element | null) => {
      const overProject = Boolean(el?.closest('[data-cursor="project"]'))
      const overInteractive =
        !overProject && Boolean(el?.closest(INTERACTIVE_SELECTOR))
      setProjectState(overProject)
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
      setProjectState(false)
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
          isProjectHover
            ? "h-10 grid-cols-[1fr] px-4"
            : "h-4 grid-cols-[0fr] px-2",
          !isProjectHover && isInteractiveHover && "scale-[1.35]",
          pressed && "scale-90"
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-[0.875rem] font-medium leading-none tracking-tight">
          <span
            className={cn(
              "transition-opacity duration-200",
              isProjectHover ? "opacity-100 delay-75" : "opacity-0"
            )}
          >
            {label}
          </span>
          <ArrowUpRight
            className={cn(
              "size-4 shrink-0 transition-opacity duration-200",
              isProjectHover ? "opacity-100 delay-75" : "opacity-0"
            )}
            weight="bold"
            aria-hidden="true"
          />
        </span>
      </div>
    </div>,
    document.body
  )
}
