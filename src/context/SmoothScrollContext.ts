import { createContext, useContext } from "react"
import type { ScrollToOptions } from "lenis"

export interface SmoothScrollContextValue {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: ScrollToOptions
  ) => void
}

export const SmoothScrollContext =
  createContext<SmoothScrollContextValue | null>(null)

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext)
  if (!ctx) {
    throw new Error(
      "useSmoothScroll must be used within a SmoothScrollProvider"
    )
  }
  return ctx
}
