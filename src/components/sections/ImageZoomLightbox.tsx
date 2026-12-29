import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  ArrowLeft,
  ArrowRight,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  Moon,
  Sun,
  X,
} from "@phosphor-icons/react"
import type { Language } from "@/context/LanguageContext"
import { UI_COPY } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

export interface ZoomLightboxItem {
  id: string
  src: string
  darkSrc?: string
  title: string
  caption?: string
  alt: string
  badge?: string
}

interface ImageZoomLightboxProps {
  items: ZoomLightboxItem[]
  activeIndex: number
  open: boolean
  onIndexChange: (nextIndex: number) => void
  onClose: () => void
  language: Language
  allowSurfaceToggle?: boolean
  defaultSurface?: "light" | "dark"
}

const ZOOM_LEVELS = [1, 1.75, 2.5] as const

export function ImageZoomLightbox({
  items,
  activeIndex,
  open,
  onIndexChange,
  onClose,
  language,
  allowSurfaceToggle = false,
  defaultSurface = "light",
}: ImageZoomLightboxProps) {
  const copy = UI_COPY[language].caseStudy
  const total = items.length
  const safeIndex = total > 0 ? Math.min(Math.max(activeIndex, 0), total - 1) : 0
  const activeItem = items[safeIndex]

  const [zoomIndex, setZoomIndex] = useState(0)
  const [surface, setSurface] = useState<"light" | "dark">(defaultSurface)

  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const zoom = ZOOM_LEVELS[zoomIndex] ?? 1

  const handleClose = useCallback(() => {
    setZoomIndex(0)
    onClose()
  }, [onClose])

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total === 0) return
      const wrapped = ((nextIndex % total) + total) % total
      setZoomIndex(0)
      onIndexChange(wrapped)
    },
    [onIndexChange, total]
  )

  const zoomIn = useCallback(() => {
    setZoomIndex((prev) => Math.min(prev + 1, ZOOM_LEVELS.length - 1))
  }, [])

  const zoomOut = useCallback(() => {
    setZoomIndex((prev) => Math.max(prev - 1, 0))
  }, [])

  const toggleImageZoom = () => {
    setZoomIndex((prev) => (prev === 0 ? 1 : 0))
  }

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        handleClose()
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        goTo(safeIndex - 1)
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        goTo(safeIndex + 1)
      } else if (event.key === "Home") {
        event.preventDefault()
        goTo(0)
      } else if (event.key === "End") {
        event.preventDefault()
        goTo(total - 1)
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault()
        zoomIn()
      } else if (event.key === "-") {
        event.preventDefault()
        zoomOut()
      } else if (event.key === "0") {
        event.preventDefault()
        setZoomIndex(0)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [goTo, handleClose, open, safeIndex, total, zoomIn, zoomOut])

  if (!open || !activeItem || typeof document === "undefined") {
    return null
  }

  const counterText = `${String(safeIndex + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      data-lenis-prevent=""
      className="fixed inset-0 z-[100] flex flex-col bg-lightbox-backdrop text-lightbox-foreground"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lightbox-border px-4 py-3 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 rounded-full border border-lightbox-border-strong bg-lightbox-surface px-3 py-1 text-xs font-medium tabular-nums text-lightbox-foreground">
            {activeItem.badge ?? counterText}
          </span>
          <p className="truncate text-sm font-semibold text-lightbox-foreground md:text-[15px]">
            {activeItem.title}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Surface Toggle (Light / Dark preview canvas) */}
          {allowSurfaceToggle && (
            <div
              role="group"
              aria-label={`${copy.lightSurface} / ${copy.darkSurface}`}
              className="flex items-center rounded-full border border-lightbox-border bg-lightbox-surface p-0.5"
            >
              <button
                type="button"
                onClick={() => setSurface("light")}
                aria-label={copy.lightSurface}
                aria-pressed={surface === "light"}
                className={cn(
                  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lightbox-foreground",
                  surface === "light"
                    ? "bg-bc-canvas text-as-black"
                    : "text-lightbox-muted hover:text-lightbox-foreground"
                )}
              >
                <Sun className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSurface("dark")}
                aria-label={copy.darkSurface}
                aria-pressed={surface === "dark"}
                className={cn(
                  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lightbox-foreground",
                  surface === "dark"
                    ? "bg-lightbox-foreground/20 text-lightbox-foreground"
                    : "text-lightbox-muted hover:text-lightbox-foreground"
                )}
              >
                <Moon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Zoom Controls */}
          <div className="flex items-center gap-1 rounded-full border border-lightbox-border bg-lightbox-surface p-0.5">
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoomIndex === 0}
              aria-label={copy.zoomOut}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-lightbox-foreground transition-colors hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lightbox-foreground disabled:cursor-not-allowed disabled:opacity-35"
            >
              <MagnifyingGlassMinus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoomIndex(0)}
              aria-label={copy.resetZoom}
              className="min-w-12 cursor-pointer rounded-full px-2 py-1 text-center font-mono text-xs font-medium tabular-nums text-lightbox-foreground transition-colors hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lightbox-foreground"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={zoomIn}
              disabled={zoomIndex === ZOOM_LEVELS.length - 1}
              aria-label={copy.zoomIn}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-lightbox-foreground transition-colors hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lightbox-foreground disabled:cursor-not-allowed disabled:opacity-35"
            >
              <MagnifyingGlassPlus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Close Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label={copy.photoCloseLightbox}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-surface text-lightbox-foreground transition-colors hover:border-lightbox-foreground/70 hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Zoomable Stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center gap-2 px-3 py-4 md:gap-5 md:px-6">
        {total > 1 && (
          <button
            type="button"
            onClick={() => goTo(safeIndex - 1)}
            aria-label={copy.carouselPreviousSlide}
            className="z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-surface/90 text-lightbox-foreground shadow-lg transition-colors hover:border-lightbox-foreground/70 hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div
          data-lenis-prevent=""
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose()
            }
          }}
          className={cn(
            "flex h-full max-h-[70vh] min-w-0 flex-1 rounded-2xl border border-lightbox-border shadow-2xl transition-colors duration-200",
            surface === "light" ? "bg-bc-canvas" : "bg-lightbox-surface",
            zoom > 1
              ? "items-start justify-start overflow-auto p-6"
              : "items-center justify-center overflow-hidden p-5 md:p-10"
          )}
        >
          <button
            type="button"
            onClick={toggleImageZoom}
            aria-label={zoom > 1 ? copy.resetZoom : copy.zoomIn}
            style={
              zoom > 1
                ? { width: `${zoom * 100}%`, minWidth: `${zoom * 100}%` }
                : undefined
            }
            className={cn(
              "flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
              zoom > 1
                ? "cursor-zoom-out"
                : "h-full w-full cursor-zoom-in"
            )}
          >
            <img
              src={assetUrl(
                surface === "dark" && activeItem.darkSrc
                  ? activeItem.darkSrc
                  : activeItem.src
              )}
              alt={activeItem.alt}
              title={activeItem.alt}
              draggable={false}
              className={cn(
                "select-none object-contain transition-all duration-200 motion-reduce:transition-none",
                zoom > 1
                  ? "h-auto w-full max-w-none"
                  : "max-h-full max-w-full"
              )}
            />
          </button>
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={() => goTo(safeIndex + 1)}
            aria-label={copy.carouselNextSlide}
            className="z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-surface/90 text-lightbox-foreground shadow-lg transition-colors hover:border-lightbox-foreground/70 hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Caption + Thumbnail Strip */}
      <div className="flex flex-col items-center gap-3 border-t border-lightbox-border px-4 py-3 md:px-6">
        {activeItem.caption && (
          <p
            aria-live="polite"
            className="max-w-2xl text-center text-xs leading-relaxed text-lightbox-muted md:text-sm"
          >
            {activeItem.caption}
          </p>
        )}

        {total > 1 && (
          <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item, idx) => {
              const isActive = idx === safeIndex
              return (
                <button
                  key={`zoom-thumb-${item.id}`}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={copy.carouselGoToSlide(idx + 1, total)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border p-1 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground",
                    surface === "light" ? "bg-bc-canvas" : "bg-lightbox-surface",
                    isActive
                      ? "border-as-purple-light opacity-100 ring-2 ring-as-purple-light/70 ring-offset-2 ring-offset-lightbox-backdrop"
                      : "border-lightbox-border opacity-55 hover:opacity-95"
                  )}
                >
                  <img
                    src={assetUrl(
                      surface === "dark" && item.darkSrc
                        ? item.darkSrc
                        : item.src
                    )}
                    alt=""
                    aria-hidden="true"
                    className="size-full object-contain"
                  />
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}
