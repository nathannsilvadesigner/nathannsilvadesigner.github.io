import { useCallback, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  ArrowsOutSimple,
  Image as ImageIcon,
  Images,
} from "@phosphor-icons/react"
import type { Language } from "@/context/LanguageContext"
import { UI_COPY, type CaseCarouselDeck } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

interface InstagramCarouselProps {
  deck: CaseCarouselDeck
  language: Language
  onZoomSlide?: (slideIndex: number, triggerEl: HTMLButtonElement | null) => void
}

export function InstagramCarousel({
  deck,
  language,
  onZoomSlide,
}: InstagramCarouselProps) {
  const copy = UI_COPY[language].caseStudy
  const slides = deck.slides
  const total = slides.length
  const [activeIndex, setActiveIndex] = useState(0)
  const trackRef = useRef<HTMLDivElement | null>(null)

  const goToSlide = useCallback(
    (index: number) => {
      if (total === 0) return
      const clamped = Math.max(0, Math.min(index, total - 1))
      setActiveIndex(clamped)

      const track = trackRef.current
      if (!track) return

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      })
    },
    [total]
  )

  const handleTrackScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    const nextIndex = Math.max(
      0,
      Math.min(Math.round(track.scrollLeft / track.clientWidth), total - 1)
    )
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      goToSlide(activeIndex - 1)
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      goToSlide(activeIndex + 1)
    } else if (e.key === "Home") {
      e.preventDefault()
      goToSlide(0)
    } else if (e.key === "End") {
      e.preventDefault()
      goToSlide(total - 1)
    }
  }

  const currentSlide = slides[activeIndex] ?? slides[0]
  const aspectClassMap: Record<CaseCarouselDeck["aspect"], string> = {
    "4/5": "aspect-[4/5]",
    "1/1": "aspect-square",
    "4/3": "aspect-[4/3]",
    "16/10": "aspect-[16/10]",
    "16/9": "aspect-video",
  }
  const aspectClass = aspectClassMap[deck.aspect]
  const formatBadge = deck.aspect === "1/1" ? "1:1" : deck.aspect.replace("/", ":")
  const fitClass =
    deck.fit === "contain" ? "object-contain bg-muted/40" : "object-cover"

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card/90">
      {/* Compact Instagram-style header */}
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h4 className="truncate text-sm font-semibold text-foreground md:text-[15px]">
            {deck.title[language]}
          </h4>
          <p className="truncate text-xs text-muted-foreground">
            {deck.subtitle[language]}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-muted/70 px-2.5 py-1 text-[11px] font-medium tabular-nums text-muted-foreground">
          <Images className="size-3.5" aria-hidden="true" />
          <span>{formatBadge}</span>
        </span>
      </div>

      {/* Interactive carousel region */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={deck.title[language]}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="flex flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
      >
        {/* Media viewport */}
        <div className={cn("relative w-full bg-muted/40", aspectClass)}>
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex size-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
          >
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} / ${total} — ${slide.label[language]}`}
                className="size-full shrink-0 snap-center snap-always"
              >
                {slide.src ? (
                  <img
                    src={assetUrl(slide.src)}
                    alt={slide.alt[language]}
                    title={slide.alt[language]}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                    onClick={
                      onZoomSlide ? () => onZoomSlide(index, null) : undefined
                    }
                    className={cn(
                      "size-full select-none",
                      fitClass,
                      onZoomSlide && "cursor-zoom-in"
                    )}
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={slide.alt[language]}
                    className="flex size-full flex-col items-center justify-center gap-3 border border-dashed border-border-strong bg-card/60 p-6 text-center md:p-10"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/85 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                      <ImageIcon className="size-3.5" aria-hidden="true" />
                      <span>{copy.imagePendingBadge}</span>
                    </span>
                    <p className="max-w-md text-sm font-medium text-foreground/90 md:text-base">
                      {slide.label[language]}
                    </p>
                    {(slide.plannedFile || slide.dimensions) && (
                      <p className="font-mono text-xs text-muted-foreground">
                        {[slide.plannedFile, slide.dimensions]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Optional top-left zoom trigger (36x36px >= 24px WCAG 2.5.8) */}
          {onZoomSlide && currentSlide?.src && (
            <button
              type="button"
              onClick={(e) => onZoomSlide(activeIndex, e.currentTarget)}
              aria-label={copy.photoZoomLabel}
              className="absolute top-3 left-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background/85 text-foreground backdrop-blur-xs transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ArrowsOutSimple className="size-4" aria-hidden="true" />
            </button>
          )}

          {/* Top-right Instagram 1/N badge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 rounded-full border border-border bg-background/85 px-2.5 py-1 text-xs font-medium tabular-nums text-foreground backdrop-blur-xs"
          >
            {activeIndex + 1} / {total}
          </div>

          {/* Previous / Next buttons (36x36px >= 24px WCAG 2.5.8) */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => goToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label={copy.carouselPreviousSlide}
                className="absolute top-1/2 left-3 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background/85 text-foreground backdrop-blur-xs transition-opacity hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => goToSlide(activeIndex + 1)}
                disabled={activeIndex === total - 1}
                aria-label={copy.carouselNextSlide}
                className="absolute top-1/2 right-3 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background/85 text-foreground backdrop-blur-xs transition-opacity hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Footer bar with 24x24px clickable dots and live slide label */}
        <div className="flex flex-col items-center gap-1.5 border-t border-border px-4 py-3">
          {total > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-0.5">
              {slides.map((slide, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={slide.id}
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
                          ? "h-1.5 w-4 bg-foreground"
                          : "size-1.5 bg-muted-foreground/45 hover:bg-muted-foreground/75"
                      )}
                    />
                  </button>
                )
              })}
            </div>
          )}

          {currentSlide && (
            <p
              aria-live="polite"
              className="text-center text-xs leading-relaxed text-muted-foreground"
            >
              {currentSlide.label[language]}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
