import { useCallback, useRef, useState } from "react"
import { ArrowsLeftRight } from "@phosphor-icons/react"
import type { Language } from "@/context/LanguageContext"
import { UI_COPY, type CaseBeforeAfter } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"

interface BeforeAfterSliderProps {
  comparison: CaseBeforeAfter
  language: Language
}

export function BeforeAfterSlider({
  comparison,
  language,
}: BeforeAfterSliderProps) {
  const defaultHint = UI_COPY[language].caseStudy.compareDragHint
  const [position, setPosition] = useState(50)
  const stageRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    if (rect.width <= 0) return
    const raw = ((clientX - rect.left) / rect.width) * 100
    const clamped = Math.max(0, Math.min(100, raw))
    setPosition(clamped)
  }, [])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    updateFromClientX(event.clientX)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updateFromClientX(event.clientX)
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      draggingRef.current = false
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 15 : 5
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault()
      setPosition((prev) => Math.max(0, prev - step))
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault()
      setPosition((prev) => Math.min(100, prev + step))
    } else if (event.key === "Home") {
      event.preventDefault()
      setPosition(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setPosition(100)
    }
  }

  const roundedPosition = Math.round(position)

  return (
    <div className="flex flex-col gap-4 pt-2">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-foreground md:text-xl">
          {comparison.title[language]}
        </h3>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
          {comparison.subtitle[language]}
        </p>
      </div>

      <figure className="flex flex-col gap-3">
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-border-strong/60 bg-bc-canvas shadow-sm sm:aspect-[16/10]"
        >
          {/* After layer (New brand) — full opaque light stage */}
          <div className="absolute inset-0 flex items-center justify-center bg-bc-canvas p-8 sm:p-12 md:p-14">
            <img
              src={assetUrl(comparison.afterSrc)}
              alt={comparison.afterAlt[language]}
              draggable={false}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Before layer (Legacy brand) — independent 100% opaque stage clipped cleanly */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="absolute inset-0 flex items-center justify-center bg-as-ice p-8 sm:p-12 md:p-14"
          >
            <img
              src={assetUrl(comparison.beforeSrc)}
              alt={comparison.beforeAlt[language]}
              draggable={false}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Corner Labels */}
          <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full border border-border-strong/50 bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground shadow-xs backdrop-blur-xs md:top-4 md:left-4">
            {comparison.beforeLabel[language]}
          </span>
          <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full border border-as-purple-light/50 bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground shadow-xs backdrop-blur-xs md:top-4 md:right-4">
            {comparison.afterLabel[language]}
          </span>

          {/* Vertical Divider Line + Accessible Drag Handle */}
          <div
            style={{ left: `${position}%` }}
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-as-purple-light shadow-[0_0_12px_rgba(0,0,0,0.28)]"
          >
            <div
              role="slider"
              tabIndex={0}
              aria-label={comparison.title[language]}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={roundedPosition}
              aria-valuetext={`${comparison.beforeLabel[language]} ${roundedPosition}%`}
              onKeyDown={handleKeyDown}
              className="pointer-events-auto absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-as-purple-light bg-background text-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
            >
              <ArrowsLeftRight
                className="h-5 w-5"
                weight="bold"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{comparison.hint?.[language] ?? defaultHint}</span>
          <span className="font-mono tabular-nums opacity-80">
            {roundedPosition}% / {100 - roundedPosition}%
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
