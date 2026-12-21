import { useMemo, useRef, useState } from "react"
import {
  ImageZoomLightbox,
  type ZoomLightboxItem,
} from "@/components/sections/ImageZoomLightbox"
import { InstagramCarousel } from "@/components/sections/InstagramCarousel"
import type { Language } from "@/context/LanguageContext"
import {
  UI_COPY,
  type CaseCarouselDeck,
  type CaseSocialCampaignGroup,
} from "@/data/portfolio"
import { cn } from "@/lib/utils"

interface SocialCampaignGalleryProps {
  groups: CaseSocialCampaignGroup[]
  language: Language
}

export function SocialCampaignGallery({
  groups,
  language,
}: SocialCampaignGalleryProps) {
  const copy = UI_COPY[language].caseStudy
  const [activeGroupId, setActiveGroupId] = useState<string>("all")
  const [lightboxState, setLightboxState] = useState<{
    open: boolean
    items: ZoomLightboxItem[]
    activeIndex: number
  }>({
    open: false,
    items: [],
    activeIndex: 0,
  })
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  const totalDecks = useMemo(
    () => groups.reduce((acc, group) => acc + group.decks.length, 0),
    [groups]
  )

  const visibleDecks = useMemo<CaseCarouselDeck[]>(() => {
    if (activeGroupId === "all") {
      return groups.flatMap((group) => group.decks)
    }
    return groups.find((group) => group.id === activeGroupId)?.decks ?? []
  }, [activeGroupId, groups])

  const openDeckZoom = (
    deck: CaseCarouselDeck,
    slideIndex: number,
    triggerEl: HTMLButtonElement | null
  ) => {
    lastTriggerRef.current = triggerEl
    const items: ZoomLightboxItem[] = deck.slides
      .filter((slide): slide is typeof slide & { src: string } =>
        Boolean(slide.src)
      )
      .map((slide, idx, list) => ({
        id: slide.id,
        src: slide.src,
        title: slide.label[language],
        caption: deck.title[language],
        alt: slide.alt[language],
        badge: `${String(idx + 1).padStart(2, "0")} / ${String(
          list.length
        ).padStart(2, "0")}`,
      }))

    if (items.length === 0) return

    setLightboxState({
      open: true,
      items,
      activeIndex: Math.min(slideIndex, items.length - 1),
    })
  }

  const closeLightbox = () => {
    setLightboxState((prev) => ({ ...prev, open: false }))
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Accessible filter pills */}
      <div className="flex flex-col gap-2">
        <div
          role="group"
          aria-label={copy.socialMediaNavLabel}
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveGroupId("all")}
            aria-pressed={activeGroupId === "all"}
            className={cn(
              "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              activeGroupId === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            <span>{copy.allCampaigns}</span>
            <span
              className={cn(
                "text-xs tabular-nums",
                activeGroupId === "all"
                  ? "text-primary-foreground/80"
                  : "text-muted-foreground"
              )}
            >
              {totalDecks}
            </span>
          </button>

          {groups.map((group) => {
            const isSelected = activeGroupId === group.id
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroupId(group.id)}
                aria-pressed={isSelected}
                className={cn(
                  "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
                )}
              >
                <span>{group.label[language]}</span>
                <span
                  className={cn(
                    "text-xs tabular-nums",
                    isSelected
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  )}
                >
                  {group.decks.length}
                </span>
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          {language === "pt"
            ? `${visibleDecks.length} ${
                visibleDecks.length === 1 ? "campanha exibida" : "campanhas exibidas"
              }`
            : `Showing ${visibleDecks.length} ${
                visibleDecks.length === 1 ? "campaign" : "campaigns"
              }`}
        </p>
      </div>

      {/* Campaign carousel grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch">
        {visibleDecks.map((deck) => (
          <InstagramCarousel
            key={deck.id}
            deck={deck}
            language={language}
            onZoomSlide={(slideIndex, triggerEl) =>
              openDeckZoom(deck, slideIndex, triggerEl)
            }
          />
        ))}
      </div>

      <ImageZoomLightbox
        items={lightboxState.items}
        activeIndex={lightboxState.activeIndex}
        open={lightboxState.open}
        onIndexChange={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, activeIndex: nextIndex }))
        }
        onClose={closeLightbox}
        language={language}
      />
    </div>
  )
}
