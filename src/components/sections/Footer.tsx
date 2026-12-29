import { Link } from "react-router-dom"
import { ArrowUpRight } from "@phosphor-icons/react"
import { Reveal } from "@/components/Reveal"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useLanguage } from "@/context/LanguageContext"
import { CONTACT_LINKS, RESUME_PDF_PATH, UI_COPY } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { language } = useLanguage()
  const copy = UI_COPY[language].footer
  const a11y = UI_COPY[language].a11y
  const resumeHref = assetUrl(RESUME_PDF_PATH)

  return (
    <footer
      id="contato"
      tabIndex={-1}
      className="relative mt-16 scroll-mt-24 overflow-hidden border-t border-border bg-background/70 backdrop-blur-[2px] outline-none md:mt-24 lg:mt-32"
    >
      {/* Subtle bottom radial glow inspired by Figma effect-bg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-24 mx-auto h-56 max-w-3xl rounded-full bg-foreground/[0.06] blur-3xl dark:bg-foreground/[0.08]"
      />

      <div className="portfolio-container relative py-14 md:py-20 lg:py-24">
        <Reveal y={18}>
          {/* Top row aligned to the left & right boundaries of the bottom divider */}
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
          {/* CTA Column — anchored left */}
          <div className="flex max-w-md flex-col gap-3.5 lg:max-w-lg">
            <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-foreground md:text-3xl lg:text-[34px]">
              {copy.ctaTitle}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {copy.ctaDescription}
            </p>
          </div>

          <Separator className="w-8 md:hidden" />

          {/* Right-aligned Contact + Navigation Columns, optically aligned at top with H2 */}
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-16 md:pt-1.5 lg:gap-24">
            {/* Contact Column */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-medium uppercase leading-none tracking-[0.08em] text-muted-foreground sm:text-sm">
                {copy.contactLabel}
              </h3>
              <div className="-ml-1 flex items-center gap-2.5">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        href={CONTACT_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      />
                    }
                  >
                    <img
                      src={assetUrl("icons/linkedin.svg")}
                      alt=""
                      aria-hidden="true"
                      width={32}
                      height={32}
                      className="size-8"
                    />
                    <span className="sr-only">
                      LinkedIn ({a11y.opensInNewTab})
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>LinkedIn</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        href={CONTACT_LINKS.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      />
                    }
                  >
                    <img
                      src={assetUrl("icons/whatsapp.svg")}
                      alt=""
                      aria-hidden="true"
                      width={32}
                      height={32}
                      className="size-8"
                    />
                    <span className="sr-only">
                      WhatsApp ({a11y.opensInNewTab})
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>WhatsApp</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        href={CONTACT_LINKS.email}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      />
                    }
                  >
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-white shadow-xs ring-1 ring-border">
                      <img
                        src={assetUrl("icons/gmail.svg")}
                        alt=""
                        aria-hidden="true"
                        width={20}
                        height={16}
                        className="h-4 w-5 object-contain"
                      />
                    </span>
                    <span className="sr-only">
                      Gmail: {CONTACT_LINKS.emailDisplay} ({a11y.opensInNewTab})
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{CONTACT_LINKS.emailDisplay}</TooltipContent>
                </Tooltip>
              </div>
            </div>

            <Separator className="w-8 sm:hidden" />

            {/* Navigation Column */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-medium uppercase leading-none tracking-[0.08em] text-muted-foreground sm:text-sm">
                {copy.navigationLabel}
              </h3>
              <nav
                aria-label={copy.footerNavLabel}
                className="flex flex-col gap-1 text-sm font-semibold tracking-wide text-foreground/90"
              >
                <Link
                  to="/trabalhos"
                  className="inline-flex min-h-9 w-fit items-center rounded-sm transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {copy.navWorks}
                </Link>
                <Link
                  to="/sobre"
                  className="inline-flex min-h-9 w-fit items-center rounded-sm transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {copy.navAbout}
                </Link>
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 w-fit items-center gap-1 rounded-sm transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <span>{copy.navResume}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only"> ({a11y.opensInNewTab})</span>
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom reference divider */}
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p>
            © {CURRENT_YEAR} {copy.copyright}
          </p>
          <p>{CONTACT_LINKS.location[language]}</p>
        </div>
        </Reveal>
      </div>
    </footer>
  )
}
