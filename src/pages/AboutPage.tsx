import {
  BookOpen,
  Compass,
  Ear,
  Headphones,
  Island,
  PingPong,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react"
import { Reveal } from "@/components/Reveal"
import { OffWorkCarousel } from "@/components/sections/OffWorkCarousel"
import { useLanguage } from "@/context/LanguageContext"
import {
  ABOUT_AVATAR_PATH,
  HOBBIES,
  UI_COPY,
  VALUES,
  type HobbyItem,
  type ValueItem,
} from "@/data/portfolio"
import { assetUrl } from "@/lib/assets"

function ValueIcon({ icon }: { icon: ValueItem["icon"] }) {
  switch (icon) {
    case "ear":
      return <Ear className="size-6 text-foreground" aria-hidden="true" />
    case "sparkle":
      return <Sparkle className="size-6 text-foreground" aria-hidden="true" />
    case "users":
      return (
        <UsersThree className="size-6 text-foreground" aria-hidden="true" />
      )
    case "compass":
      return <Compass className="size-6 text-foreground" aria-hidden="true" />
  }
}

function HobbyIcon({ icon }: { icon: HobbyItem["icon"] }) {
  switch (icon) {
    case "book":
      return (
        <BookOpen
          className="size-5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      )
    case "headphones":
      return (
        <Headphones
          className="size-5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      )
    case "pingpong":
      return (
        <PingPong
          className="size-5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      )
    case "beach":
      return (
        <Island
          className="size-5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      )
  }
}

export function AboutPage() {
  const { language } = useLanguage()
  const copy = UI_COPY[language].about

  return (
    <div className="portfolio-container flex flex-col gap-14 pt-10 md:gap-20 md:pt-16 lg:gap-28 lg:pt-24">
      {/* Photo (Left — Polaroid frame) + Intro (Right) */}
      <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-12">
        <Reveal className="mx-auto w-full max-w-[320px] md:col-span-5 md:ml-0 md:mr-auto lg:col-span-4 lg:max-w-[340px]">
          <figure className="polaroid-portrait flex w-full flex-col rounded-[3px] p-3.5 pb-5 sm:p-4 sm:pb-6">
            <div className="aspect-[4/4.5] w-full overflow-hidden rounded-[2px] bg-muted">
              <img
                src={assetUrl(ABOUT_AVATAR_PATH)}
                alt="Nathannael Silva"
                width={340}
                height={382}
                decoding="async"
                className="size-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3.5 block text-center font-polaroid text-[14px] leading-snug font-medium text-polaroid-ink">
            </figcaption>
          </figure>
        </Reveal>

        <Reveal
          delay={100}
          className="flex flex-col gap-5 md:col-span-7 md:gap-6 lg:col-span-8"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-sm">
            {copy.eyebrow}
          </p>
          <h1 className="text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-4xl">
            {copy.title}
          </h1>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground md:text-[17px] md:leading-relaxed">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* My Values — faithful to Figma 22:674 */}
      <section
        aria-labelledby="values-heading"
        className="flex flex-col gap-8 md:gap-10"
      >
        <Reveal>
          <h2
            id="values-heading"
            className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-sm"
          >
            {copy.valuesLabel}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {VALUES.map((value, index) => (
            <Reveal key={value.id} delay={(index % 2) * 80}>
              <div className="flex h-full flex-col gap-4 rounded-lg border border-border bg-card/40 p-6 transition-colors duration-200 hover:border-border-strong lg:p-7">
                <ValueIcon icon={value.icon} />
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-foreground md:text-xl">
                    {value.title[language]}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                    {value.description[language]}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Outside of Work — Stylized Infinite Scrolling Image Slider + Balanced Hobbies Grid */}
      <section
        aria-labelledby="off-work-heading"
        className="flex flex-col gap-8 md:gap-10"
      >
        <Reveal>
          <h2
            id="off-work-heading"
            className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-sm"
          >
            {copy.offWorkLabel}
          </h2>
        </Reveal>

        <OffWorkCarousel />

        {/* Evenly spaced, balanced hobby cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
          {HOBBIES.map((hobby, index) => (
            <Reveal key={hobby.id} delay={index * 60} className="h-full">
              <div className="flex h-full items-center gap-3.5 rounded-lg border border-border bg-card/40 px-5 py-4">
                <HobbyIcon icon={hobby.icon} />
                <span className="text-sm font-medium text-foreground/90 sm:text-[15px]">
                  {hobby.label[language]}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
