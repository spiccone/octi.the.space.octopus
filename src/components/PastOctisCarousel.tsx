import { useRef, useState } from 'react';
import { Box, Camera, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PAST_OCTI_RENDERS } from '../data/octiContent';
import { toConceptSlug } from '../services/voteService';

interface PastOctisCarouselProps {
  activeConceptId: string;
  onSelectConcept: (conceptName: string) => void;
}

export function PastOctisCarousel({
  activeConceptId,
  onSelectConcept,
}: PastOctisCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [showingPhotoIds, setShowingPhotoIds] = useState<
    Record<string, boolean>
  >({});
  const [selectedColorwayIndices, setSelectedColorwayIndices] = useState<
    Record<string, number>
  >({});

  function scrollByDirection(direction: 'left' | 'right') {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard
      ? firstCard.clientWidth + 20
      : Math.max(260, Math.floor(el.clientWidth * 0.7));

    if (direction === 'left') {
      if (el.scrollLeft <= 8) {
        el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        el.scrollTo({
          left: Math.max(0, el.scrollLeft - step),
          behavior: 'smooth',
        });
      }
      return;
    }

    if (el.scrollLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollTo({
        left: Math.min(maxScroll, el.scrollLeft + step),
        behavior: 'smooth',
      });
    }
  }

  function togglePhotoView(id: string) {
    setShowingPhotoIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  function selectColorway(octiId: string, index: number, hasPhoto: boolean) {
    setSelectedColorwayIndices((prev) => ({
      ...prev,
      [octiId]: index,
    }));
    if (!hasPhoto) {
      setShowingPhotoIds((prev) => ({
        ...prev,
        [octiId]: false,
      }));
    }
  }

  return (
    <section
      aria-label="Past Octis"
      className="octi-section relative border-t border-[#F6F7FC]/8"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-[#F2D27A]">Past Octis</p>
          <h2 className="mt-1.5 font-display text-xl font-bold text-[#F6F7FC] sm:text-2xl">
            Earlier cosmic forms from the archive.
          </h2>
          <p className="mt-1 text-xs text-[#A4AEC8]">
            Tap color swatches or the camera icon to preview print colorways and
            real photos.
          </p>
        </div>

        <div
          ref={scrollerRef}
          className="scrollbar-none mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {PAST_OCTI_RENDERS.map((octi) => {
            const isSelected = activeConceptId === toConceptSlug(octi.name);
            const colorways = octi.colorways;
            const activeColorIdx = selectedColorwayIndices[octi.id] ?? 0;
            const activeColorway = colorways
              ? colorways[activeColorIdx] ?? colorways[0]
              : null;

            const renderSrc = activeColorway ? activeColorway.src : octi.src;
            const renderAlt = activeColorway ? activeColorway.alt : octi.alt;
            const photoSrc = activeColorway
              ? activeColorway.photoSrc
              : octi.photoSrc;
            const photoAlt = activeColorway
              ? activeColorway.photoAlt
              : octi.photoAlt;

            const hasPhoto = Boolean(photoSrc);
            const isShowingPhoto = hasPhoto && Boolean(showingPhotoIds[octi.id]);

            return (
              <article
                key={octi.id}
                className="group flex w-[260px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#F6F7FC]/10 bg-[#101428]/75 p-5 transition-colors duration-200 hover:border-[#F6F7FC]/24 sm:w-[300px] lg:w-[calc(33.333%-14px)] lg:min-w-[280px]"
              >
                <div>
                  {/* Unobstructed visual stage (zero overlaid pills) */}
                  <div className="relative h-48 w-full overflow-hidden rounded-xl bg-[#070914]/55 sm:h-52">
                    {/* 3D Render layer */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-300 ${
                        isShowingPhoto
                          ? 'pointer-events-none opacity-0'
                          : 'opacity-100'
                      }`}
                    >
                      <img
                        src={renderSrc}
                        alt={renderAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-[82%] select-none object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* Real Print Photo layer (when active colorway has a photo) */}
                    {photoSrc && (
                      <div
                        className={`absolute inset-0 transition-opacity duration-300 ${
                          isShowingPhoto
                            ? 'opacity-100'
                            : 'pointer-events-none opacity-0'
                        }`}
                      >
                        <img
                          src={photoSrc}
                          alt={
                            photoAlt ?? `Real printed photo of ${octi.name}`
                          }
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full select-none object-cover"
                        />
                      </div>
                    )}
                  </div>

                  {/* Clean bottom control bar: Colorway circles (left) + Icon-only photo toggle (right) */}
                  <div className="mt-3 flex min-h-[32px] items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {colorways && colorways.length > 1 ? (
                        <div
                          className="flex items-center gap-2"
                          role="group"
                          aria-label={`${octi.name} colorways`}
                        >
                          {colorways.map((cw, idx) => {
                            const isActiveCw = idx === activeColorIdx;
                            return (
                              <button
                                key={cw.id}
                                type="button"
                                onClick={() =>
                                  selectColorway(
                                    octi.id,
                                    idx,
                                    Boolean(cw.photoSrc)
                                  )
                                }
                                title={`${cw.name} colorway`}
                                aria-label={`Show ${cw.name} ${octi.name}`}
                                aria-pressed={isActiveCw}
                                className={`inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 ${
                                  isActiveCw
                                    ? 'ring-2 ring-[#F6F7FC] ring-offset-2 ring-offset-[#101428]'
                                    : 'opacity-75 hover:opacity-100'
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`h-4 w-4 rounded-full ${cw.swatchClass}`}
                                />
                              </button>
                            );
                          })}
                          {activeColorway && (
                            <span className="ml-0.5 text-[11px] text-[#A4AEC8]">
                              {activeColorway.name}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#A4AEC8]/70">
                          3D Render
                        </span>
                      )}
                    </div>

                    {hasPhoto && (
                      <button
                        type="button"
                        onClick={() => togglePhotoView(octi.id)}
                        title={
                          isShowingPhoto
                            ? 'Switch to 3D render'
                            : 'View real print photo'
                        }
                        aria-pressed={isShowingPhoto}
                        aria-label={
                          isShowingPhoto
                            ? `Show 3D render of ${octi.name}`
                            : `Show real photo of ${octi.name}`
                        }
                        className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors duration-150 ${
                          isShowingPhoto
                            ? 'border-[#84F28B]/60 bg-[#84F28B]/15 text-[#84F28B]'
                            : 'border-[#F6F7FC]/16 bg-[#181E38] text-[#F6F7FC] hover:border-[#84F28B] hover:text-[#84F28B]'
                        }`}
                      >
                        {isShowingPhoto ? (
                          <Box className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-end justify-between gap-3 border-t border-[#F6F7FC]/8 pt-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[#F6F7FC]">
                      {octi.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#A4AEC8]">
                      {octi.editionNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectConcept(octi.name)}
                    aria-label={`Vote to bring back ${octi.name}`}
                    className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#84F28B] text-[#070914]'
                        : 'bg-[#181E38] text-[#F6F7FC] hover:bg-[#232B4D]'
                    }`}
                  >
                    {isSelected && (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{isSelected ? 'Voted' : 'Vote'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => scrollByDirection('left')}
            aria-label="Previous past Octis"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/15 bg-[#101428]/55 text-[#F6F7FC]/85 backdrop-blur-sm transition-colors duration-150 hover:border-[#F6F7FC]/35 hover:bg-[#181E38]/85 hover:text-[#F6F7FC]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection('right')}
            aria-label="Next past Octis"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/15 bg-[#101428]/55 text-[#F6F7FC]/85 backdrop-blur-sm transition-colors duration-150 hover:border-[#F6F7FC]/35 hover:bg-[#181E38]/85 hover:text-[#F6F7FC]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

