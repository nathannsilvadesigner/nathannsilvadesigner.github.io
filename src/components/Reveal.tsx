import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Optional stagger delay in milliseconds */
  delay?: number
  /** Vertical slide offset in px before revealing (default 22px) */
  y?: number
}

function shouldStartVisible(): boolean {
  if (typeof window === "undefined") return true
  if (typeof IntersectionObserver === "undefined") return true
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(shouldStartVisible)

  useEffect(() => {
    if (visible || typeof window === "undefined") return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -48px 0px",
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] motion-reduce:transition-none",
        className
      )}
      style={
        visible
          ? {
              opacity: 1,
              transform: "translate3d(0, 0, 0)",
              transitionDelay: `${delay}ms`,
            }
          : {
              opacity: 0,
              transform: `translate3d(0, ${y}px, 0)`,
              transitionDelay: "0ms",
            }
      }
    >
      {children}
    </div>
  )
}
