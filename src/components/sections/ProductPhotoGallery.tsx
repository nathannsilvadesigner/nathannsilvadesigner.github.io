import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  ArrowLeft,
  ArrowRight,
  ArrowsOutSimple,
  Image as ImageIcon,
  X,
} from "@phosphor-icons/react"
import type { Language } from "@/context/LanguageContext"
import { UI_COPY, type CaseCarouselDeck } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

interface ProductPhotoGalleryProps {
  deck: CaseCarouselDeck
  language: Language
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function ProductPhotoGallery({
  deck,
  language,
}: ProductPhotoGalleryProps) {
  const copy = UI_COPY[language].caseStudy
  const slides = deck.slides
  const viewableSlides = useMemo(
    () =>
      slides.filter(
        (slide): slide is typeof slide & { src: string } => Boolean(slide.src)
      ),
    [slides]
  )
  const total = viewableSlides.length
  const isWide = deck.aspect === "16/9" || deck.aspect === "16/10"
  const gridClass = isWide
    ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    : "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
  const tileAspectClass =
    deck.aspect === "16/9"
      ? "aspect-video"
      : deck.aspect === "16/10"
        ? "aspect-[16/10]"
        : deck.aspect === "1/1"
          ? "aspect-square"
          : deck.aspect === "4/3"
            ? "aspect-[4/3]"
            : "aspect-[4/5]"

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([])
  const touchStartXRef = useRef<number | null>(null)

  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0
  const activeSlide = viewableSlides[safeIndex]

  const goToPhoto = useCallback(
    (nextIndex: number) => {
      if (total === 0) return
      const wrapped = ((nextIndex % total) + total) % total
      setActiveIndex(wrapped)
    },
    [total],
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

  // Focus management and keyboard navigation when lightbox is open
  useEffect(() => {
    if (!lightboxOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault()
        goToPhoto(safeIndex - 1)
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault()
        goToPhoto(safeIndex + 1)
      } else if (event.key === "Home") {
        event.preventDefault()
        goToPhoto(0)
      } else if (event.key === "End") {
        event.preventDefault()
        goToPhoto(total - 1)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [closeLightbox, goToPhoto, lightboxOpen, safeIndex, total])

  // Keep the active thumbnail scrolled into view inside the sidebar/strip
  useEffect(() => {
    if (!lightboxOpen) return
    const activeThumb = thumbRefs.current[safeIndex]
    if (!activeThumb) return

    activeThumb.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    })
  }, [lightboxOpen, safeIndex])

  if (slides.length === 0) {
    return null
  }

  const formattedCounter =
    total > 0
      ? `${String(safeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`
      : "00 / 00"

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return
    const endX = event.changedTouches[0]?.clientX
    if (typeof endX !== "number") return
    const deltaX = endX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) < 48) return
    if (deltaX > 0) {
      goToPhoto(safeIndex - 1)
    } else {
      goToPhoto(safeIndex + 1)
    }
  }

  const lightboxNode =
    lightboxOpen && activeSlide
      ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.label[language]}
          data-lenis-prevent=""
          className="fixed inset-0 z-[100] flex flex-col bg-lightbox-backdrop text-lightbox-foreground lg:flex-row"
        >
          {/* Main Viewer Stage */}
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 rounded-full border border-lightbox-border-strong bg-lightbox-surface px-3 py-1 text-xs font-medium tabular-nums text-lightbox-foreground">
                  {formattedCounter}
                </span>
                <p className="truncate text-sm font-medium text-lightbox-foreground md:text-[15px]">
                  {activeSlide.label[language]}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label={copy.photoCloseLightbox}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-surface text-lightbox-foreground transition-colors hover:border-lightbox-foreground/70 hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Centered Photo Stage with Prev/Next Controls */}
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  closeLightbox()
                }
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex min-h-0 flex-1 items-center justify-center gap-2 px-3 py-2 md:gap-6 md:px-6"
            >
              <button
                type="button"
                onClick={() => goToPhoto(safeIndex - 1)}
                aria-label={copy.carouselPreviousSlide}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-surface/90 text-lightbox-foreground transition-colors hover:border-lightbox-foreground/70 hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div
                onClick={(event) => {
                  if (event.target === event.currentTarget) {
                    closeLightbox()
                  }
                }}
                className="flex max-h-full min-w-0 flex-1 items-center justify-center"
              >
                <img
                  src={assetUrl(activeSlide.src ?? "")}
                  alt={activeSlide.alt[language]}
                  title={activeSlide.alt[language]}
                  className="max-h-[70vh] w-auto max-w-full rounded-xl border border-lightbox-border bg-lightbox-surface object-contain shadow-2xl md:max-h-[76vh] lg:max-h-[82vh]"
                />
              </div>

              <button
                type="button"
                onClick={() => goToPhoto(safeIndex + 1)}
                aria-label={copy.carouselNextSlide}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-surface/90 text-lightbox-foreground transition-colors hover:border-lightbox-foreground/70 hover:bg-lightbox-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right-Side Thumbnail Sidebar (Desktop) / Bottom Strip (Mobile/Tablet) */}
          <aside
            aria-label={copy.photoAllPhotos}
            data-lenis-prevent=""
            className="flex flex-col border-t border-lightbox-border bg-lightbox-surface/90 lg:w-[228px] lg:shrink-0 lg:border-t-0 lg:border-l"
          >
            <div className="hidden items-center justify-between border-b border-lightbox-border px-4 py-3.5 lg:flex">
              <span className="text-xs font-medium uppercase tracking-[0.08em] text-lightbox-muted">
                {copy.photoAllPhotos}
              </span>
              <span className="text-xs font-medium tabular-nums text-lightbox-muted">
                {total}
              </span>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto px-4 py-3 [scrollbar-width:thin] lg:grid lg:grid-cols-2 lg:content-start lg:gap-2.5 lg:overflow-x-hidden lg:overflow-y-auto lg:p-3">
              {viewableSlides.map((slide, index) => {
                const isActive = index === safeIndex
                return (
                  <button
                    key={`lightbox-thumb-${slide.id}`}
                    ref={(el) => {
                      thumbRefs.current[index] = el
                    }}
                    type="button"
                    onClick={() => goToPhoto(index)}
                    aria-label={copy.carouselGoToSlide(index + 1, total)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "h-14 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all duration-200 motion-reduce:transition-none lg:aspect-[4/5] lg:h-auto lg:w-full",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground",
                      isActive
                        ? "border-bc-orange opacity-100 ring-2 ring-bc-orange/75 ring-offset-2 ring-offset-lightbox-surface"
                        : "border-lightbox-border opacity-55 hover:opacity-95",
                    )}
                  >
                    <img
                      src={assetUrl(slide.src ?? "")}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </button>
                )
              })}
            </div>
          </aside>
        </div>,
        document.body,
      )
    : null

  return (
    <div className="flex w-full flex-col gap-4">
      {/* Responsive Photo Grid */}
      <div className={gridClass}>
        {slides.map((slide, index) => {
          if (!slide.src) {
            return (
              <div
                key={slide.id}
                role="img"
                aria-label={slide.alt[language]}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-card/60 p-4 text-center",
                  tileAspectClass
                )}
              >
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/85 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                  <ImageIcon className="size-3" aria-hidden="true" />
                  <span>{copy.imagePendingBadge}</span>
                </span>
                <p className="line-clamp-2 text-xs font-medium leading-snug text-foreground/90">
                  {slide.label[language]}
                </p>
                {(slide.plannedFile || slide.dimensions) && (
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {[slide.plannedFile, slide.dimensions]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </div>
            )
          }

          const viewableIdx = viewableSlides.findIndex((s) => s.id === slide.id)

          return (
            <button
              key={slide.id}
              type="button"
              onClick={(event) => openLightbox(viewableIdx, event.currentTarget)}
              aria-label={`${slide.label[language]} — ${copy.photoZoomLabel}`}
              className={cn(
                "group relative w-full cursor-pointer overflow-hidden rounded-xl border border-border bg-card/80 text-left transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                tileAspectClass
              )}
            >
              <img
                src={assetUrl(slide.src)}
                alt={slide.alt[language]}
                title={slide.alt[language]}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-lightbox-backdrop/85 via-lightbox-backdrop/20 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                <div className="flex justify-end">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-surface/85 text-lightbox-foreground shadow-sm backdrop-blur-xs">
                    <ArrowsOutSimple className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="line-clamp-2 text-xs font-medium leading-snug text-lightbox-foreground">
                  {slide.label[language]}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {lightboxNode}
    </div>
  )
}
