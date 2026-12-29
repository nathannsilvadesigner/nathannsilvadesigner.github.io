import { useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChartBar,
  FigmaLogo,
  GithubLogo,
  Minus,
  OpenAiLogo,
  Plus,
} from "@phosphor-icons/react"
import claudeIconUrl from "@lobehub/icons-static-svg/icons/claude.svg"
import geminiIconUrl from "@lobehub/icons-static-svg/icons/gemini.svg"
import lovableIconUrl from "@lobehub/icons-static-svg/icons/lovable.svg"
import { Reveal } from "@/components/Reveal"
import { ProjectCard } from "@/components/sections/ProjectCard"
import { AnnotationText } from "@/components/ui/annotation-text"
import { SpinningText } from "@/components/ui/spinning-text"
import { useLanguage } from "@/context/LanguageContext"
import { useSmoothScroll } from "@/context/SmoothScrollContext"
import {
  EXPERIENCES,
  PROJECTS,
  RESUME_PDF_PATH,
  SKILLS,
  UI_COPY,
  type ToolSkillItem,
} from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { cn } from "@/lib/utils"

function BrandMaskIcon({ src }: { src: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-4 shrink-0 bg-foreground/85"
      style={{
        maskImage: `url("${src}")`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskImage: `url("${src}")`,
        WebkitMaskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
      }}
    />
  )
}

function ToolIcon({ icon }: { icon: ToolSkillItem["icon"] }) {
  const cls = "size-4 shrink-0 text-foreground/85"
  switch (icon) {
    case "figma":
    case "figjam":
      return <FigmaLogo className={cls} aria-hidden="true" />
    case "analytics":
      return <ChartBar className={cls} aria-hidden="true" />
    case "github":
      return <GithubLogo className={cls} aria-hidden="true" />
    case "marketing":
      return <BrandMaskIcon src={assetUrl("icons/rd-station.png")} />
    case "illustrator":
      return <BrandMaskIcon src={assetUrl("icons/adobe-illustrator.png")} />
    case "photoshop":
      return <BrandMaskIcon src={assetUrl("icons/adobe-photoshop.png")} />
    case "indesign":
      return <BrandMaskIcon src={assetUrl("icons/adobe-indesign.png")} />
    case "claude":
      return <BrandMaskIcon src={claudeIconUrl} />
    case "chatgpt":
      return <OpenAiLogo className={cls} aria-hidden="true" />
    case "gemini":
      return <BrandMaskIcon src={geminiIconUrl} />
    case "figma-make":
      return <FigmaLogo className={cls} aria-hidden="true" />
    case "lovable":
      return <BrandMaskIcon src={lovableIconUrl} />
  }
}

