import { useRef, useState } from "react"
import {
  ArrowsOutSimple,
  Image as ImageIcon,
  Moon,
  Sun,
} from "@phosphor-icons/react"
import {
  ImageZoomLightbox,
  type ZoomLightboxItem,
} from "@/components/sections/ImageZoomLightbox"
import type { Language } from "@/context/LanguageContext"
import {
  UI_COPY,
  type CaseBrandColorToken,
  type CaseBrandFontToken,
  type CaseBrandIdentity,
} from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

interface BrandIdentityShowcaseProps {
  brandIdentity: CaseBrandIdentity
  language: Language
}

const SWATCH_CLASS_BY_TOKEN: Record<CaseBrandColorToken, string> = {
  "bc-cream": "bg-bc-cream",
  "bc-blush": "bg-bc-blush",
  "bc-burgundy": "bg-bc-burgundy",
  "bc-orange": "bg-bc-orange",
  "as-purple-light": "bg-as-purple-light",
  "as-purple-deep": "bg-as-purple-deep",
  "as-purple-dark": "bg-as-purple-dark",
  "as-black": "bg-as-black",
  "as-ice": "bg-as-ice",
  "as-gold": "bg-as-gold",
  "ac-black": "bg-ac-black",
  "ac-white": "bg-ac-white",
  "ac-offwhite": "bg-ac-offwhite",
  "ac-lavender-light": "bg-ac-lavender-light",
  "ac-lavender": "bg-ac-lavender",
  "ac-violet": "bg-ac-violet",
  "ac-plum": "bg-ac-plum",
  "ac-eggplant": "bg-ac-eggplant",
  "ac-web-slate": "bg-ac-web-slate",
  "ac-web-sage": "bg-ac-web-sage",
  "ac-web-sand": "bg-ac-web-sand",
  "ac-web-rose": "bg-ac-web-rose",
}

const FONT_CLASS_BY_TOKEN: Record<CaseBrandFontToken, string> = {
  evogria: "font-evogria font-normal tracking-wide",
  frederick: "font-frederick font-normal tracking-wide",
  madjoe: "font-madjoe font-normal",
  lexend: "font-lexend font-normal",
  merriweather: "font-merriweather font-normal",
  mulish: "font-mulish font-normal",
}

