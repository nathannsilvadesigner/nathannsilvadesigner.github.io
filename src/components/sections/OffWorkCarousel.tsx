import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react"
import { useLanguage } from "@/context/LanguageContext"
import { OFF_WORK_GALLERY, UI_COPY } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

const STACK_ANGLES = [-12, -6, 0, 6, 12]
const SPREAD_Y = [-14, 14, -10, 16, -12]
const SPREAD_ANGLES = [-5, 3, -3.5, 4.5, -2.5]
const MOBILE_ANGLES = [-2.5, 2, -1.8, 2.2, -1.5]

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function computeCardLayout(
  index: number,
  progress: number,
  stageWidth: number,
  count: number
) {
  const centerIndex = (count - 1) / 2
  const offset = index - centerIndex
  const cardWidth =
    count >= 5
      ? Math.min(218, Math.max(172, stageWidth / 5.3))
      : Math.min(248, Math.max(200, stageWidth / 3.6))
  const spreadStep =
    count > 1
      ? Math.min(cardWidth * 1.1, (stageWidth - cardWidth - 24) / (count - 1))
      : 0

  // Compact fanned hand at progress = 0 so every photo remains clearly visible
  const stackX = offset * 42
  const stackY = Math.abs(offset) * 8
  const stackAngle = STACK_ANGLES[index % STACK_ANGLES.length]
  const stackScale = 0.93

  // Organic horizontal row at progress = 1
  const spreadX = offset * spreadStep
  const spreadY = SPREAD_Y[index % SPREAD_Y.length]
  const spreadAngle = SPREAD_ANGLES[index % SPREAD_ANGLES.length]
  const spreadScale = 1

  const x = lerp(stackX, spreadX, progress)
  const y = lerp(stackY, spreadY, progress)
  const angle = lerp(stackAngle, spreadAngle, progress)
  const scale = lerp(stackScale, spreadScale, progress)

  return {
    cardWidth,
    angle,
    transform: `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
  }
}

export function OffWorkCarousel() {
  const { language } = useLanguage()
  const copy = UI_COPY[language].about

  const stageRef = useRef<HTMLDivElement | null>(null)
  const slotRefs = useRef<Array<HTMLDivElement | null>>([])
  const mobileTrackRef = useRef<HTMLDivElement | null>(null)
  const mobileCardRefs = useRef<Array<HTMLElement | null>>([])
  const progressRef = useRef(1)
  const stageWidthRef = useRef(1120)

  const [stageWidth, setStageWidth] = useState(1120)
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0)
  const count = OFF_WORK_GALLERY.length

  const cardWidth = useMemo(
    () =>
      count >= 5
        ? Math.min(218, Math.max(172, stageWidth / 5.3))
        : Math.min(248, Math.max(200, stageWidth / 3.6)),
    [count, stageWidth]
  )

  const applyTransforms = useCallback(
    (progress: number, width: number) => {
      for (let i = 0; i < count; i += 1) {
        const el = slotRefs.current[i]
        if (!el) continue
        const { transform, angle } = computeCardLayout(i, progress, width, count)
        el.style.transform = transform
        el.style.setProperty("--card-angle", `${angle.toFixed(2)}deg`)
      }
    },
    [count]
  )

  // Measure stage width dynamically so 3..5+ photos always spread cleanly
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const updateSize = () => {
      const nextWidth = stage.clientWidth
      if (nextWidth > 0) {
        stageWidthRef.current = nextWidth
        setStageWidth(nextWidth)
        applyTransforms(progressRef.current, nextWidth)
      }
    }

    updateSize()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(updateSize)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [applyTransforms])

  // Drive Polaroid fan-out (0 = fanned deck -> 1 = horizontal scattered row) with scroll
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof window === "undefined") return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let rafId: number | null = null

    const updateSpread = () => {
      rafId = null
      if (motionQuery.matches) {
        progressRef.current = 1
        applyTransforms(1, stageWidthRef.current)
        return
      }
      const rect = stage.getBoundingClientRect()
      const startY = window.innerHeight * 0.98
      const endY = window.innerHeight * 0.5
      const raw = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)))
      const eased = raw * raw * (3 - 2 * raw)
      progressRef.current = eased
      applyTransforms(eased, stageWidthRef.current)
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateSpread)
    }

    updateSpread()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate, { passive: true })
    motionQuery.addEventListener("change", scheduleUpdate)

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      motionQuery.removeEventListener("change", scheduleUpdate)
    }
  }, [applyTransforms])

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current
    if (!track) return
    const trackCenter = track.scrollLeft + track.clientWidth / 2
    let closestIdx = 0
    let closestDist = Number.POSITIVE_INFINITY

    for (let i = 0; i < count; i += 1) {
      const card = mobileCardRefs.current[i]
      if (!card) continue
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const dist = Math.abs(cardCenter - trackCenter)
      if (dist < closestDist) {
        closestDist = dist
        closestIdx = i
      }
    }

    if (closestIdx !== mobileActiveIndex) {
      setMobileActiveIndex(closestIdx)
    }
  }

  const scrollToMobileIndex = (targetIdx: number) => {
    const track = mobileTrackRef.current
    const clamped = Math.max(0, Math.min(count - 1, targetIdx))
    const card = mobileCardRefs.current[clamped]
    if (!track || !card) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    })
    setMobileActiveIndex(clamped)
  }

  return (
    <div
      role="region"
      aria-label={copy.carouselLabel}
      className="w-full"
    >
      {/* Desktop & Tablet: Scroll-driven fanned deck -> horizontal scattered Polaroids */}
      <div
        ref={stageRef}
        className="polaroid-stage relative hidden min-h-[360px] w-full items-center justify-center overflow-visible py-6 md:flex lg:min-h-[390px]"
      >
        {OFF_WORK_GALLERY.map((photo, index) => {
          const initial = computeCardLayout(index, 1, stageWidth, count)

          return (
            <div
              key={`desktop-${photo.id}`}
              ref={(el) => {
                slotRefs.current[index] = el
              }}
              style={
                {
                  width: `${cardWidth}px`,
                  zIndex: index + 1,
                  transform: initial.transform,
                  "--card-angle": `${initial.angle.toFixed(2)}deg`,
                } as CSSProperties
              }
              className="polaroid-card-slot absolute top-1/2 left-1/2 hover:!z-30"
            >
              <figure className="polaroid-card flex w-full flex-col rounded-[3px] p-3 pb-4 text-left">
                <div className="aspect-[4/4.3] w-full overflow-hidden rounded-[2px] bg-muted">
                  <img
                    src={assetUrl(photo.src)}
                    alt={photo.alt[language]}
                    loading="lazy"
                    decoding="async"
                    className="polaroid-photo size-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 block text-center font-polaroid text-[14px] leading-snug font-medium text-polaroid-ink">
                  {photo.caption[language]}
                </figcaption>
              </figure>
            </div>
          )
        })}
      </div>

      {/* Mobile: Horizontal swipeable Polaroid carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={copy.carouselLabel}
        className="flex flex-col gap-3 md:hidden"
      >
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="-mx-4 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-6 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {OFF_WORK_GALLERY.map((photo, index) => {
            const angle = MOBILE_ANGLES[index % MOBILE_ANGLES.length]

            return (
              <figure
                key={`mobile-${photo.id}`}
                ref={(el) => {
                  mobileCardRefs.current[index] = el
                }}
                style={
                  {
                    "--card-angle": `${angle}deg`,
                    transform: `rotate(${angle}deg)`,
                  } as CSSProperties
                }
                className="polaroid-card flex w-[236px] shrink-0 snap-center flex-col rounded-[3px] p-3 pb-4 text-left"
              >
                <div className="aspect-[4/4.3] w-full overflow-hidden rounded-[2px] bg-muted">
                  <img
                    src={assetUrl(photo.src)}
                    alt={photo.alt[language]}
                    loading="lazy"
                    decoding="async"
                    className="polaroid-photo size-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 block text-center font-polaroid text-[14px] leading-snug font-medium text-polaroid-ink">
                  {photo.caption[language]}
                </figcaption>
              </figure>
            )
          })}
        </div>

        {/* Indicator dots + prev/next controls */}
        <div className="flex items-center justify-between gap-3 px-1 pt-1">
          <div className="flex items-center">
            {OFF_WORK_GALLERY.map((photo, index) => {
              const isActive = index === mobileActiveIndex
              return (
                <button
                  key={`dot-${photo.id}`}
                  type="button"
                  onClick={() => scrollToMobileIndex(index)}
                  aria-label={copy.goToPhoto(index + 1)}
                  aria-current={isActive ? "true" : undefined}
                  className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-200",
                      isActive
                        ? "w-5 bg-foreground"
                        : "w-1.5 bg-muted-foreground/45"
                    )}
                  />
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToMobileIndex(mobileActiveIndex - 1)}
              disabled={mobileActiveIndex === 0}
              aria-label={copy.previousPhoto}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-background/85 text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToMobileIndex(mobileActiveIndex + 1)}
              disabled={mobileActiveIndex === count - 1}
              aria-label={copy.nextPhoto}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-background/85 text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
