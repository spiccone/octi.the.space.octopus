import { useRef, useState } from 'react';
import { Box, Camera, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PAST_OCTI_RENDERS } from '../data/octiContent';

interface PastOctisCarouselProps {
  selectedConcept: string;
  onSelectConcept: (conceptName: string) => void;
}

export function PastOctisCarousel({
  selectedConcept,
  onSelectConcept,
}: PastOctisCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [showingPhotoIds, setShowingPhotoIds] = useState<
    Record<string, boolean>
  >({});

  function scrollByDirection(direction: 'left' | 'right') {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(260, Math.floor(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  }

  function togglePhotoView(id: string) {
    setShowingPhotoIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <section
      aria-label="Past Octis"
      className="border-t border-[#F6F7FC]/8 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#A4AEC8]">Past Octis</p>
            <h2 className="mt-1.5 font-display text-xl font-bold text-[#F6F7FC] sm:text-2xl">
              Earlier cosmic forms from the archive.
            </h2>
            <p className="mt-1 text-xs text-[#A4AEC8]">
              Switch between 3D renders and real print photos wherever available.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              aria-label="Scroll past Octis left"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/12 bg-[#101428] text-[#F6F7FC] transition-colors duration-150 hover:border-[#F6F7FC]/30 hover:bg-[#181E38]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              aria-label="Scroll past Octis right"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/12 bg-[#101428] text-[#F6F7FC] transition-colors duration-150 hover:border-[#F6F7FC]/30 hover:bg-[#181E38]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {PAST_OCTI_RENDERS.map((octi) => {
            const isSelected = selectedConcept === octi.name;
            const hasPhoto = Boolean(octi.photoSrc);
            const isShowingPhoto = hasPhoto && Boolean(showingPhotoIds[octi.id]);

            return (
              <article
                key={octi.id}
                className="group flex w-[260px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#F6F7FC]/10 bg-[#101428]/75 p-5 transition-colors duration-200 hover:border-[#F6F7FC]/24 sm:w-[300px] lg:w-[calc(33.333%-14px)] lg:min-w-[280px]"
              >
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
                      src={octi.src}
                      alt={octi.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-[82%] select-none object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Real Print Photo layer (when available) */}
                  {octi.photoSrc && (
                    <div
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        isShowingPhoto
                          ? 'opacity-100'
                          : 'pointer-events-none opacity-0'
                      }`}
                    >
                      <img
                        src={octi.photoSrc}
                        alt={octi.photoAlt ?? `Real printed photo of ${octi.name}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full select-none object-cover"
                      />
                    </div>
                  )}

                  {/* Render <-> Real Photo toggle button */}
                  {hasPhoto && (
                    <button
                      type="button"
                      onClick={() => togglePhotoView(octi.id)}
                      aria-pressed={isShowingPhoto}
                      aria-label={
                        isShowingPhoto
                          ? `Show 3D render of ${octi.name}`
                          : `Show real photo of ${octi.name}`
                      }
                      className="absolute right-2.5 top-2.5 z-10 inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#F6F7FC]/20 bg-[#070914]/80 px-3 py-1.5 text-[11px] font-semibold text-[#F6F7FC] backdrop-blur-sm transition-colors duration-150 hover:border-[#84F28B] hover:text-[#84F28B]"
                    >
                      {isShowingPhoto ? (
                        <>
                          <Box className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>3D Render</span>
                        </>
                      ) : (
                        <>
                          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Real Photo</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-4 flex items-end justify-between gap-3 border-t border-[#F6F7FC]/8 pt-4">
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
      </div>
    </section>
  );
}

