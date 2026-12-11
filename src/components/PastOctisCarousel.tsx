import { useRef } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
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

  function scrollByDirection(direction: 'left' | 'right') {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(260, Math.floor(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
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
            return (
              <article
                key={octi.id}
                className="group flex w-[250px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#F6F7FC]/10 bg-[#101428]/75 p-5 transition-colors duration-200 hover:border-[#F6F7FC]/24 sm:w-[290px] lg:w-[calc(33.333%-14px)] lg:min-w-[270px]"
              >
                <div className="flex h-36 items-center justify-center sm:h-40">
                  <img
                    src={octi.src}
                    alt={octi.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-[78%] select-none object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                  />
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
