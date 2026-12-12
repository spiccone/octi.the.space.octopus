import { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import {
  FLOATING_THEMED_OCTIS,
  GALLERY_PHOTO_CARDS,
  LINEUP_MEDIA,
} from '../data/octiContent';
import { FloatingOctiLayer } from './FloatingOctiLayer';
import { ResilientImage } from './ResilientImage';

function getGalleryGridColumns(): number {
  if (typeof window === 'undefined') return 3;
  if (window.matchMedia('(min-width: 1024px)').matches) return 3;
  if (window.matchMedia('(min-width: 768px)').matches) return 2;
  return 1;
}

export function GallerySection() {
  const [slideIndices, setSlideIndices] = useState<Record<string, number>>({});
  const [isShowingAll, setIsShowingAll] = useState(false);
  const [gridColumns, setGridColumns] = useState<number>(() =>
    getGalleryGridColumns()
  );

  useEffect(() => {
    const mdQuery = window.matchMedia('(min-width: 768px)');
    const lgQuery = window.matchMedia('(min-width: 1024px)');
    const syncColumns = () => setGridColumns(getGalleryGridColumns());

    syncColumns();
    mdQuery.addEventListener('change', syncColumns);
    lgQuery.addEventListener('change', syncColumns);
    return () => {
      mdQuery.removeEventListener('change', syncColumns);
      lgQuery.removeEventListener('change', syncColumns);
    };
  }, []);

  const floatingItems = FLOATING_THEMED_OCTIS.filter(
    (item) => item.section === 'gallery'
  );

  // Row 1 is the panoramic Spooky Crew banner; Row 2 is one row of grid cards (1/2/3 cols)
  const initialVisibleCards = gridColumns;
  const hasMoreCards = GALLERY_PHOTO_CARDS.length > initialVisibleCards;
  const visibleCards = isShowingAll
    ? GALLERY_PHOTO_CARDS
    : GALLERY_PHOTO_CARDS.slice(0, initialVisibleCards);

  function stepCardSlide(cardId: string, totalSlides: number, delta: number) {
    setSlideIndices((prev) => {
      const current = prev[cardId] ?? 0;
      const next = (current + delta + totalSlides) % totalSlides;
      return { ...prev, [cardId]: next };
    });
  }

  return (
    <section
      id="gallery"
      className="octi-section relative overflow-hidden border-t border-[#F6F7FC]/8"
    >
      <FloatingOctiLayer items={floatingItems} />
      <div className="octi-container relative z-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#F2D27A]">Gallery</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-tight text-[#F6F7FC]">
            Real prints out in the wild.
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#C8D0E4]">
            Photos of actual 3D-printed Octis off the bench—from spooky seasonal
            crews and glow-in-the-dark pumpkins to theme-night specials.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {/* Panoramic Full-Width Showcase of the 9-Octi Spooky Lineup */}
          <article className="overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428]">
            <ResilientImage
              src={LINEUP_MEDIA.src}
              alt={LINEUP_MEDIA.alt}
              title={LINEUP_MEDIA.title}
              fit="cover"
              className="aspect-[2400/825] w-full bg-[#E4E0D7]"
            />

            <div className="p-6 sm:p-8">
              <div className="max-w-2xl">
                <p className="text-xs text-[#A4AEC8]">{LINEUP_MEDIA.meta}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F6F7FC]">
                  {LINEUP_MEDIA.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                  {LINEUP_MEDIA.description}
                </p>
              </div>
            </div>
          </article>

          {/* Standard 3-up Gallery Grid showing the first 3 cards normally, expanding with Show more */}
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCards.map((card) => {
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
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428]"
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

                    {/* Smaller, translucent intra-card slide arrows */}
                    {slides && slides.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            stepCardSlide(card.id, slides.length, -1)
                          }
                          aria-label={`Previous ${card.title} photo`}
                          className="absolute left-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/15 bg-[#070914]/35 text-[#F6F7FC]/85 backdrop-blur-sm transition-colors duration-150 hover:border-[#F6F7FC]/35 hover:bg-[#070914]/65 hover:text-[#F6F7FC]"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            stepCardSlide(card.id, slides.length, 1)
                          }
                          aria-label={`Next ${card.title} photo`}
                          className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/15 bg-[#070914]/35 text-[#F6F7FC]/85 backdrop-blur-sm transition-colors duration-150 hover:border-[#F6F7FC]/35 hover:bg-[#070914]/65 hover:text-[#F6F7FC]"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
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
                </article>
              );
            })}
          </div>

          {hasMoreCards && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setIsShowingAll((prev) => !prev)}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#F6F7FC]/16 bg-[#101428]/80 px-6 py-2 text-xs font-semibold text-[#F6F7FC] transition-colors duration-150 hover:border-[#84F28B]/50 hover:bg-[#181E38]"
              >
                {isShowingAll ? (
                  <>
                    <span>Show less</span>
                    <ChevronUp className="h-4 w-4 text-[#84F28B]" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>
                      Show more (
                      {GALLERY_PHOTO_CARDS.length - initialVisibleCards})
                    </span>
                    <ChevronDown className="h-4 w-4 text-[#84F28B]" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
