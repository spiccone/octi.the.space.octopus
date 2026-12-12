import { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
} from 'lucide-react';
import {
  FLOATING_THEMED_OCTIS,
  GALLERY_PHOTO_CARDS,
  LINEUP_MEDIA,
  UPCOMING_CONCEPTS,
} from '../data/octiContent';
import { FloatingOctiLayer } from './FloatingOctiLayer';
import { ResilientImage } from './ResilientImage';
import { toConceptSlug } from '../services/voteService';

interface GallerySectionProps {
  activeConceptId: string;
  onSelectConcept: (conceptName: string) => void;
  onJumpToSignup: () => void;
}

export function GallerySection({
  activeConceptId,
  onSelectConcept,
  onJumpToSignup,
}: GallerySectionProps) {
  const galleryScrollerRef = useRef<HTMLDivElement | null>(null);
  const [slideIndices, setSlideIndices] = useState<Record<string, number>>({});
  const [isExpandedGrid, setIsExpandedGrid] = useState(false);

  const isLineupSelected =
    activeConceptId === toConceptSlug(LINEUP_MEDIA.title);

  const floatingItems = FLOATING_THEMED_OCTIS.filter(
    (item) => item.section === 'gallery'
  );

  function stepCardSlide(cardId: string, totalSlides: number, delta: number) {
    setSlideIndices((prev) => {
      const current = prev[cardId] ?? 0;
      const next = (current + delta + totalSlides) % totalSlides;
      return { ...prev, [cardId]: next };
    });
  }

  function scrollGallery(direction: 'left' | 'right') {
    const el = galleryScrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, Math.floor(el.clientWidth * 0.52));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  }

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-t border-[#F6F7FC]/8 py-20 lg:py-28"
    >
      <FloatingOctiLayer items={floatingItems} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#84F28B]">Gallery</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-tight text-[#F6F7FC]">
            Real prints out in the wild.
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#C8D0E4]">
            Photos of actual 3D-printed Octis off the bench—from spooky seasonal
            crews and glow-in-the-dark pumpkins to theme-night specials.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {/* Panoramic Full-Width Showcase of the 9-Octi Spooky Lineup */}
          <article className="overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428]">
            <div className="bg-[#E5E3DE] px-4 py-6 sm:px-8 sm:py-8">
              <ResilientImage
                src={LINEUP_MEDIA.src}
                alt={LINEUP_MEDIA.alt}
                title={LINEUP_MEDIA.title}
                fit="contain"
                className="mx-auto aspect-[26/10] w-full max-w-[1040px] bg-[#E5E3DE]"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-end sm:p-8">
              <div className="max-w-2xl">
                <p className="text-xs text-[#A4AEC8]">{LINEUP_MEDIA.meta}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F6F7FC]">
                  {LINEUP_MEDIA.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                  {LINEUP_MEDIA.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectConcept(LINEUP_MEDIA.title)}
                  className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isLineupSelected
                      ? 'bg-[#84F28B] text-[#070914]'
                      : 'bg-[#181E38] text-[#F6F7FC] hover:bg-[#232B4D]'
                  }`}
                >
                  {isLineupSelected && (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {isLineupSelected ? 'Voted for Drop 01' : 'Vote for This Crew'}
                  </span>
                </button>

                {isLineupSelected && (
                  <button
                    type="button"
                    onClick={onJumpToSignup}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-xs font-semibold text-[#84F28B] whitespace-nowrap shrink-0 hover:underline underline-offset-4"
                  >
                    <span>Save on Drop List</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>

          {/* Scalable Lower Gallery Controls: Carousel Arrows + View All Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#A4AEC8] tabular-nums">
              More photo sets · {GALLERY_PHOTO_CARDS.length} featured
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsExpandedGrid((prev) => !prev)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#F6F7FC]/14 bg-[#101428] px-4 py-2 text-xs font-semibold text-[#F6F7FC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F6F7FC]/30 hover:bg-[#181E38]"
              >
                {isExpandedGrid ? (
                  <>
                    <SlidersHorizontal
                      className="h-3.5 w-3.5 text-[#84F28B]"
                      aria-hidden="true"
                    />
                    <span>Carousel view</span>
                  </>
                ) : (
                  <>
                    <LayoutGrid
                      className="h-3.5 w-3.5 text-[#84F28B]"
                      aria-hidden="true"
                    />
                    <span>View all ({GALLERY_PHOTO_CARDS.length})</span>
                  </>
                )}
              </button>

              {!isExpandedGrid && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollGallery('left')}
                    aria-label="Scroll gallery photos left"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/14 bg-[#101428] text-[#F6F7FC] transition-colors duration-150 hover:border-[#F6F7FC]/30 hover:bg-[#181E38]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollGallery('right')}
                    aria-label="Scroll gallery photos right"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/14 bg-[#101428] text-[#F6F7FC] transition-colors duration-150 hover:border-[#F6F7FC]/30 hover:bg-[#181E38]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Lower Photo Cards: 2-Up Horizontal Carousel (default) or Full Grid ("View all") */}
          <div
            ref={galleryScrollerRef}
            className={
              isExpandedGrid
                ? 'grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3'
                : 'flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2'
            }
          >
            {GALLERY_PHOTO_CARDS.map((card) => {
              const isCardSelected =
                activeConceptId === toConceptSlug(card.conceptName);
              const slides = card.slides;
              const currentSlideIdx = slideIndices[card.id] ?? 0;
              const activeSlide = slides ? slides[currentSlideIdx] : null;
              const displaySrc = activeSlide ? activeSlide.src : card.src;
              const displayAlt = activeSlide ? activeSlide.alt : card.alt;
              const displayCaption = activeSlide
                ? activeSlide.caption
                : card.description;

              return (
                <article
                  key={card.id}
                  className={`flex flex-col overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428] ${
                    isExpandedGrid
                      ? ''
                      : 'w-[86%] shrink-0 snap-start sm:w-[72%] md:w-[calc(50%-12px)]'
                  }`}
                >
                  <div
                    className={`relative aspect-square w-full overflow-hidden ${card.surfaceClass}`}
                  >
                    <ResilientImage
                      src={displaySrc}
                      alt={displayAlt}
                      title={activeSlide ? activeSlide.label : card.title}
                      className={`h-full w-full ${card.surfaceClass}`}
                    />

                    {/* Optional intra-card slide pager (e.g. Pumpkin Lights On <-> Lights Out) */}
                    {slides && slides.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            stepCardSlide(card.id, slides.length, -1)
                          }
                          aria-label={`Previous ${card.title} photo`}
                          className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/20 bg-[#070914]/75 text-[#F6F7FC] backdrop-blur-sm transition-colors duration-150 hover:border-[#84F28B] hover:bg-[#070914]"
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            stepCardSlide(card.id, slides.length, 1)
                          }
                          aria-label={`Next ${card.title} photo`}
                          className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/20 bg-[#070914]/75 text-[#F6F7FC] backdrop-blur-sm transition-colors duration-150 hover:border-[#84F28B] hover:bg-[#070914]"
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs text-[#A4AEC8] tabular-nums">
                        {activeSlide && slides ? (
                          <>
                            <span>{activeSlide.label}</span>
                            <span aria-hidden="true" className="mx-2 text-[#F2D27A]">
                              ·
                            </span>
                            <span>
                              {currentSlideIdx + 1} / {slides.length}
                            </span>
                          </>
                        ) : (
                          card.meta
                        )}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#F6F7FC]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                        {displayCaption}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#F6F7FC]/8 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectConcept(card.conceptName)}
                        className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                          isCardSelected
                            ? 'bg-[#84F28B] text-[#070914]'
                            : 'bg-[#181E38] text-[#F6F7FC] hover:bg-[#232B4D]'
                        }`}
                      >
                        {isCardSelected && (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isCardSelected ? 'Voted for Drop 01' : card.voteLabel}
                        </span>
                      </button>

                      {isCardSelected && (
                        <button
                          type="button"
                          onClick={onJumpToSignup}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-xs font-semibold text-[#84F28B] whitespace-nowrap shrink-0 hover:underline underline-offset-4"
                        >
                          <span>Save vote</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Drop 01 Next-Form Picker */}
          <div className="rounded-3xl border border-[#F6F7FC]/10 bg-[#101428] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#F2D27A]">
                  Help Steer Drop 01
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F6F7FC]">
                  What should Octi become next?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                  Tap a crew below to pre-fill your Drop List vote—or write in
                  your own silly Octi idea when you sign up above.
                </p>
              </div>

              <button
                type="button"
                onClick={onJumpToSignup}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#84F28B] whitespace-nowrap shrink-0 hover:underline underline-offset-4"
              >
                <span>Go to Drop List</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {UPCOMING_CONCEPTS.map((concept) => {
                const isActive =
                  activeConceptId === toConceptSlug(concept.label);
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => onSelectConcept(concept.label)}
                    className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-colors duration-150 ${
                      isActive
                        ? 'border-[#84F28B] bg-[#181E38]'
                        : 'border-[#F6F7FC]/10 bg-[#070914]/65 hover:border-[#F6F7FC]/24 hover:bg-[#151A31]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#F6F7FC]">
                        {concept.label}
                      </span>
                      {isActive && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#84F28B]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="mt-1.5 text-xs leading-relaxed text-[#A4AEC8]">
                      {concept.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

