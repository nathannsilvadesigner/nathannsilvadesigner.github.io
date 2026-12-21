import { useCallback, useEffect, useRef } from "react"
import Lenis, { type ScrollToOptions } from "lenis"
import "lenis/dist/lenis.css"
import { SmoothScrollContext } from "@/context/SmoothScrollContext"

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const initLenis = () => {
      if (motionQuery.matches) {
        lenisRef.current?.destroy()
        lenisRef.current = null
        return
      }

      if (!lenisRef.current) {
        lenisRef.current = new Lenis({
          lerp: 0.09,
          smoothWheel: true,
          autoRaf: true,
          stopInertiaOnNavigate: true,
          respectReducedMotion: true,
        })
      }
    }

    initLenis()
    motionQuery.addEventListener("change", initLenis)

    return () => {
      motionQuery.removeEventListener("change", initLenis)
      lenisRef.current?.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback(
    (target: number | string | HTMLElement, options?: ScrollToOptions) => {
      if (typeof window === "undefined") return

      const offset = options?.offset ?? 0
      let numericTop: number | null = null

      if (typeof target === "number") {
        numericTop = Math.max(0, target + offset)
      } else {
        const element =
          typeof target === "string"
            ? document.querySelector<HTMLElement>(target)
            : target
        if (!element) return
        // Compute exact numeric Y so Lenis does not triple-subtract
        // CSS scroll-margin-top + scroll-padding-top + options.offset
        numericTop = Math.max(
          0,
          element.getBoundingClientRect().top + window.scrollY + offset
        )
      }

      const lenis = lenisRef.current
      if (lenis) {
        lenis.scrollTo(numericTop, {
          ...options,
          offset: 0,
        })
        return
      }

      window.scrollTo({
        top: numericTop,
        behavior: options?.immediate ? "auto" : "smooth",
      })
    },
    []
  )

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
