import { Link, useLocation, useNavigate } from "react-router-dom"
import { ArrowUpRight, Image as ImageIcon } from "@phosphor-icons/react"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/context/LanguageContext"
import type { ProjectItem } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"
import { runRouteTransition } from "@/lib/viewTransition"

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { language } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()
  const targetUrl = `/trabalhos/${project.slug}`
  const fromOrigin: "home" | "works" = location.pathname.startsWith(
    "/trabalhos"
  )
    ? "works"
    : "home"

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    runRouteTransition(
      () => navigate(targetUrl, { state: { from: fromOrigin } }),
      "in"
    )
  }

  return (
    <article className="group flex flex-col">
      <Link
        to={targetUrl}
        state={{ from: fromOrigin }}
        onClick={handleClick}
        data-cursor="project"
        className="flex flex-col gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:gap-5"
      >
        {/* Thumbnail matching Figma aspect-[326/180] and rounded-[8px] */}
        <div className="relative aspect-[326/180] w-full overflow-hidden rounded-lg border border-border bg-card">
          {project.thumbnail ? (
            <img
              src={assetUrl(project.thumbnail)}
              alt={project.title[language]}
              className="size-full object-cover transition-[transform,filter] duration-300 group-hover:scale-[1.03] group-hover:contrast-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-card via-muted to-secondary p-6 text-center transition-[transform,filter] duration-300 group-hover:scale-[1.02] group-hover:contrast-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <ImageIcon
                className="size-7 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-muted-foreground md:text-sm">
                {project.placeholderLabel[language]}
              </span>
            </div>
          )}

          {/* Theme-aware subtle hover veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-surface-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
          />
        </div>

        {/* Title + Summary + Badges with adaptive Desktop typography */}
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-semibold leading-snug text-foreground transition-colors duration-200 group-hover:text-foreground/85 lg:text-[22px]">
                {project.title[language]}
              </h3>
              <ArrowUpRight
                className="mt-1 size-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:transition-none md:size-5"
                aria-hidden="true"
              />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              {project.summary[language]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.tags[language].map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="rounded-sm bg-tag px-2.5 py-1 text-xs font-normal text-tag-foreground hover:bg-tag md:text-[13px]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </article>
  )
}
