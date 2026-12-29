import { lazy, Suspense, useEffect } from "react"
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom"
import { CustomCursor } from "@/components/CustomCursor"
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider"
import { Footer } from "@/components/sections/Footer"
import { Navbar } from "@/components/sections/Navbar"
import { DotPattern } from "@/components/ui/dot-pattern"
import { TooltipProvider } from "@/components/ui/tooltip"
import { LanguageProvider, useLanguage } from "@/context/LanguageContext"
import { useSmoothScroll } from "@/context/SmoothScrollContext"
import { ThemeProvider } from "@/context/ThemeContext"
import { PROJECTS, UI_COPY } from "@/data/portfolio"

const HomePage = lazy(() =>
  import("@/pages/HomePage").then((m) => ({ default: m.HomePage }))
)
const WorksPage = lazy(() =>
  import("@/pages/WorksPage").then((m) => ({ default: m.WorksPage }))
)
const CaseStudyPage = lazy(() =>
  import("@/pages/CaseStudyPage").then((m) => ({ default: m.CaseStudyPage }))
)
const AboutPage = lazy(() =>
  import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage }))
)

function PageFallback() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="portfolio-container flex min-h-[60vh] flex-col gap-6 pt-16"
    >
      <div className="h-4 w-28 animate-pulse rounded bg-muted" />
      <div className="h-10 w-2/3 max-w-xl animate-pulse rounded bg-muted" />
      <div className="h-5 w-1/2 max-w-md animate-pulse rounded bg-muted" />
      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="aspect-[326/180] w-full animate-pulse rounded-lg bg-muted" />
        <div className="aspect-[326/180] w-full animate-pulse rounded-lg bg-muted" />
      </div>
    </div>
  )
}

function RouteObserver() {
  const { pathname } = useLocation()
  const { language } = useLanguage()
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    scrollTo(0, { immediate: true, force: true })
  }, [pathname, scrollTo])

  useEffect(() => {
    const titles = UI_COPY[language].pageTitles
    const normalizedPath =
      pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
    if (normalizedPath === "/") {
      document.title = titles.home
      return
    }
    if (normalizedPath === "/trabalhos") {
      document.title = titles.works
      return
    }
    if (normalizedPath.startsWith("/trabalhos/")) {
      const slug = normalizedPath.slice("/trabalhos/".length)
      const project = PROJECTS.find((p) => p.slug === slug)
      document.title = project
        ? `${project.title[language]} | Nathannael Silva`
        : titles.notFound
      return
    }
    if (normalizedPath === "/sobre") {
      document.title = titles.about
      return
    }
    document.title = titles.home
  }, [pathname, language])

  return null
}

function AppShell() {
  const { language } = useLanguage()
  const { scrollTo } = useSmoothScroll()
  const a11y = UI_COPY[language].a11y

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const main = document.getElementById("main-content")
    if (main) {
      scrollTo(main, { immediate: true, offset: -96 })
      main.focus({ preventScroll: true })
    }
  }

  return (
    <div className="relative z-0 flex min-h-svh flex-col overflow-x-clip text-foreground">
      {/* Global CSS DotPattern background across the full page */}
      <DotPattern
        viewportBackground
        color="var(--dot-bg)"
        glowColor="var(--dot-glow)"
        glow={5}
        interactive
        gap={24}
        size={2}
        radius={110}
      />

      {/* WCAG 2.4.1 Skip Link */}
      <a
        href="#main-content"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-ring"
      >
        {a11y.skipToContent}
      </a>

      <CustomCursor />
      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 scroll-mt-24 outline-none"
      >
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/trabalhos" element={<WorksPage />} />
            <Route path="/trabalhos/:slug" element={<CaseStudyPage />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SmoothScrollProvider>
          <TooltipProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
              <RouteObserver />
              <AppShell />
            </BrowserRouter>
          </TooltipProvider>
        </SmoothScrollProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
