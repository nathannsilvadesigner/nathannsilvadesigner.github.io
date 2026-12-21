import { useCallback, useMemo, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowsOutSimple } from "@phosphor-icons/react"
import {
  ImageZoomLightbox,
  type ZoomLightboxItem,
} from "@/components/sections/ImageZoomLightbox"
import type { Language } from "@/context/LanguageContext"
import { UI_COPY, type CaseCarouselDeck } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

interface SlideshowGalleryProps {
  deck: CaseCarouselDeck
  language: Language
}

export function SlideshowGallery({ deck, language }: SlideshowGalleryProps) {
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

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const touchStartXRef = useRef<number | null>(null)

  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0
  const activeSlide = viewableSlides[safeIndex]

  const lightboxItems: ZoomLightboxItem[] = useMemo(
    () =>
      viewableSlides.map((slide, idx) => ({
        id: slide.id,
        src: slide.src,
        title: slide.label[language],
        alt: slide.alt[language],
        badge: `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(
          2,
          "0"
        )}`,
      })),
    [language, total, viewableSlides]
  )

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (total === 0) return
      const wrapped = ((nextIndex % total) + total) % total
      setActiveIndex(wrapped)
    },
    [total]
  )

  const openLightbox = (triggerEl: HTMLButtonElement | null) => {
    triggerRef.current = triggerEl
    setLightboxOpen(true)
  }

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (lightboxOpen) return
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      goToSlide(safeIndex - 1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      goToSlide(safeIndex + 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      goToSlide(0)
    } else if (event.key === "End") {
      event.preventDefault()
      goToSlide(total - 1)
    }
  }

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current
    touchStartXRef.current = null
    if (startX === null) return
    const endX = event.changedTouches[0]?.clientX
    if (typeof endX !== "number") return
    const deltaX = endX - startX
    if (Math.abs(deltaX) < 44) return
    if (deltaX > 0) {
      goToSlide(safeIndex - 1)
    } else {
      goToSlide(safeIndex + 1)
    }
  }

  if (total === 0 || !activeSlide) {
    return null
  }

  const counterText = `${String(safeIndex + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={deck.title[language]}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card/90 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Main Uncropped Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative aspect-[16/10] w-full overflow-hidden bg-lightbox-surface"
      >
        <button
          type="button"
          onClick={(event) => openLightbox(event.currentTarget)}
          aria-label={`${activeSlide.label[language]} — ${copy.inspectDetails}`}
          className="group block size-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-lightbox-foreground"
        >
          {activeSlide.staticSrc ? (
            <picture className="block size-full">
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet={assetUrl(activeSlide.staticSrc)}
              />
              <img
                src={assetUrl(activeSlide.src)}
                alt={activeSlide.alt[language]}
                title={activeSlide.alt[language]}
                loading="eager"
                decoding="async"
                className="size-full object-contain"
              />
            </picture>
          ) : (
            <img
              src={assetUrl(activeSlide.src)}
              alt={activeSlide.alt[language]}
              title={activeSlide.alt[language]}
              loading={safeIndex === 0 ? "eager" : "lazy"}
              decoding="async"
              className="size-full object-contain"
            />
          )}
        </button>

        {/* Top-left Slide Counter */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-lightbox-border-strong bg-lightbox-backdrop/85 px-3 py-1 text-xs font-medium tabular-nums text-lightbox-foreground backdrop-blur-xs md:top-4 md:left-4">
          {counterText}
        </span>

        {/* Top-right Expand Button */}
        <button
          type="button"
          onClick={(event) => openLightbox(event.currentTarget)}
          aria-label={copy.inspectDetails}
          className="absolute top-3 right-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-backdrop/85 text-lightbox-foreground backdrop-blur-xs transition-colors hover:border-lightbox-foreground/70 hover:bg-lightbox-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground md:top-4 md:right-4"
        >
          <ArrowsOutSimple className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Prev / Next Controls (>= 44px touch targets) */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToSlide(safeIndex - 1)}
              aria-label={copy.carouselPreviousSlide}
              className="absolute top-1/2 left-2.5 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-backdrop/85 text-lightbox-foreground shadow-md backdrop-blur-xs transition-colors hover:border-lightbox-foreground/75 hover:bg-lightbox-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground md:left-4"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToSlide(safeIndex + 1)}
              aria-label={copy.carouselNextSlide}
              className="absolute top-1/2 right-2.5 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-lightbox-border-strong bg-lightbox-backdrop/85 text-lightbox-foreground shadow-md backdrop-blur-xs transition-colors hover:border-lightbox-foreground/75 hover:bg-lightbox-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lightbox-foreground md:right-4"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Minimal Footer Bar: Slide Title + Dot Indicators (No Thumbnail Scrollbar) */}
      <div className="flex flex-col items-center justify-between gap-2.5 border-t border-border px-4 py-3.5 sm:flex-row sm:px-5">
        <p
          aria-live="polite"
          className="text-center text-sm font-semibold text-foreground sm:text-left md:text-[15px]"
        >
          {activeSlide.label[language]}
        </p>

        {total > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-0.5">
            {viewableSlides.map((slide, index) => {
              const isActive = index === safeIndex
              return (
                <button
                  key={`slide-dot-${slide.id}`}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={copy.carouselGoToSlide(index + 1, total)}
                  aria-current={isActive ? "true" : undefined}
                  className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "rounded-full transition-all duration-200 motion-reduce:transition-none",
                      isActive
                        ? "h-1.5 w-5 bg-as-purple-light"
                        : "size-1.5 bg-muted-foreground/45 hover:bg-muted-foreground/75"
                    )}
                  />
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Zoom Lightbox */}
      <ImageZoomLightbox
        items={lightboxItems}
        activeIndex={safeIndex}
        open={lightboxOpen}
        onIndexChange={setActiveIndex}
        onClose={closeLightbox}
        language={language}
        allowSurfaceToggle={false}
        defaultSurface="dark"
      />
    </div>
  )
}
