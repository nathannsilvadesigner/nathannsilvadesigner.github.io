import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useLocation, useNavigate, useParams } from "react-router-dom"
import {
  ArrowLeft,
  ArrowRight,
  ArrowsOutSimple,
  Compass,
  Image as ImageIcon,
  Lightbulb,
  Palette,
  Quotes,
  Sparkle,
  Stack,
  Target,
  TrendUp,
} from "@phosphor-icons/react"
import { Reveal } from "@/components/Reveal"
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider"
import { BrandIdentityShowcase } from "@/components/sections/BrandIdentityShowcase"
import {
  ImageZoomLightbox,
  type ZoomLightboxItem,
} from "@/components/sections/ImageZoomLightbox"
import { InstagramCarousel } from "@/components/sections/InstagramCarousel"
import { LandingPageGallery } from "@/components/sections/LandingPageGallery"
import { ProductPhotoGallery } from "@/components/sections/ProductPhotoGallery"
import { SlideshowGallery } from "@/components/sections/SlideshowGallery"
import { SocialCampaignGallery } from "@/components/sections/SocialCampaignGallery"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/context/LanguageContext"
import { useSmoothScroll } from "@/context/SmoothScrollContext"
import {
  PROJECTS,
  UI_COPY,
  type CaseBulletItem,
  type CaseSymbolEvolution,
  type CaseVisualItem,
} from "@/data/portfolio"
import type { Language } from "@/context/LanguageContext"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"
import { runRouteTransition } from "@/lib/viewTransition"

type SectionId =
  | "context"
  | "landing-pages"
  | "emails"
  | "social-media"
  | "solution"
  | "process"
  | "results"
  | "reflection"

function CaseVisualFigure({
  visual,
  language,
  pendingBadge,
}: {
  visual: CaseVisualItem
  language: Language
  pendingBadge: string
}) {
  const aspectClass =
    visual.aspect === "16/10" ? "aspect-[16/10]" : "aspect-video"
  const fileName = visual.plannedFile.split("/").pop() ?? visual.plannedFile

  return (
    <figure className="flex flex-col gap-3">
      {visual.src ? (
        <div
          className={cn(
            "w-full overflow-hidden rounded-lg border border-border bg-card",
            aspectClass
          )}
        >
          {visual.staticSrc ? (
            <picture className="block size-full">
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet={assetUrl(visual.staticSrc)}
              />
              <img
                src={assetUrl(visual.src)}
                alt={visual.alt[language]}
                title={visual.alt[language]}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </picture>
          ) : (
            <img
              src={assetUrl(visual.src)}
              alt={visual.alt[language]}
              title={visual.alt[language]}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          )}
        </div>
      ) : (
        <div
          role="img"
          aria-label={visual.alt[language]}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border-strong bg-card/60 p-6 text-center md:p-8",
            aspectClass
          )}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
            <ImageIcon className="size-3.5" aria-hidden="true" />
            <span>{pendingBadge}</span>
          </span>
          <p className="max-w-lg text-sm font-medium text-foreground/90">
            {visual.caption[language]}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {fileName} · {visual.dimensions}
          </p>
        </div>
      )}
    </figure>
  )
}

function SectionHeader({
  eyebrow,
  headline,
  level = "h2",
}: {
  eyebrow: string
  headline?: string
  level?: "h2" | "h3"
}) {
  if (!headline) {
    const Heading = level
    return (
      <Heading className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-sm">
        {eyebrow}
      </Heading>
    )
  }

  const Heading = level
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground sm:text-xs">
        {eyebrow}
      </span>
      <Heading className="text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-[28px]">
        {headline}
      </Heading>
    </div>
  )
}

