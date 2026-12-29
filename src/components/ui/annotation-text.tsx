import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export interface AnnotationTextProps {
  children: ReactNode
  variant?: "underline" | "circle" | "highlight" | "box"
  delay?: number
  duration?: number
  className?: string
  annotationClassName?: string
}

export function AnnotationText({
  children,
  variant = "underline",
  delay = 320,
  duration = 700,
  className,
  annotationClassName,
}: AnnotationTextProps) {
  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      <span className="relative z-10">{children}</span>

      {variant === "underline" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 14"
          preserveAspectRatio="none"
          fill="none"
          className={cn(
            "pointer-events-none absolute -bottom-[0.16em] -left-[0.04em] h-[0.42em] w-[calc(100%+0.08em)] overflow-visible text-annotation-accent",
            annotationClassName
          )}
        >
          <path
            d="M 2 9.5 Q 34 3.5, 64 7.5 T 118 6"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="annotation-stroke"
            style={{
              animationDelay: `${delay}ms`,
              animationDuration: `${duration}ms`,
            }}
          />
          <path
            d="M 10 11.8 Q 56 7.8, 114 9.6"
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={1.4}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="annotation-stroke"
            style={{
              animationDelay: `${delay + 160}ms`,
              animationDuration: `${Math.round(duration * 0.85)}ms`,
            }}
          />
        </svg>
      )}

      {variant === "circle" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 56"
          preserveAspectRatio="none"
          fill="none"
          className={cn(
            "pointer-events-none absolute -inset-x-[0.48em] -inset-y-[0.22em] h-[calc(100%+0.44em)] w-[calc(100%+0.96em)] overflow-visible text-annotation-accent",
            annotationClassName
          )}
        >
          <path
            d="M 46 8 C 86 2, 140 4, 165 14 C 178 20, 178 36, 164 43 C 136 54, 48 54, 16 43 C 2 37, 2 20, 18 12 C 34 5, 56 4, 74 6"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="annotation-stroke"
            style={{
              animationDelay: `${delay}ms`,
              animationDuration: `${duration}ms`,
            }}
          />
        </svg>
      )}

      {variant === "highlight" && (
        <span
          aria-hidden="true"
          className={cn(
            "annotation-highlight-bar pointer-events-none absolute inset-x-[-0.14em] top-[0.14em] bottom-[0.06em] z-0 rounded-sm bg-annotation-tint",
            annotationClassName
          )}
          style={{
            animationDelay: `${delay}ms`,
            animationDuration: `${duration}ms`,
          }}
        />
      )}

      {variant === "box" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 44"
          preserveAspectRatio="none"
          fill="none"
          className={cn(
            "pointer-events-none absolute -inset-x-[0.22em] -inset-y-[0.14em] h-[calc(100%+0.28em)] w-[calc(100%+0.44em)] overflow-visible text-annotation-accent",
            annotationClassName
          )}
        >
          <path
            d="M 5 7 Q 60 2, 115 6 Q 118 22, 115 38 Q 60 42, 6 38 Q 2 22, 5 7 Z"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="annotation-stroke"
            style={{
              animationDelay: `${delay}ms`,
              animationDuration: `${duration}ms`,
            }}
          />
        </svg>
      )}
    </span>
  )
}
