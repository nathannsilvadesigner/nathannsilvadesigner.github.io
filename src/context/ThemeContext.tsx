import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { flushSync } from "react-dom"

export type Theme = "dark" | "light"

export interface ThemeTransitionOrigin {
  x: number
  y: number
}

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme, origin?: ThemeTransitionOrigin) => void
  toggleTheme: (origin?: ThemeTransitionOrigin) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = "portfolio-theme"

interface ViewTransitionHandle {
  ready: Promise<unknown>
  finished: Promise<unknown>
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark"
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === "light" || stored === "dark" ? stored : "dark"
  })
  const transitionSeqRef = useRef(0)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const setTheme = useCallback(
    (nextTheme: Theme, origin?: ThemeTransitionOrigin) => {
      if (nextTheme === theme) return

      const root = document.documentElement
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      const startViewTransition = (
        document as unknown as {
          startViewTransition?: (cb: () => void) => ViewTransitionHandle
        }
      ).startViewTransition

      if (prefersReducedMotion || typeof startViewTransition !== "function") {
        root.classList.toggle("dark", nextTheme === "dark")
        window.localStorage.setItem(STORAGE_KEY, nextTheme)
        setThemeState(nextTheme)
        return
      }

      const originX =
        origin?.x ?? (typeof window !== "undefined" ? window.innerWidth - 48 : 0)
      const originY = origin?.y ?? 36
      const maxRadius = Math.hypot(
        Math.max(originX, window.innerWidth - originX),
        Math.max(originY, window.innerHeight - originY)
      )

      const seq = ++transitionSeqRef.current
      root.classList.add("theme-wipe-preparing")

      const transition = startViewTransition.call(document, () => {
        root.classList.toggle("dark", nextTheme === "dark")
        window.localStorage.setItem(STORAGE_KEY, nextTheme)
        flushSync(() => {
          setThemeState(nextTheme)
        })
      })

      transition.ready
        .then(() => {
          if (transitionSeqRef.current !== seq) return
          root.classList.remove("theme-wipe-preparing")
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${originX}px ${originY}px)`,
                `circle(${Math.ceil(maxRadius)}px at ${originX}px ${originY}px)`,
              ],
            },
            {
              duration: 850,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          )
        })
        .catch(() => {
          root.classList.remove("theme-wipe-preparing")
        })

      transition.finished
        .finally(() => {
          if (transitionSeqRef.current === seq) {
            root.classList.remove("theme-wipe-preparing")
          }
        })
        .catch(() => {
          // Ignore aborted transition errors on rapid toggles
        })
    },
    [theme]
  )

  const toggleTheme = useCallback(
    (origin?: ThemeTransitionOrigin) => {
      setTheme(theme === "dark" ? "light" : "dark", origin)
    },
    [theme, setTheme]
  )

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return ctx
}
