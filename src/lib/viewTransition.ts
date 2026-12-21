import { flushSync } from "react-dom"

interface ViewTransitionHandle {
  ready: Promise<unknown>
  finished: Promise<unknown>
}

export function runRouteTransition(
  navigateCallback: () => void,
  direction: "in" | "out" = "in"
) {
  if (typeof window === "undefined") {
    navigateCallback()
    return
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  const startViewTransition = (
    document as unknown as {
      startViewTransition?: (cb: () => void) => ViewTransitionHandle
    }
  ).startViewTransition

  if (prefersReducedMotion || typeof startViewTransition !== "function") {
    navigateCallback()
    return
  }

  const transition = startViewTransition.call(document, () => {
    flushSync(() => {
      navigateCallback()
    })
  })

  transition.ready
    .then(() => {
      const oldFrames: Keyframe[] =
        direction === "in"
          ? [
              { opacity: 1, transform: "scale(1)" },
              { opacity: 0, transform: "scale(0.985)" },
            ]
          : [
              { opacity: 1, transform: "scale(1)" },
              { opacity: 0, transform: "scale(1.015)" },
            ]

      const newFrames: Keyframe[] =
        direction === "in"
          ? [
              { opacity: 0, transform: "scale(0.97) translateY(16px)" },
              { opacity: 1, transform: "scale(1) translateY(0px)" },
            ]
          : [
              { opacity: 0, transform: "scale(0.985) translateY(-10px)" },
              { opacity: 1, transform: "scale(1) translateY(0px)" },
            ]

      document.documentElement.animate(oldFrames, {
        duration: 320,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-old(root)",
      })

      document.documentElement.animate(newFrames, {
        duration: 420,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      })
    })
    .catch(() => {
      // Ignore aborted transitions on rapid navigation
    })
}