export function BrandIdentityShowcase({
  brandIdentity,
  language,
}: BrandIdentityShowcaseProps) {
  const copy = UI_COPY[language].caseStudy
  const pendingBadge = copy.imagePendingBadge
  const [logoSurface, setLogoSurface] = useState<"light" | "dark">("light")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const lastLogoTriggerRef = useRef<HTMLButtonElement | null>(null)

  const viewableLogos: ZoomLightboxItem[] = brandIdentity.logos
    .filter((logo): logo is typeof logo & { src: string } => Boolean(logo.src))
    .map((logo) => ({
      id: logo.id,
      src: logo.src,
      darkSrc: logo.darkSrc,
      title: logo.title[language],
      caption: logo.caption[language],
      alt: logo.alt[language],
    }))

  const openLogoLightbox = (logoId: string, trigger: HTMLButtonElement | null) => {
    const idx = viewableLogos.findIndex((item) => item.id === logoId)
    if (idx < 0) return
    lastLogoTriggerRef.current = trigger
    setLightboxIndex(idx)
    setLightboxOpen(true)
  }

  const closeLogoLightbox = () => {
    setLightboxOpen(false)
    window.requestAnimationFrame(() => {
      lastLogoTriggerRef.current?.focus()
    })
  }

  const logosGridClass =
    brandIdentity.logos.length === 3 || brandIdentity.logos.length === 5
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      : "grid grid-cols-1 gap-4 sm:grid-cols-2"
  const paletteGridClass =
    brandIdentity.palette.length === 6
      ? "grid grid-cols-2 gap-4 sm:grid-cols-3"
      : "grid grid-cols-2 gap-4 sm:grid-cols-4"
  const typographyGridClass =
    brandIdentity.typography.length === 2 ||
    brandIdentity.typography.length === 4
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
      : "grid grid-cols-1 gap-4 md:grid-cols-3"

  return (
    <div className="flex flex-col gap-8 pt-2">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-foreground md:text-xl">
          {brandIdentity.title[language]}
        </h3>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
          {brandIdentity.subtitle[language]}
        </p>
      </div>

      {/* Block 1: Logos (Interactive Zoom + Optional Light/Dark Preview Toggle) */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {brandIdentity.logosLabel[language]}
          </h4>

          {brandIdentity.enableLogoSurfaceToggle && (
            <div
              role="group"
              aria-label={`${copy.lightSurface} / ${copy.darkSurface}`}
              className="inline-flex items-center rounded-full border border-border bg-card p-0.5"
            >
              <button
                type="button"
                onClick={() => setLogoSurface("light")}
                aria-pressed={logoSurface === "light"}
                className={cn(
                  "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
                  logoSurface === "light"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Sun className="size-3.5" aria-hidden="true" />
                <span>{copy.lightSurface}</span>
              </button>
              <button
                type="button"
                onClick={() => setLogoSurface("dark")}
                aria-pressed={logoSurface === "dark"}
                className={cn(
                  "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
                  logoSurface === "dark"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Moon className="size-3.5" aria-hidden="true" />
                <span>{copy.darkSurface}</span>
              </button>
            </div>
          )}
        </div>
        <div className={logosGridClass}>
          {brandIdentity.logos.map((logo) => {
            const activeLogoSrc =
              logoSurface === "dark" && logo.darkSrc ? logo.darkSrc : logo.src
            return (
              <div
                key={logo.id}
                className="flex flex-col gap-3.5 rounded-xl border border-border bg-card/85 p-5"
              >
                {activeLogoSrc ? (
                  <button
                    type="button"
                    onClick={(event) =>
                      openLogoLightbox(logo.id, event.currentTarget)
                    }
                    aria-label={`${logo.title[language]} — ${copy.inspectDetails}`}
                    className={cn(
                      "group relative flex h-56 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-border p-6 transition-colors duration-200 hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:h-64 md:p-8",
                      logoSurface === "dark"
                        ? "bg-lightbox-surface"
                        : "bg-bc-canvas"
                    )}
                  >
                    <img
                      src={assetUrl(activeLogoSrc)}
                      alt={logo.alt[language]}
                      title={logo.alt[language]}
                      loading="lazy"
                      decoding="async"
                      className="max-h-40 max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none md:max-h-48"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-border-strong/60 bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    >
                      <ArrowsOutSimple className="size-3.5" aria-hidden="true" />
                      <span>{copy.inspectDetails}</span>
                    </span>
                  </button>
                ) : (
                  <div
                    role="img"
                    aria-label={logo.alt[language]}
                    className="flex h-56 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-muted/30 p-4 text-center md:h-64"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/85 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                      <ImageIcon className="size-3" aria-hidden="true" />
                      <span>{pendingBadge}</span>
                    </span>
                    {logo.plannedFile && (
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {logo.plannedFile}
                      </span>
                    )}
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-semibold text-foreground md:text-[15px]">
                    {logo.title[language]}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground md:text-sm">
                    {logo.caption[language]}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Block 2: Official Palette (4 Color Swatch Cards) */}
      <div className="flex flex-col gap-4">
        <h4 className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          {brandIdentity.paletteLabel[language]}
        </h4>
        <div className={paletteGridClass}>
          {brandIdentity.palette.map((swatch) => (
            <div
              key={swatch.token}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card/85 p-4"
            >
              <div
                aria-hidden="true"
                className={cn(
                  "h-24 w-full rounded-lg border border-border",
                  SWATCH_CLASS_BY_TOKEN[swatch.token]
                )}
              />
              <div className="flex flex-col gap-1.5">
                <p className="text-sm font-semibold text-foreground">
                  {swatch.name[language]}
                </p>
                <dl className="flex flex-col gap-0.5 font-mono text-xs text-muted-foreground">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="uppercase opacity-80">HEX</dt>
                    <dd className="text-foreground/90">{swatch.hex}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="uppercase opacity-80">RGB</dt>
                    <dd className="text-foreground/90">{swatch.rgb}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>

        {brandIdentity.secondaryPalette && (
          <div className="flex flex-col gap-4 pt-3">
            <h4 className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
              {brandIdentity.secondaryPalette.label[language]}
            </h4>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {brandIdentity.secondaryPalette.swatches.map((swatch) => (
                <div
                  key={swatch.token}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card/85 p-4"
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      "h-24 w-full rounded-lg border border-border",
                      SWATCH_CLASS_BY_TOKEN[swatch.token]
                    )}
                  />
                  <div className="flex flex-col gap-1.5">
                    <p className="text-sm font-semibold text-foreground">
                      {swatch.name[language]}
                    </p>
                    <dl className="flex flex-col gap-0.5 font-mono text-xs text-muted-foreground">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="uppercase opacity-80">HEX</dt>
                        <dd className="text-foreground/90">{swatch.hex}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="uppercase opacity-80">RGB</dt>
                        <dd className="text-foreground/90">{swatch.rgb}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Block 3: Typography Hierarchy (Casual Regular + Gilroy Regular / Bold) */}
      <div className="flex flex-col gap-4">
        <h4 className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          {brandIdentity.typographyLabel[language]}
        </h4>
        <div className={typographyGridClass}>
          {brandIdentity.typography.map((spec) => {
            const typeClass = spec.fontToken
              ? FONT_CLASS_BY_TOKEN[spec.fontToken]
              : cn(
                  spec.variant === "serif" && "font-serif font-normal",
                  spec.variant === "sans-regular" && "font-sans font-normal",
                  spec.variant === "sans-bold" && "font-sans font-bold",
                  spec.variant === "display-uppercase" &&
                    "font-heading font-bold uppercase tracking-wider",
                  spec.variant === "display-bold" &&
                    "font-heading font-semibold tracking-tight"
                )
            const specimenClass = spec.fontToken
              ? FONT_CLASS_BY_TOKEN[spec.fontToken]
              : cn(
                  spec.variant === "serif" && "font-serif font-normal",
                  spec.variant === "sans-regular" && "font-sans font-normal",
                  spec.variant === "sans-bold" && "font-sans font-bold",
                  spec.variant === "display-uppercase" &&
                    "font-heading font-semibold uppercase tracking-wider",
                  spec.variant === "display-bold" &&
                    "font-heading font-semibold tracking-tight"
                )

            return (
              <div
                key={spec.id}
                className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card/85 p-5"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                    {spec.role[language]}
                  </span>
                  <p className={cn("text-lg text-foreground", typeClass)}>
                    {spec.name}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className={cn(
                    "flex flex-col gap-2 border-t border-border pt-4 text-foreground/90",
                    specimenClass
                  )}
                >
                  <span
                    className={cn(
                      "leading-tight tracking-tight",
                      spec.fontToken ? "text-4xl" : "text-3xl leading-none"
                    )}
                  >
                    Aa
                  </span>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {spec.sampleText}
                  </p>
                  {spec.numerals && (
                    <p className="text-xs tracking-wider text-muted-foreground">
                      {spec.numerals}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Block 4: Physical Touchpoints & Mockups Bento Grid */}
      {brandIdentity.mockups && (
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {brandIdentity.mockups.label[language]}
          </h4>
          <figure className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-xl border border-border bg-card/85 shadow-sm">
              <img
                src={assetUrl(brandIdentity.mockups.src)}
                alt={brandIdentity.mockups.alt[language]}
                title={brandIdentity.mockups.alt[language]}
                loading="lazy"
                className="h-auto w-full object-contain"
              />
            </div>
          </figure>
        </div>
      )}
      <ImageZoomLightbox
        key={logoSurface}
        items={viewableLogos}
        activeIndex={lightboxIndex}
        open={lightboxOpen}
        onIndexChange={setLightboxIndex}
        onClose={closeLogoLightbox}
        language={language}
        allowSurfaceToggle={Boolean(brandIdentity.enableLogoSurfaceToggle)}
        defaultSurface={logoSurface}
      />
    </div>
  )
}