export function HomePage() {
  const { language } = useLanguage()
  const { scrollTo } = useSmoothScroll()
  const copy = UI_COPY[language]
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4)

  const [openExpIds, setOpenExpIds] = useState<string[]>([])

  const toggleExperience = (id: string) => {
    setOpenExpIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="portfolio-container flex flex-col gap-14 md:gap-20 lg:gap-28">
      {/* Hero Section — full first fold centered over the DotPattern background */}
      <section
        id="inicio"
        aria-labelledby="hero-heading"
        className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-5xl scroll-mt-24 flex-col items-center justify-between pt-8 pb-6 text-center md:pt-10 md:pb-8 lg:min-h-[calc(100svh-4.5rem)] lg:pt-12 lg:pb-10"
      >
        <Reveal
          y={18}
          className="flex flex-1 flex-col items-center justify-center gap-5 md:gap-6"
        >
          <div className="flex flex-col items-center gap-3 md:gap-4">
            <p className="flex flex-wrap items-baseline justify-center gap-x-3.5 gap-y-2 text-[16px] font-normal uppercase tracking-[0.04em] text-muted-foreground sm:text-[18px] md:text-[20px]">
              <span>{copy.hero.greetingPrefix}</span>
              <AnnotationText
                key={language}
                variant="circle"
                duration={850}
                className="font-semibold text-foreground"
              >
                {copy.hero.greetingName}
              </AnnotationText>
            </p>
            <h1
              id="hero-heading"
              className="max-w-5xl text-[38px] font-semibold leading-[1.12] tracking-tight text-foreground sm:text-[50px] md:text-[60px] lg:text-[64px] lg:leading-[1.06]"
            >
              {copy.hero.headline}
            </h1>
          </div>

          <p className="max-w-[800px] text-balance text-base leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed">
            {copy.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm text-foreground/90 md:text-base">
            {copy.hero.roles.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-muted-foreground"
                  />
                )}
                <span>{role}</span>
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 shrink-0 md:mt-10">
          <a
            href="#projetos"
            aria-label={copy.hero.cta}
            onClick={(e) => {
              e.preventDefault()
              scrollTo("#projetos", { offset: -88 })
            }}
            className="group relative inline-flex size-[128px] items-center justify-center rounded-full text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:size-[136px]"
          >
            <span className="sr-only">{copy.hero.cta}</span>
            <SpinningText
              duration={14}
              radius={52}
              className="text-[12px] font-medium uppercase tracking-wider md:text-[12.5px]"
            >
              {copy.hero.ctaRing}
            </SpinningText>
            <span
              aria-hidden="true"
              className="absolute inline-flex size-12 items-center justify-center rounded-full bg-transparent text-foreground transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none md:size-[52px]"
            >
              <ArrowDown
                className="scroll-arrow-bob size-5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </section>

      {/* Featured Projects Section — faithful to Figma 15:466 */}
      <section
        id="projetos"
        aria-labelledby="projects-heading"
        className="flex scroll-mt-24 flex-col gap-8 md:gap-10"
      >
        <Reveal>
          <h2
            id="projects-heading"
            className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-sm"
          >
            {copy.home.projectsLabel}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-8">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Link
            to="/trabalhos"
            className="group inline-flex min-h-10 w-fit items-center gap-2 rounded-sm py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:text-[15px]"
          >
            <span>{copy.home.viewAllProjects}</span>
            <ArrowRight
              className="size-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </section>

      {/* Experiences Section (Accordion + / -) — all closed by default, 1-paragraph hook */}
      <section
        id="experiencia"
        aria-labelledby="experiences-heading"
        className="flex scroll-mt-24 flex-col gap-8 md:gap-10"
      >
        <Reveal>
          <h2
            id="experiences-heading"
            className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-sm"
          >
            {copy.home.experiencesLabel}
          </h2>
        </Reveal>

        <Reveal delay={60}>
          <div className="flex flex-col divide-y divide-border border-y border-border">
          {EXPERIENCES.map((exp) => {
            const isOpen = openExpIds.includes(exp.id)
            const panelId = `exp-panel-${exp.id}`
            return (
              <div key={exp.id} className="py-5 md:py-6">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleExperience(exp.id)}
                    className="group flex min-h-12 w-full cursor-pointer items-start justify-between gap-4 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="text-lg font-semibold leading-snug text-foreground md:text-xl">
                        {exp.role[language]}{" "}
                        <span className="font-normal text-muted-foreground">
                          · {exp.company}
                        </span>
                      </span>
                      <span className="text-sm font-normal text-muted-foreground">
                        {exp.period[language]}
                      </span>
                    </span>
                    <span
                      className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-200 group-hover:bg-muted group-hover:text-foreground motion-reduce:transition-none"
                      aria-hidden="true"
                    >
                      <span className="relative flex size-5 items-center justify-center">
                        <Plus
                          className={cn(
                            "absolute size-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                            isOpen
                              ? "rotate-90 scale-75 opacity-0"
                              : "rotate-0 scale-100 opacity-100"
                          )}
                          aria-hidden="true"
                        />
                        <Minus
                          className={cn(
                            "absolute size-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                            isOpen
                              ? "rotate-0 scale-100 opacity-100"
                              : "-rotate-90 scale-75 opacity-0"
                          )}
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isOpen
                      ? "visible grid-rows-[1fr] opacity-100"
                      : "invisible grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p
                      className={cn(
                        "pt-3.5 pr-2 text-sm leading-relaxed text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:pt-4 md:pr-12 md:text-[15px]",
                        isOpen ? "translate-y-0" : "-translate-y-1"
                      )}
                    >
                      {exp.summary[language]}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <a
            href={assetUrl(RESUME_PDF_PATH)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-10 w-fit items-center gap-2 rounded-sm py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:text-[15px]"
          >
            <span>{copy.home.fullResume}</span>
            <ArrowUpRight
              className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span className="sr-only"> ({copy.a11y.opensInNewTab})</span>
          </a>
        </Reveal>
      </section>

      {/* Skills & Tools Section — clean open pill rows inspired by reference */}
      <section
        id="competencias"
        aria-labelledby="skills-heading"
        className="flex scroll-mt-24 flex-col gap-8 md:gap-10"
      >
        <Reveal>
          <h2
            id="skills-heading"
            className="text-sm font-semibold uppercase tracking-[0.08em] text-foreground sm:text-base"
          >
            {copy.home.skillsLabel}
          </h2>
        </Reveal>

        <div className="flex flex-col gap-8 md:gap-9">
          {/* DESIGN */}
          <Reveal delay={40}>
            <div className="flex flex-col gap-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {copy.home.skillsCategories.design}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {SKILLS.design[language].map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center rounded-full border border-border bg-card/40 px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-border-strong hover:bg-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* FERRAMENTAS */}
          <Reveal delay={80}>
            <div className="flex flex-col gap-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {copy.home.skillsCategories.tools}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {SKILLS.tools.map((tool) => (
                  <li
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-border-strong hover:bg-muted"
                  >
                    <ToolIcon icon={tool.icon} />
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* IA */}
          <Reveal delay={120}>
            <div className="flex flex-col gap-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {copy.home.skillsCategories.ai}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {SKILLS.ai.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-border-strong hover:bg-muted"
                  >
                    <ToolIcon icon={item.icon} />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* INTERPESSOAIS */}
          <Reveal delay={160}>
            <div className="flex flex-col gap-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {copy.home.skillsCategories.interpersonal}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {SKILLS.interpersonal[language].map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center rounded-full border border-border bg-card/40 px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-border-strong hover:bg-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