function capitalizeFirst(text: string): string {
  if (!text) return text
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function NumberedCardGrid({ items }: { items: CaseBulletItem[] }) {
  const colsClass =
    items.length === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 md:grid-cols-3"

  return (
    <div className={cn("grid gap-4", colsClass)}>
      {items.map((item, idx) => (
        <div
          key={`${item.label ?? ""}-${item.text}`}
          className="flex flex-col gap-3 rounded-xl border border-border bg-card/85 p-5 md:p-6"
        >
          <div className="flex flex-col gap-2">
            <span
              aria-hidden="true"
              className="text-3xl font-semibold leading-none tabular-nums tracking-tight text-muted-foreground/65 md:text-4xl"
            >
              {String(idx + 1).padStart(2, "0")}
            </span>
            {item.label && (
              <h3 className="text-base font-semibold leading-snug text-foreground">
                {item.label}
              </h3>
            )}
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
            {item.label ? capitalizeFirst(item.text) : item.text}
          </p>
        </div>
      ))}
    </div>
  )
}

const FEATURE_ICONS = [Palette, Sparkle, Target, Stack, Compass, Lightbulb]

function IconFeatureCardGrid({ items }: { items: CaseBulletItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item, idx) => {
        const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length]
        return (
          <div
            key={`${item.label ?? ""}-${item.text}`}
            className="flex flex-col gap-3.5 rounded-xl border border-border bg-card/85 p-5 md:p-6"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-muted/70 text-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1.5">
              {item.label && (
                <h4 className="text-base font-semibold leading-snug text-foreground">
                  {item.label}
                </h4>
              )}
              <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                {item.label ? capitalizeFirst(item.text) : item.text}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function AccentCalloutGrid({ items }: { items: CaseBulletItem[] }) {
  const colsClass =
    items.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"

  return (
    <div className={cn("grid gap-4", colsClass)}>
      {items.map((item) => (
        <div
          key={`${item.label ?? ""}-${item.text}`}
          className="relative flex flex-col gap-2 overflow-hidden rounded-xl border border-border bg-card/85 p-5 pl-6 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-cursor-accent"
        >
          {item.label && (
            <h4 className="text-base font-semibold leading-snug text-foreground">
              {item.label}
            </h4>
          )}
          <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
            {item.label ? capitalizeFirst(item.text) : item.text}
          </p>
        </div>
      ))}
    </div>
  )
}

const LEARNING_ICONS = [Compass, TrendUp, Lightbulb]

function SymbolEvolutionGrid({
  evolution,
  language,
  pendingBadge,
}: {
  evolution: CaseSymbolEvolution
  language: Language
  pendingBadge: string
}) {
  const copy = UI_COPY[language].caseStudy
  const steps = evolution.steps
  const total = steps.length

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0
  const currentStep = steps[safeIndex]

  const viewableEntries = useMemo(() => {
    const entries: Array<{ item: ZoomLightboxItem; stepPos: number }> = []
    steps.forEach((step, stepPos) => {
      if (step.gallery && step.gallery.length > 0) {
        step.gallery.forEach((study, studyIdx) => {
          entries.push({
            stepPos,
            item: {
              id: study.id,
              src: study.src,
              title: `${step.step} · ${study.label[language]}`,
              caption: step.caption[language],
              alt: study.alt[language],
              badge: `${step.step} / ${String(studyIdx + 1).padStart(2, "0")}`,
            },
          })
        })
      } else if (step.src) {
        entries.push({
          stepPos,
          item: {
            id: step.id,
            src: step.src,
            title: `${step.step}. ${step.title[language]}`,
            alt: step.alt[language],
            badge: step.step,
          },
        })
      }
    })
    return entries
  }, [language, steps])

  const viewableSteps: ZoomLightboxItem[] = useMemo(
    () => viewableEntries.map((entry) => entry.item),
    [viewableEntries]
  )

  const openStepLightbox = (itemId: string, trigger: HTMLButtonElement | null) => {
    const idx = viewableEntries.findIndex((entry) => entry.item.id === itemId)
    if (idx < 0) return
    lastTriggerRef.current = trigger
    setLightboxIndex(idx)
    setActiveIndex(viewableEntries[idx].stepPos)
    setLightboxOpen(true)
  }

  const closeStepLightbox = () => {
    setLightboxOpen(false)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }

  const goToStep = (nextIndex: number) => {
    if (total === 0) return
    setActiveIndex(Math.max(0, Math.min(nextIndex, total - 1)))
  }

  const handleStepperKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      goToStep(safeIndex - 1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      goToStep(safeIndex + 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      goToStep(0)
    } else if (event.key === "End") {
      event.preventDefault()
      goToStep(total - 1)
    }
  }

  if (total === 0 || !currentStep) {
    return null
  }

  const useVioletAccent = evolution.accent === "ac-violet"
  const progressPct = total > 1 ? (safeIndex / (total - 1)) * 100 : 100

  return (
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-foreground md:text-xl">
          {evolution.title[language]}
        </h3>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
          {evolution.subtitle[language]}
        </p>
      </div>

      {/* Horizontal Timeline Stepper (01 -> 02 -> 03 -> 04) */}
      <div
        role="tablist"
        aria-label={evolution.title[language]}
        onKeyDown={handleStepperKeyDown}
        className="relative px-1 pt-2 pb-1"
      >
        {/* Track Line + Animated Progress */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-7 right-[12.5%] left-[12.5%] h-0.5 bg-border"
        >
          <div
            style={{ width: `${progressPct}%` }}
            className={cn(
              "h-full transition-[width] duration-300 ease-out motion-reduce:transition-none",
              useVioletAccent ? "bg-ac-violet" : "bg-as-purple-light"
            )}
          />
        </div>

        <div className="relative grid grid-cols-4 gap-2">
          {steps.map((step, index) => {
            const isActive = index === safeIndex
            const isCompleted = index < safeIndex
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-current={isActive ? "step" : undefined}
                onClick={() => goToStep(index)}
                className="group flex cursor-pointer flex-col items-center gap-2.5 text-center focus-visible:outline-none"
              >
                <span
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-semibold tabular-nums transition-all duration-200 motion-reduce:transition-none",
                    "group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-ring",
                    isActive
                      ? useVioletAccent
                        ? "border-ac-violet bg-ac-violet text-lightbox-foreground shadow-sm ring-4 ring-ac-violet/20"
                        : "border-as-purple-light bg-as-purple-light text-lightbox-foreground shadow-sm ring-4 ring-as-purple-light/20"
                      : isCompleted
                        ? useVioletAccent
                          ? "border-ac-violet bg-card text-foreground"
                          : "border-as-purple-light bg-card text-foreground"
                        : "border-border-strong bg-card text-muted-foreground group-hover:border-foreground/50 group-hover:text-foreground"
                  )}
                >
                  {step.step}
                </span>
                <span
                  className={cn(
                    "hidden text-xs leading-snug transition-colors sm:block md:text-[13px]",
                    isActive
                      ? "font-semibold text-foreground"
                      : "font-medium text-muted-foreground group-hover:text-foreground"
                  )}
                >
                  {step.title[language]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Focused Stage Preview — minimal, clean, tightly framed */}
      <figure
        role="tabpanel"
        aria-label={`${currentStep.step}. ${currentStep.title[language]}`}
        className="flex flex-col gap-3"
      >
        {currentStep.gallery && currentStep.gallery.length > 0 ? (
          <div className="rounded-xl border border-border bg-card/60 p-3.5 sm:p-4 md:p-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
              {currentStep.gallery.map((study, idx) => (
                <button
                  key={study.id}
                  type="button"
                  onClick={(event) =>
                    openStepLightbox(study.id, event.currentTarget)
                  }
                  aria-label={`${study.label[language]} — ${copy.inspectDetails}`}
                  className="group flex cursor-zoom-in flex-col rounded-xl border border-border bg-card p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border border-border/70 bg-bc-canvas p-4 sm:p-5">
                    <img
                      src={assetUrl(study.src)}
                      alt={study.alt[language]}
                      title={study.alt[language]}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 bottom-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-strong/60 bg-background/90 text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    >
                      <ArrowsOutSimple className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                    <span className="truncate text-xs font-medium text-foreground">
                      {study.label[language]}
                    </span>
                    <span className="shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : currentStep.src ? (
          <button
            type="button"
            onClick={(event) =>
              openStepLightbox(currentStep.id, event.currentTarget)
            }
            aria-label={`${currentStep.step}. ${currentStep.title[language]} — ${copy.inspectDetails}`}
            className="group relative flex h-64 w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-border bg-bc-canvas p-5 text-left transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-72 md:h-80 md:p-7"
          >
            <img
              src={assetUrl(currentStep.src)}
              alt={currentStep.alt[language]}
              title={currentStep.alt[language]}
              loading="lazy"
              decoding="async"
              className="max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong/60 bg-background/90 text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            >
              <ArrowsOutSimple className="size-4" aria-hidden="true" />
            </span>
          </button>
        ) : (
          <div
            role="img"
            aria-label={currentStep.alt[language]}
            className="relative flex h-64 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-muted/30 p-4 text-center sm:h-72 md:h-80"
          >
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/85 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
              <ImageIcon className="size-3" aria-hidden="true" />
              <span>{pendingBadge}</span>
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {currentStep.plannedFile}
            </span>
          </div>
        )}

        <figcaption className="flex items-center justify-between gap-4 px-1">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-semibold leading-snug text-foreground sm:hidden">
              {currentStep.step}. {currentStep.title[language]}
            </span>
            <span className="text-xs leading-relaxed text-muted-foreground md:text-sm">
              {currentStep.caption[language]}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToStep(safeIndex - 1)}
              disabled={safeIndex === 0}
              aria-label={copy.carouselPreviousSlide}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background/85 text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToStep(safeIndex + 1)}
              disabled={safeIndex === total - 1}
              aria-label={copy.carouselNextSlide}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background/85 text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </figcaption>
      </figure>

      <ImageZoomLightbox
        items={viewableSteps}
        activeIndex={lightboxIndex}
        open={lightboxOpen}
        onIndexChange={(nextIdx) => {
          const matched = viewableEntries[nextIdx]
          if (!matched) return
          setLightboxIndex(nextIdx)
          setActiveIndex(matched.stepPos)
        }}
        onClose={closeStepLightbox}
        language={language}
        allowSurfaceToggle={false}
        defaultSurface="light"
      />
    </div>
  )
}

function StackedLearningList({ items }: { items: CaseBulletItem[] }) {
  return (
    <div className="flex flex-col gap-3.5">
      {items.map((item, idx) => {
        const Icon = LEARNING_ICONS[idx % LEARNING_ICONS.length]
        return (
          <div
            key={`${item.label ?? ""}-${item.text}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-card/85 p-5 md:p-6"
          >
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/70 text-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              {item.label && (
                <h3 className="text-base font-semibold leading-snug text-foreground">
                  {item.label}
                </h3>
              )}
              <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                {item.label ? capitalizeFirst(item.text) : item.text}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* Extended Lorem Ipsum test paragraphs so each section has realistic editorial height
   to preview scrollspy separation cleanly before real case copy is inserted */
const TEST_LOREM = {
  context:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  process:
    "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam.",
  results:
    "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper. Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet, wisi.",
}

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const { language } = useLanguage()
  const { scrollTo } = useSmoothScroll()
  const copy = UI_COPY[language].caseStudy
  const categoryLabels = UI_COPY[language].works.categoryLabels

  const fromOrigin = (location.state as { from?: "home" | "works" } | null)
    ?.from
  const backTarget = fromOrigin === "works" ? "/trabalhos" : "/"
  const backLabel =
    fromOrigin === "works" ? copy.backToWorks : copy.backToHome

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null

  const [activeState, setActiveState] = useState<{
    slug: string | undefined
    id: SectionId
  }>({
    slug,
    id: "context",
  })
  const activeSection = activeState.slug === slug ? activeState.id : "context"
  const isClickPinnedRef = useRef(false)

  const isShowcase = project?.caseStudy.mode === "showcase"
  const hasLandingPages = Boolean(project?.caseStudy.landingPages?.items.length)
  const hasEmails = Boolean(project?.caseStudy.emails?.items.length)
  const hasSocialCampaigns = Boolean(
    project?.caseStudy.socialCampaigns?.groups.length
  )
  const hasSolution = Boolean(project?.caseStudy.solution)
  const processBeforeSolution = Boolean(
    project?.caseStudy.processBeforeSolution
  )
  const hasReflection = Boolean(project?.caseStudy.reflection?.[language]?.length)

  const sections = useMemo<Array<{ id: SectionId; label: string }>>(() => {
    if (isShowcase) {
      const list: Array<{ id: SectionId; label: string }> = [
        { id: "context", label: copy.showcaseContextTitle },
      ]
      if (hasLandingPages) {
        list.push({
          id: "landing-pages",
          label:
            project?.caseStudy.landingPages?.title[language] ??
            copy.landingPagesNavLabel,
        })
      }
      if (hasEmails) {
        list.push({
          id: "emails",
          label:
            project?.caseStudy.emails?.title[language] ?? copy.emailsNavLabel,
        })
      }
      if (hasSocialCampaigns) {
        list.push({
          id: "social-media",
          label:
            project?.caseStudy.socialCampaigns?.title[language] ??
            copy.socialMediaNavLabel,
        })
      }
      return list
    }

    const list: Array<{ id: SectionId; label: string }> = [
      { id: "context", label: copy.contextTitle },
    ]
    const solutionEntry: { id: SectionId; label: string } = {
      id: "solution",
      label: copy.solutionTitle,
    }
    const processEntry: { id: SectionId; label: string } = {
      id: "process",
      label: hasSolution ? copy.processDecisionsTitle : copy.processTitle,
    }
    if (processBeforeSolution) {
      list.push(processEntry)
      if (hasSolution) list.push(solutionEntry)
    } else {
      if (hasSolution) list.push(solutionEntry)
      list.push(processEntry)
    }
    list.push({ id: "results", label: copy.resultsTitle })
    if (hasReflection) {
      list.push({ id: "reflection", label: copy.reflectionNavLabel })
    }
    return list
  }, [
    copy,
    language,
    project,
    isShowcase,
    hasLandingPages,
    hasEmails,
    hasSocialCampaigns,
    hasSolution,
    processBeforeSolution,
    hasReflection,
  ])

  const sectionIds = useMemo(
    () => sections.map((section) => section.id),
    [sections]
  )

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSection)
  )

  useEffect(() => {
    if (!project || typeof window === "undefined") return

    let rafId: number | null = null

    const releasePinOnUserScroll = () => {
      isClickPinnedRef.current = false
    }

    const releasePinOnScrollKey = (e: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      ) {
        isClickPinnedRef.current = false
      }
    }

    const updateActiveFromScroll = () => {
      rafId = null
      if (isClickPinnedRef.current) return

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      if (nearBottom) {
        const lastSectionId = sectionIds[sectionIds.length - 1] ?? "context"
        setActiveState((prev) =>
          prev.slug === slug && prev.id === lastSectionId
            ? prev
            : { slug, id: lastSectionId }
        )
        return
      }

      const readingOffset = 160
      let currentId: SectionId = "context"

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= readingOffset) {
          currentId = id
        }
      }

      setActiveState((prev) =>
        prev.slug === slug && prev.id === currentId
          ? prev
          : { slug, id: currentId }
      )
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll)
      }
    }

    window.addEventListener("wheel", releasePinOnUserScroll, { passive: true })
    window.addEventListener("touchmove", releasePinOnUserScroll, {
      passive: true,
    })
    window.addEventListener("keydown", releasePinOnScrollKey, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })

    return () => {
      window.removeEventListener("wheel", releasePinOnUserScroll)
      window.removeEventListener("touchmove", releasePinOnUserScroll)
      window.removeEventListener("keydown", releasePinOnScrollKey)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [project, slug, sectionIds])

  const handleAnimatedLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
    direction: "in" | "out",
    state?: { from?: "home" | "works" }
  ) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return
    }
    e.preventDefault()
    runRouteTransition(() => navigate(to, state ? { state } : undefined), direction)
  }

  if (!project || project.inProgress) {
    return (
      <div className="portfolio-container route-enter flex flex-col items-start gap-6 pt-14">
        <h1 className="text-3xl font-semibold text-foreground">
          {copy.notFoundTitle}
        </h1>
        <p className="text-base text-muted-foreground">{copy.notFoundDesc}</p>
        <Button
          variant="outline"
          className="min-h-10 rounded-full border-border-strong px-4"
          render={
            <Link
              to={backTarget}
              onClick={(e) => handleAnimatedLink(e, backTarget, "out")}
            />
          }
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {backLabel}
        </Button>
      </div>
    )
  }

  const navigableProjects = PROJECTS.filter((p) => !p.inProgress)
  const navIndex = navigableProjects.findIndex((p) => p.slug === project.slug)
  const nextProject =
    navigableProjects[(Math.max(0, navIndex) + 1) % navigableProjects.length]
  const nextProjectUrl = `/trabalhos/${nextProject.slug}`

  const handleSectionJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    e.preventDefault()
    isClickPinnedRef.current = true
    setActiveState({ slug, id })
    scrollTo(`#${id}`, { offset: -112 })
  }

  const heroCover = project.heroImage ?? project.thumbnail

  return (
    <article className="route-enter flex flex-col gap-10 md:gap-14">
      {/* Expanded Hero Cover Banner at the very top */}
      <div className="w-full border-b border-border bg-background">
        <div className="mx-auto aspect-[16/9] max-h-[520px] w-full max-w-[1920px] overflow-hidden sm:aspect-[21/9] min-[1921px]:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] min-[1921px]:[-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {heroCover ? (
            <img
              src={assetUrl(heroCover)}
              alt={(project.heroAlt ?? project.title)[language]}
              decoding="async"
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-card via-muted to-secondary p-8 text-center">
              <ImageIcon
                className="size-10 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-muted-foreground">
                {project.placeholderLabel[language]}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="portfolio-container">
        {/* Mobile / Tablet (< lg): Contextual Back link + compact horizontal section-jump bar */}
        <div className="mb-8 flex flex-col gap-5 lg:hidden">
          <Link
            to={backTarget}
            onClick={(e) => handleAnimatedLink(e, backTarget, "out")}
            className="group inline-flex min-h-10 w-fit items-center gap-2 rounded-sm py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <ArrowLeft
              className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span>{backLabel}</span>
          </Link>

          <nav
            aria-label={copy.sectionNavLabel}
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {sections.map((section) => {
              const isCurrent = activeSection === section.id
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => handleSectionJump(e, section.id)}
                  aria-current={isCurrent ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-9 shrink-0 items-center rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    isCurrent
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
                  )}
                >
                  {section.label}
                </a>
              )
            })}
          </nav>
        </div>

        {/* 2-Column Editorial Layout on Desktop (lg+) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Sidebar (Desktop lg+) — Contextual Back link + 48px gap + continuous gray rail */}
          <aside className="hidden lg:col-span-3 lg:sticky lg:top-28 lg:flex lg:flex-col lg:self-start">
            <Link
              to={backTarget}
              onClick={(e) => handleAnimatedLink(e, backTarget, "out")}
              className="group inline-flex min-h-10 w-fit items-center gap-2 rounded-sm py-1 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <ArrowLeft
                className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
              <span>{backLabel}</span>
            </Link>

            <nav
              aria-label={copy.sectionNavLabel}
              className="mt-12 flex flex-col gap-3"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                {copy.contentsLabel}
              </span>

              {/* Continuous gray vertical track + sliding active indicator */}
              <div className="relative pl-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1 bottom-1 left-0 w-[2px] rounded-full bg-border"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 w-[2px] rounded-full bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{
                    height: `${100 / sections.length}%`,
                    transform: `translateY(${activeIndex * 100}%)`,
                  }}
                />
                <div className="flex flex-col">
                  {sections.map((section) => {
                    const isCurrent = activeSection === section.id
                    return (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        onClick={(e) => handleSectionJump(e, section.id)}
                        aria-current={isCurrent ? "location" : undefined}
                        className={cn(
                          "inline-flex min-h-10 items-center text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          isCurrent
                            ? "font-semibold text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {section.label}
                      </a>
                    )
                  })}
                </div>
              </div>
            </nav>
          </aside>

          {/* Right Main Content */}
          <div className="flex flex-col gap-12 md:gap-16 lg:col-span-9">
            {/* Case Header — clean editorial style inspired by jessicahsu.design/uber */}
            <header className="flex flex-col gap-6 md:gap-8">
              <div className="flex flex-col gap-4">
                <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl md:leading-[1.12]">
                  {(project.headline ?? project.title)[language]}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  {project.summary[language]}
                </p>
              </div>

              {/* Framed typographic 4-column metadata bar with breathing room */}
              <dl className="my-2 grid grid-cols-2 gap-x-6 gap-y-5 rounded-xl border border-border bg-card/85 px-5 py-5 shadow-xs backdrop-blur-[2px] sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-border/80 md:my-3 md:px-6 md:py-6">
                <div className="flex flex-col gap-1.5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.11em] text-muted-foreground">
                    {copy.roleLabel}
                  </dt>
                  <dd className="text-sm font-medium leading-snug text-foreground md:text-[15px]">
                    {project.role[language]}
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.11em] text-muted-foreground">
                    {copy.yearLabel}
                  </dt>
                  <dd className="text-sm font-medium leading-snug text-foreground md:text-[15px]">
                    {project.year}
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.11em] text-muted-foreground">
                    {copy.sectorLabel}
                  </dt>
                  <dd className="text-sm font-medium leading-snug text-foreground md:text-[15px]">
                    {project.sector[language]}
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.11em] text-muted-foreground">
                    {copy.categoryLabel}
                  </dt>
                  <dd className="text-sm font-medium leading-snug text-foreground md:text-[15px]">
                    {categoryLabels[project.category]}
                  </dd>
                </div>
              </dl>
            </header>

            {!project.caseStudy.isPublished && (
              <div className="rounded-lg border border-dashed border-border-strong bg-card/50 px-4 py-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {copy.placeholderNotice}
              </div>
            )}

            {/* Narrative Sections */}
            <div className="flex flex-col gap-12 md:gap-16">
              <section
                id="context"
                className="flex scroll-mt-28 flex-col gap-5"
              >
                <Reveal className="flex flex-col gap-4">
                  <SectionHeader
                    eyebrow={
                      isShowcase ? copy.showcaseContextTitle : copy.contextTitle
                    }
                    headline={
                      project.caseStudy.sectionHeadlines?.context?.[language]
                    }
                  />
                  {(
                    project.caseStudy.contextParagraphs?.[language] ?? [
                      project.caseStudy.context[language],
                    ]
                  ).map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-relaxed text-foreground/90 md:text-[17px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {!project.caseStudy.isPublished && (
                    <p className="text-base leading-relaxed text-muted-foreground md:text-[17px]">
                      {TEST_LOREM.context}
                    </p>
                  )}
                </Reveal>
                {project.caseStudy.contextBullets?.[language] && (
                  <Reveal delay={60}>
                    <NumberedCardGrid
                      items={project.caseStudy.contextBullets[language]}
                    />
                  </Reveal>
                )}
              </section>

              {isShowcase ? (
                <>
                  {project.caseStudy.landingPages &&
                    project.caseStudy.landingPages.items.length > 0 && (
                      <>
                        <Separator />
                        <section
                          id="landing-pages"
                          className="flex scroll-mt-28 flex-col gap-6"
                        >
                          <Reveal className="flex flex-col gap-3">
                            <SectionHeader
                              eyebrow={
                                project.caseStudy.landingPages.title[language]
                              }
                            />
                            <p className="max-w-2xl text-base leading-relaxed text-foreground/90 md:text-[17px]">
                              {
                                project.caseStudy.landingPages.description[
                                  language
                                ]
                              }
                            </p>
                          </Reveal>
                          <Reveal delay={60}>
                            <LandingPageGallery
                              items={project.caseStudy.landingPages.items}
                              language={language}
                            />
                          </Reveal>
                        </section>
                      </>
                    )}

                  {project.caseStudy.emails &&
                    project.caseStudy.emails.items.length > 0 && (
                      <>
                        <Separator />
                        <section
                          id="emails"
                          className="flex scroll-mt-28 flex-col gap-6"
                        >
                          <Reveal className="flex flex-col gap-3">
                            <SectionHeader
                              eyebrow={project.caseStudy.emails.title[language]}
                            />
                            <p className="max-w-2xl text-base leading-relaxed text-foreground/90 md:text-[17px]">
                              {project.caseStudy.emails.description[language]}
                            </p>
                          </Reveal>
                          <Reveal delay={60}>
                            <LandingPageGallery
                              items={project.caseStudy.emails.items}
                              language={language}
                              columns={3}
                            />
                          </Reveal>
                        </section>
                      </>
                    )}

                  {project.caseStudy.socialCampaigns &&
                    project.caseStudy.socialCampaigns.groups.length > 0 && (
                      <>
                        <Separator />
                        <section
                          id="social-media"
                          className="flex scroll-mt-28 flex-col gap-6"
                        >
                          <Reveal className="flex flex-col gap-3">
                            <SectionHeader
                              eyebrow={
                                project.caseStudy.socialCampaigns.title[
                                  language
                                ]
                              }
                            />
                            <p className="max-w-2xl text-base leading-relaxed text-foreground/90 md:text-[17px]">
                              {
                                project.caseStudy.socialCampaigns.description[
                                  language
                                ]
                              }
                            </p>
                          </Reveal>
                          <Reveal delay={60}>
                            <SocialCampaignGallery
                              groups={project.caseStudy.socialCampaigns.groups}
                              language={language}
                            />
                          </Reveal>
                        </section>
                      </>
                    )}
                </>
              ) : (
                <>
                  {(() => {
                const solutionBlock = project.caseStudy.solution ? (
                  <>
                    <Separator />

                    <section
                      id="solution"
                      className="flex scroll-mt-28 flex-col gap-6"
                    >
                      <Reveal className="flex flex-col gap-4">
                        <SectionHeader
                          eyebrow={copy.solutionTitle}
                          headline={
                            project.caseStudy.sectionHeadlines?.solution?.[
                              language
                            ]
                          }
                        />
                        {project.caseStudy.solution.paragraphs[language].map(
                          (paragraph) => (
                            <p
                              key={paragraph}
                              className="text-base leading-relaxed text-foreground/90 md:text-[17px]"
                            >
                              {paragraph}
                            </p>
                          )
                        )}
                      </Reveal>

                      {project.caseStudy.solution.beforeAfter && (
                        <Reveal>
                          <BeforeAfterSlider
                            comparison={project.caseStudy.solution.beforeAfter}
                            language={language}
                          />
                        </Reveal>
                      )}

                      {(() => {
                        const visuals = project.caseStudy.solution.visuals ?? []
                        const carousels = project.caseStudy.solution.carousels
                        const photoCarousel =
                          project.caseStudy.solution.photoCarousel
                        const matchedAfter = Boolean(
                          carousels?.afterVisualId &&
                            visuals.some(
                              (v) => v.id === carousels.afterVisualId
                            )
                        )

                        const carouselSection =
                          carousels && carousels.decks.length > 0 ? (
                            <Reveal className="flex flex-col gap-5 pt-2">
                              <div className="flex flex-col gap-1.5">
                                <h3 className="text-lg font-semibold text-foreground md:text-xl">
                                  {carousels.title[language]}
                                </h3>
                                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                                  {carousels.description[language]}
                                </p>
                              </div>
                              <div
                                className={cn(
                                  "grid grid-cols-1 gap-6",
                                  carousels.decks.length > 1 &&
                                    "md:grid-cols-2 md:items-stretch"
                                )}
                              >
                                {carousels.decks.map((deck) => (
                                  <InstagramCarousel
                                    key={deck.id}
                                    deck={deck}
                                    language={language}
                                  />
                                ))}
                              </div>
                            </Reveal>
                          ) : null

                        const photoCarouselSection = photoCarousel ? (
                          <Reveal className="flex flex-col gap-5 pt-2">
                            <div className="flex flex-col gap-1.5">
                              <h3 className="text-lg font-semibold text-foreground md:text-xl">
                                {photoCarousel.title[language]}
                              </h3>
                              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                                {photoCarousel.description[language]}
                              </p>
                            </div>
                            {photoCarousel.displayMode === "slideshow" ? (
                              <SlideshowGallery
                                deck={photoCarousel.deck}
                                language={language}
                              />
                            ) : (
                              <ProductPhotoGallery
                                deck={photoCarousel.deck}
                                language={language}
                              />
                            )}
                          </Reveal>
                        ) : null

                        if (
                          visuals.length === 0 &&
                          !carouselSection &&
                          !photoCarouselSection
                        ) {
                          return null
                        }

                        return (
                          <div className="flex flex-col gap-10 pt-2">
                            {visuals.map((visual) => (
                              <div
                                key={visual.id}
                                className="flex flex-col gap-10"
                              >
                                <Reveal>
                                  <CaseVisualFigure
                                    visual={visual}
                                    language={language}
                                    pendingBadge={copy.imagePendingBadge}
                                  />
                                </Reveal>
                                {matchedAfter &&
                                  carousels?.afterVisualId === visual.id &&
                                  carouselSection}
                              </div>
                            ))}
                            {!matchedAfter && carouselSection}
                            {photoCarouselSection}
                          </div>
                        )
                      })()}
                    </section>
                  </>
                ) : null

                const processBlock = (
                  <>
                    <Separator />

                    <section
                      id="process"
                      className="flex scroll-mt-28 flex-col gap-8"
                    >
                      <Reveal className="flex flex-col gap-6">
                        <SectionHeader
                          eyebrow={
                            project.caseStudy.solution
                              ? copy.processDecisionsTitle
                              : copy.processTitle
                          }
                          headline={
                            project.caseStudy.sectionHeadlines?.process?.[
                              language
                            ]
                          }
                        />

                        {project.caseStudy.processGroups ? (
                          <div className="flex flex-col gap-8">
                            {project.caseStudy.processGroups.map(
                              (group, idx) => {
                                const groupItems = group.bullets[language]
                                const useFeatureGrid =
                                  idx === 1 || groupItems.length >= 3

                                return (
                                  <div
                                    key={group.title.pt}
                                    className="flex flex-col gap-4"
                                  >
                                    <h3 className="text-lg font-semibold text-foreground md:text-xl">
                                      {group.title[language]}
                                    </h3>
                                    {useFeatureGrid ? (
                                      <IconFeatureCardGrid items={groupItems} />
                                    ) : (
                                      <AccentCalloutGrid items={groupItems} />
                                    )}
                                  </div>
                                )
                              }
                            )}
                          </div>
                        ) : (
                          <>
                            <p className="text-base leading-relaxed text-foreground/90 md:text-[17px]">
                              {project.caseStudy.process[language]}
                            </p>
                            {!project.caseStudy.isPublished && (
                              <p className="text-base leading-relaxed text-muted-foreground md:text-[17px]">
                                {TEST_LOREM.process}
                              </p>
                            )}
                          </>
                        )}
                      </Reveal>

                      {project.caseStudy.symbolEvolution && (
                        <Reveal>
                          <SymbolEvolutionGrid
                            evolution={project.caseStudy.symbolEvolution}
                            language={language}
                            pendingBadge={copy.imagePendingBadge}
                          />
                        </Reveal>
                      )}

                      {project.caseStudy.brandIdentity && (
                        <Reveal>
                          <BrandIdentityShowcase
                            brandIdentity={project.caseStudy.brandIdentity}
                            language={language}
                          />
                        </Reveal>
                      )}

                      {project.caseStudy.processVisuals &&
                        project.caseStudy.processVisuals.length > 0 && (
                          <div className="flex flex-col gap-8 pt-2">
                            {project.caseStudy.processVisuals.map((visual) => (
                              <Reveal key={visual.id}>
                                <CaseVisualFigure
                                  visual={visual}
                                  language={language}
                                  pendingBadge={copy.imagePendingBadge}
                                />
                              </Reveal>
                            ))}
                          </div>
                        )}
                    </section>
                  </>
                )

                return processBeforeSolution ? (
                  <>
                    {processBlock}
                    {solutionBlock}
                  </>
                ) : (
                  <>
                    {solutionBlock}
                    {processBlock}
                  </>
                )
              })()}

              <Separator />

              <section
                id="results"
                className="flex scroll-mt-28 flex-col gap-10"
              >
                <Reveal className="flex flex-col gap-4">
                  <SectionHeader
                    eyebrow={copy.resultsTitle}
                    headline={
                      project.caseStudy.sectionHeadlines?.results?.[language]
                    }
                  />
                  <p className="text-base leading-relaxed text-foreground/90 md:text-[17px]">
                    {project.caseStudy.results[language]}
                  </p>
                  {!project.caseStudy.isPublished && (
                    <p className="text-base leading-relaxed text-muted-foreground md:text-[17px]">
                      {TEST_LOREM.results}
                    </p>
                  )}
                </Reveal>

                {project.caseStudy.resultsBullets?.[language] && (
                  <Reveal delay={60}>
                    <NumberedCardGrid
                      items={project.caseStudy.resultsBullets[language]}
                    />
                  </Reveal>
                )}

                {project.caseStudy.testimonials &&
                  project.caseStudy.testimonials.items.length > 0 && (
                    <Reveal className="flex flex-col gap-4">
                      <h3 className="text-lg font-semibold text-foreground md:text-xl">
                        {copy.testimonialsTitle}
                      </h3>
                      {project.caseStudy.testimonials.note && (
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {project.caseStudy.testimonials.note[language]}
                        </p>
                      )}
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {project.caseStudy.testimonials.items.map((item) => {
                          const isOrangeAccent =
                            project.caseStudy.testimonials?.quoteAccent ===
                            "bc-orange"
                          return (
                            <blockquote
                              key={item.quote.pt}
                              className={cn(
                                "relative flex flex-col justify-between gap-4 overflow-hidden rounded-xl border border-border bg-card/85 p-5 pl-6 before:absolute before:inset-y-0 before:left-0 before:w-[3px]",
                                isOrangeAccent
                                  ? "before:bg-bc-orange"
                                  : "before:bg-cursor-accent"
                              )}
                            >
                              <div className="flex flex-col gap-3">
                                <Quotes
                                  className={cn(
                                    "size-4",
                                    isOrangeAccent
                                      ? "text-bc-orange"
                                      : "text-muted-foreground"
                                  )}
                                  weight="fill"
                                  aria-hidden="true"
                                />
                                <p className="text-sm leading-relaxed text-foreground/95 md:text-[15px]">
                                  “{item.quote[language]}”
                                </p>
                              </div>
                              <footer className="text-xs font-medium text-muted-foreground">
                                {item.source[language]}
                              </footer>
                            </blockquote>
                          )
                        })}
                      </div>
                    </Reveal>
                  )}
              </section>

              {project.caseStudy.reflection?.[language] && (
                <>
                  <Separator />

                  <section
                    id="reflection"
                    className="flex scroll-mt-28 flex-col gap-6"
                  >
                    <Reveal className="flex flex-col gap-5">
                      <SectionHeader
                        eyebrow={copy.reflectionTitle}
                        headline={
                          project.caseStudy.sectionHeadlines?.reflection?.[
                            language
                          ]
                        }
                        level="h2"
                      />
                      <StackedLearningList
                        items={project.caseStudy.reflection[language]}
                      />
                    </Reveal>
                  </section>
                </>
              )}
                </>
              )}
            </div>

            {/* Next Project Navigation */}
            <Separator />
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {copy.nextProject}
                </span>
                <Link
                  to={nextProjectUrl}
                  state={{ from: fromOrigin }}
                  onClick={(e) =>
                    handleAnimatedLink(e, nextProjectUrl, "in", {
                      from: fromOrigin,
                    })
                  }
                  className="group inline-flex min-h-10 items-center gap-2 rounded-sm py-1 text-lg font-semibold text-foreground transition-colors hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:text-xl"
                >
                  <span>{nextProject.title[language]}</span>
                  <ArrowRight
                    className="size-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
