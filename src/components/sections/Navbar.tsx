import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  ArrowUpRight,
  Globe,
  List,
  Moon,
  Sun,
} from "@phosphor-icons/react"
import { useSmoothScroll } from "@/context/SmoothScrollContext"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useLanguage } from "@/context/LanguageContext"
import { useTheme } from "@/context/ThemeContext"
import { NAV_AVATAR_PATH, RESUME_PDF_PATH, UI_COPY } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

function NavRollLabel({ label, active }: { label: string; active: boolean }) {
  return (
    <span className="nav-roll-wrap">
      <span className="nav-roll-inner">
        <span
          className={cn(
            "nav-roll-face nav-roll-front",
            active ? "font-semibold text-foreground" : "text-muted-foreground"
          )}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "nav-roll-face nav-roll-back text-foreground",
            active && "font-semibold"
          )}
        >
          {label}
        </span>
      </span>
    </span>
  )
}

export function Navbar() {
  const { language, setLanguage } = useLanguage()
  const { theme, setTheme, toggleTheme } = useTheme()
  const { scrollTo } = useSmoothScroll()
  const location = useLocation()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [hiddenState, setHiddenState] = useState<{
    path: string
    hidden: boolean
  }>({
    path: location.pathname,
    hidden: false,
  })
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false)

  const pathnameRef = useRef(location.pathname)
  const lastScrollYRef = useRef(0)
  const scrollAccumRef = useRef(0)
  const lastInputWasPointerRef = useRef(false)

  const isHidden =
    hiddenState.path === location.pathname && hiddenState.hidden

  const copy = UI_COPY[language].nav
  const a11y = UI_COPY[language].a11y
  const resumeHref = assetUrl(RESUME_PDF_PATH)

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/"
    return location.pathname.startsWith(path)
  }

  useEffect(() => {
    pathnameRef.current = location.pathname
    lastScrollYRef.current = typeof window !== "undefined" ? window.scrollY : 0
    scrollAccumRef.current = 0
  }, [location.pathname])

  useEffect(() => {
    if (typeof window === "undefined") return

    const handlePointerDown = () => {
      lastInputWasPointerRef.current = true
      setHasKeyboardFocus(false)
    }

    const handleKeyDown = () => {
      lastInputWasPointerRef.current = false
    }

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY)
      const delta = currentY - lastScrollYRef.current
      lastScrollYRef.current = currentY

      if (currentY < 40) {
        scrollAccumRef.current = 0
        setHiddenState((prev) =>
          prev.hidden ? { path: pathnameRef.current, hidden: false } : prev
        )
        return
      }

      if (delta === 0) return

      // Accumulate directional travel so smooth scroll (Lenis at 60/120Hz) triggers reliably
      if (
        (delta > 0 && scrollAccumRef.current < 0) ||
        (delta < 0 && scrollAccumRef.current > 0)
      ) {
        scrollAccumRef.current = 0
      }
      scrollAccumRef.current += delta

      if (currentY > 80 && scrollAccumRef.current >= 18) {
        scrollAccumRef.current = 0
        setHiddenState((prev) =>
          !prev.hidden || prev.path !== pathnameRef.current
            ? { path: pathnameRef.current, hidden: true }
            : prev
        )
      } else if (scrollAccumRef.current <= -12) {
        scrollAccumRef.current = 0
        setHiddenState((prev) =>
          prev.hidden ? { path: pathnameRef.current, hidden: false } : prev
        )
      }
    }

    window.addEventListener("pointerdown", handlePointerDown, { passive: true })
    window.addEventListener("keydown", handleKeyDown, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown)
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const scrollToContact = () => {
    setMobileOpen(false)
    const el = document.getElementById("contato")
    if (el) {
      scrollTo(el, { offset: -88 })
      el.focus({ preventScroll: true })
    }
  }

  const showNavbar = !isHidden || hasKeyboardFocus || mobileOpen

  return (
    <header
      onFocusCapture={(e) => {
        if (
          !lastInputWasPointerRef.current ||
          (e.target instanceof HTMLElement && e.target.matches(":focus-visible"))
        ) {
          setHasKeyboardFocus(true)
        }
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHasKeyboardFocus(false)
        }
      }}
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none has-[:focus-visible]:translate-y-0",
        showNavbar ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="portfolio-container flex h-16 items-center justify-between lg:h-[72px]">
        <Link
          to="/"
          aria-current={isActive("/") ? "page" : undefined}
          className="group inline-flex min-h-10 items-center gap-2.5 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <img
            src={assetUrl(NAV_AVATAR_PATH)}
            alt="Nathannael Silva"
            width={36}
            height={36}
            className="size-8 rounded-full object-cover object-top ring-1 ring-border transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none lg:size-9"
          />
          <span className="text-base font-semibold tracking-tight text-foreground">
            Nathannael Silva
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label={copy.primaryNavLabel}
          className="hidden items-center gap-1.5 md:flex"
        >
          {/* All 4 menu items standardized with smooth 3D vertical text-roll */}
          <Link
            to="/trabalhos"
            aria-current={isActive("/trabalhos") ? "page" : undefined}
            className="group/nav inline-flex min-h-9 items-center rounded-md px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <NavRollLabel label={copy.works} active={isActive("/trabalhos")} />
          </Link>
          <Link
            to="/sobre"
            aria-current={isActive("/sobre") ? "page" : undefined}
            className="group/nav inline-flex min-h-9 items-center rounded-md px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <NavRollLabel label={copy.about} active={isActive("/sobre")} />
          </Link>
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group/nav inline-flex min-h-9 items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <NavRollLabel label={copy.resume} active={false} />
            <ArrowUpRight
              className="size-3.5 text-muted-foreground transition-all duration-300 group-hover/nav:translate-x-0.5 group-hover/nav:-translate-y-0.5 group-hover/nav:text-foreground motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span className="sr-only"> ({a11y.opensInNewTab})</span>
          </a>
          <button
            type="button"
            onClick={scrollToContact}
            className="group/nav inline-flex min-h-9 cursor-pointer items-center rounded-md px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <NavRollLabel label={copy.contact} active={false} />
          </button>

          <span
            role="separator"
            aria-orientation="vertical"
            className="mx-2 h-4 w-px shrink-0 self-center bg-border"
          />

          {/* Direct Single-Click Language Toggle (3D vertical flip on click only) */}
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="default"
                  onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
                  aria-label={copy.switchLanguageAria}
                  className="min-h-9 cursor-pointer gap-1.5 text-muted-foreground hover:text-foreground"
                />
              }
            >
              <Globe className="size-4" aria-hidden="true" />
              <span
                className="lang-flip-wrap text-xs font-medium tracking-wide uppercase"
                data-lang={language}
              >
                <span className="lang-flip-inner">
                  <span
                    className="lang-flip-face lang-flip-pt"
                    aria-hidden={language !== "pt"}
                  >
                    PT-BR
                  </span>
                  <span
                    className="lang-flip-face lang-flip-en"
                    aria-hidden={language !== "en"}
                  >
                    EN
                  </span>
                </span>
              </span>
            </TooltipTrigger>
            <TooltipContent>{copy.switchLanguage}</TooltipContent>
          </Tooltip>

          {/* Direct Single-Click Theme Toggle Button (with circular splash View Transition) */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const x = e.clientX || rect.left + rect.width / 2
              const y = e.clientY || rect.top + rect.height / 2
              toggleTheme({ x, y })
            }}
            aria-label={
              theme === "dark" ? copy.switchToLight : copy.switchToDark
            }
            className="size-9 cursor-pointer text-muted-foreground hover:text-foreground"
          >
            {theme === "dark" ? (
              <Moon className="size-4" aria-hidden="true" />
            ) : (
              <Sun className="size-4" aria-hidden="true" />
            )}
          </Button>
        </nav>

        {/* Mobile menu (Sheet) — 44x44px touch target (WCAG 2.5.8) */}
        <div className="flex items-center gap-1 md:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-lg"
                  aria-label={copy.openMenu}
                  className="size-11 text-foreground"
                />
              }
            >
              <List className="size-6" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              closeLabel={copy.closeMenu}
              className="w-72 border-border bg-background"
            >
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {copy.menuTitle}
                </SheetTitle>
              </SheetHeader>

              <nav
                aria-label={copy.mobileNavLabel}
                className="flex flex-col gap-1 px-4 py-4"
              >
                <Link
                  to="/"
                  aria-current={isActive("/") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center rounded-md px-3 py-2.5 text-base font-semibold transition-colors ${
                    isActive("/")
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {copy.home}
                </Link>
                <Link
                  to="/trabalhos"
                  aria-current={isActive("/trabalhos") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center rounded-md px-3 py-2.5 text-base font-semibold transition-colors ${
                    isActive("/trabalhos")
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {copy.works}
                </Link>
                <Link
                  to="/sobre"
                  aria-current={isActive("/sobre") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center rounded-md px-3 py-2.5 text-base font-semibold transition-colors ${
                    isActive("/sobre")
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {copy.about}
                </Link>
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-md px-3 py-2.5 text-base font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <span>{copy.resume}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only"> ({a11y.opensInNewTab})</span>
                </a>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="flex min-h-11 cursor-pointer items-center rounded-md px-3 py-2.5 text-left text-base font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {copy.contact}
                </button>
              </nav>

              <Separator />

              <div className="flex flex-col gap-4 px-4 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                    {copy.language}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant={language === "pt" ? "secondary" : "outline"}
                      size="sm"
                      aria-pressed={language === "pt"}
                      onClick={() => setLanguage("pt")}
                      className="min-h-9 min-w-12"
                    >
                      PT-BR
                    </Button>
                    <Button
                      variant={language === "en" ? "secondary" : "outline"}
                      size="sm"
                      aria-pressed={language === "en"}
                      onClick={() => setLanguage("en")}
                      className="min-h-9 min-w-11"
                    >
                      EN
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                    {copy.theme}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant={theme === "dark" ? "secondary" : "outline"}
                      size="sm"
                      aria-pressed={theme === "dark"}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect()
                        setTheme("dark", {
                          x: e.clientX || rect.left + rect.width / 2,
                          y: e.clientY || rect.top + rect.height / 2,
                        })
                      }}
                      className="min-h-9 gap-1.5"
                    >
                      <Moon className="size-3.5" aria-hidden="true" />
                      {copy.themeDark}
                    </Button>
                    <Button
                      variant={theme === "light" ? "secondary" : "outline"}
                      size="sm"
                      aria-pressed={theme === "light"}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect()
                        setTheme("light", {
                          x: e.clientX || rect.left + rect.width / 2,
                          y: e.clientY || rect.top + rect.height / 2,
                        })
                      }}
                      className="min-h-9 gap-1.5"
                    >
                      <Sun className="size-3.5" aria-hidden="true" />
                      {copy.themeLight}
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
