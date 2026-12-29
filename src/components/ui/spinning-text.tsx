import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

export interface SpinningTextProps {
  children: string
  duration?: number
  reverse?: boolean
  radius?: number
  className?: string
}

export function SpinningText({
  children,
  duration = 14,
  reverse = false,
  radius = 48,
  className,
}: SpinningTextProps) {
  const chars = Array.from(children)

  return (
    <span
      aria-hidden="true"
      data-reverse={reverse ? "true" : undefined}
      style={{ "--spinning-duration": `${duration}s` } as CSSProperties}
      className={cn(
        "spinning-text-orbit pointer-events-none relative block size-full select-none",
        className
      )}
    >
      {chars.map((char, index) => {
        const deg = (360 / chars.length) * index
        return (
          <span
            key={`${index}-${char}`}
            className="absolute top-1/2 left-1/2 inline-block leading-none"
            style={{
              transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-${radius}px)`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        )
      })}
    </span>
  )
}
