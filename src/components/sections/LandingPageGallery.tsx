import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  ArrowLeft,
  ArrowRight,
  ArrowsOutSimple,
  X,
} from "@phosphor-icons/react"
import type { Language } from "@/context/LanguageContext"
import { UI_COPY, type CaseLandingPageItem } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"

interface LandingPageGalleryProps {
  items: CaseLandingPageItem[]
  language: Language
  columns?: 2 | 3
}

export function LandingPageGallery({
  items,
  language,
  columns = 2,
}: LandingPageGalleryProps) {
  const copy = UI_COPY[language].caseStudy
  const total = items.length
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0
  const activeItem = items[safeIndex]

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (total === 0) return
      const wrapped = ((nextIndex % total) + total) % total
      setActiveIndex(wrapped)
    },
    [total]
  )

  const openLightbox = (index: number, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl
    setActiveIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  // Reset vertical scroll position to top whenever user switches landing pages
  useEffect(() => {
    if (!lightboxOpen || !scrollContainerRef.current) return
    scrollContainerRef.current.scrollTop = 0
  }, [activeIndex, lightboxOpen])

  // Focus management and keyboard navigation inside full-page lightbox
  useEffect(() => {
    if (!lightboxOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        goToIndex(safeIndex - 1)
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        goToIndex(safeIndex + 1)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [lightboxOpen, safeIndex, goToIndex, closeLightbox])

  return (
    <>
      <div
        className={
          columns === 3
            ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : "grid grid-cols-1 gap-6 md:grid-cols-2"
        }
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => openLightbox(index, e.currentTarget)}
            aria-label={`${item.title[language]} — ${copy.viewFullPage}`}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card text-left transition-colors duration-200 hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {/* Compact browser chrome bar */}
            <div className="flex w-full items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-1.5"
                >
                  <span className="size-2.5 rounded-full bg-border-strong" />
                  <span className="size-2.5 rounded-full bg-border-strong" />
                  <span className="size-2.5 rounded-full bg-border-strong" />
                </span>
                <span className="truncate text-xs font-semibold text-foreground md:text-[13px]">
                  {item.title[language]}
                </span>
              </div>

              <span className="shrink-0 rounded-full border border-border bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {copy.fullPageBadge}
              </span>
            </div>

            {/* Hero top-fold preview */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/20">
              <img
                src={assetUrl(item.src)}
                alt={item.alt[language]}
                title={item.alt[language]}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              {/* Subtle bottom gradient + hover pill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/75 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                <ArrowsOutSimple className="size-3.5" aria-hidden="true" />
                <span>{copy.viewFullPage}</span>
              </span>
            </div>

            {/* Footer caption strip */}
            <div className="border-t border-border/70 px-4 py-3">
              <p className="text-xs leading-relaxed text-muted-foreground md:text-[13px]">
                {item.subtitle[language]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Full-page scrollable lightbox portal */}
      {lightboxOpen &&
        activeItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title[language]}
            className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-xs"
          >
            {/* Top sticky toolbar */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-black/80 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                <span className="w-fit shrink-0 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs font-medium tabular-nums text-white/90">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {activeItem.title[language]}
                  </p>
                  <p className="hidden truncate text-xs text-white/65 sm:block">
                    {copy.scrollToExplorePage}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => goToIndex(safeIndex - 1)}
                      aria-label={copy.carouselPreviousSlide}
                      className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToIndex(safeIndex + 1)}
                      aria-label={copy.carouselNextSlide}
                      className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={copy.photoCloseLightbox}
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Vertically scrollable full landing page viewport */}
            <div
              ref={scrollContainerRef}
              data-lenis-prevent
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  closeLightbox()
                }
              }}
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-8"
            >
              <img
                src={assetUrl(activeItem.src)}
                alt={activeItem.alt[language]}
                className="mx-auto block h-auto w-full max-w-4xl rounded-lg bg-white shadow-2xl"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
