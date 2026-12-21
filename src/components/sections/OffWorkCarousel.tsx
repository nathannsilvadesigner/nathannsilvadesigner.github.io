import { useLanguage } from "@/context/LanguageContext"
import { OFF_WORK_GALLERY, UI_COPY } from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"

export function OffWorkCarousel() {
  const { language } = useLanguage()
  const copy = UI_COPY[language].about

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={copy.carouselLabel}
      className="infinite-marquee-viewport relative left-1/2 w-screen -translate-x-1/2 overflow-x-auto overflow-y-hidden motion-safe:overflow-hidden"
    >
      {/* Soft edge fades matching page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-background to-transparent sm:block md:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-background to-transparent sm:block md:w-28"
      />

      <div className="infinite-marquee-track flex gap-4 py-1 sm:gap-5 md:gap-6">
        {/* Two identical sets for seamless 50% infinite loop — pauses on hover/focus */}
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1 ? "true" : undefined}
            className="flex shrink-0 gap-4 sm:gap-5 md:gap-6"
          >
            {OFF_WORK_GALLERY.map((photo) => (
              <figure
                key={`${dupIndex}-${photo.id}`}
                className="group relative h-56 w-[280px] shrink-0 overflow-hidden rounded-xl border border-border bg-card sm:h-64 sm:w-[340px] md:h-72 md:w-[400px]"
              >
                <img
                  src={assetUrl(photo.src)}
                  alt={dupIndex === 0 ? photo.alt[language] : ""}
                  className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-xs font-medium text-white sm:text-sm">
                  {photo.caption[language]}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
