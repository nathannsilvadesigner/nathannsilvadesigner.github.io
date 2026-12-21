import { useState } from "react"
import { Reveal } from "@/components/Reveal"
import { ProjectCard } from "@/components/sections/ProjectCard"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/LanguageContext"
import {
  PROJECTS,
  UI_COPY,
  type ProjectCategory,
} from "@/data/portfolio"

const CATEGORIES: Array<"ALL" | ProjectCategory> = [
  "ALL",
  "UX/UI Design",
  "Marketing",
  "Identidade visual",
]

export function WorksPage() {
  const { language } = useLanguage()
  const copy = UI_COPY[language].works
  const a11y = UI_COPY[language].a11y
  const [selectedCategory, setSelectedCategory] = useState<
    "ALL" | ProjectCategory
  >("ALL")

  const filteredProjects =
    selectedCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <div className="portfolio-container flex flex-col gap-10 pt-10 md:gap-12 md:pt-16 lg:pt-20">
      <Reveal y={18}>
        <header className="flex max-w-2xl flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-sm">
            {copy.eyebrow}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            {copy.subtitle}
          </p>
        </header>
      </Reveal>

      {/* Category Filter — WCAG 4.1.2 (toggle buttons with aria-pressed) + 2.5.8 target size */}
      <div className="flex flex-col gap-3">
        <div
          role="group"
          aria-label={a11y.filterGroupLabel}
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category
            const label =
              category === "ALL"
                ? copy.allCategories
                : copy.categoryLabels[category]
            const count =
              category === "ALL"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length

            return (
              <Button
                key={category}
                type="button"
                aria-pressed={isSelected}
                variant={isSelected ? "default" : "outline"}
                size="default"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 rounded-full px-4 ${
                  !isSelected ? "border-border-strong" : ""
                }`}
              >
                <span>{label}</span>
                <span
                  className={`ml-1 text-xs ${
                    isSelected
                      ? "text-primary-foreground/85"
                      : "text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </Button>
            )
          })}
        </div>

        {/* WCAG 4.1.3 Status Messages */}
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {a11y.resultsCount(filteredProjects.length)}
        </p>
      </div>

      {/* Placeholder notice while final images/cases are being selected */}
      <div className="rounded-lg border border-dashed border-border-strong bg-card/50 px-4 py-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
        {copy.placeholderBanner}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">
          {copy.emptyState}
        </p>
      )}
    </div>
  )
}
