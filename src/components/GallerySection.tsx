import { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  FLOATING_THEMED_OCTIS,
  LINEUP_MEDIA,
  PUMPKIN_GALLERY_SLIDES,
  UNDIE_OCTI_MEDIA,
  UPCOMING_CONCEPTS,
} from '../data/octiContent';
import { FloatingOctiLayer } from './FloatingOctiLayer';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  selectedConcept: string;
  onSelectConcept: (conceptName: string) => void;
  onJumpToSignup: () => void;
}

export function GallerySection({
  selectedConcept,
  onSelectConcept,
  onJumpToSignup,
}: GallerySectionProps) {
  const [pumpkinSlideIndex, setPumpkinSlideIndex] = useState(0);

  const isLineupSelected = selectedConcept === LINEUP_MEDIA.title;
  const isPumpkinSelected = selectedConcept === 'Pumpkin Patch Octis';
  const isUndieSelected = selectedConcept === UNDIE_OCTI_MEDIA.title;
  const currentPumpkin = PUMPKIN_GALLERY_SLIDES[pumpkinSlideIndex];

  const floatingItems = FLOATING_THEMED_OCTIS.filter(
    (item) => item.section === 'gallery'
  );

  function handlePrevPumpkin() {
    setPumpkinSlideIndex((prev) =>
      prev === 0 ? PUMPKIN_GALLERY_SLIDES.length - 1 : prev - 1
    );
  }

  function handleNextPumpkin() {
    setPumpkinSlideIndex((prev) => (prev + 1) % PUMPKIN_GALLERY_SLIDES.length);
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

          {/* 2-Column Photo Row: Pumpkin Trio / Glow Pager + Undie Octi Trio */}
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {/* Shared Pumpkin Trio + Glowing Pumpkin Card with Left/Right Buttons */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428]">
              <div className="relative aspect-square w-full overflow-hidden bg-[#070914]">
                <ResilientImage
                  src={currentPumpkin.src}
                  alt={currentPumpkin.alt}
                  title={currentPumpkin.label}
                  className="h-full w-full bg-[#070914]"
                />

                {/* Clean left/right pager controls */}
                <button
                  type="button"
                  onClick={handlePrevPumpkin}
                  aria-label="Previous pumpkin Octi photo"
                  className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/20 bg-[#070914]/75 text-[#F6F7FC] backdrop-blur-sm transition-colors duration-150 hover:border-[#84F28B] hover:bg-[#070914]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextPumpkin}
                  aria-label="Next pumpkin Octi photo"
                  className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F6F7FC]/20 bg-[#070914]/75 text-[#F6F7FC] backdrop-blur-sm transition-colors duration-150 hover:border-[#84F28B] hover:bg-[#070914]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#A4AEC8] tabular-nums">
                    <span>{currentPumpkin.label}</span>
                    <span aria-hidden="true" className="mx-2 text-[#F2D27A]">
                      ·
                    </span>
                    <span>
                      {pumpkinSlideIndex + 1} / {PUMPKIN_GALLERY_SLIDES.length}
                    </span>
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F6F7FC]">
                    Pumpkin Patch Octis
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                    {currentPumpkin.caption}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#F6F7FC]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectConcept('Pumpkin Patch Octis')}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isPumpkinSelected
                        ? 'bg-[#84F28B] text-[#070914]'
                        : 'bg-[#181E38] text-[#F6F7FC] hover:bg-[#232B4D]'
                    }`}
                  >
                    {isPumpkinSelected && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isPumpkinSelected ? 'Voted for Drop 01' : 'Vote for Pumpkins'}
                    </span>
                  </button>

                  {isPumpkinSelected && (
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

            {/* Undie Octi Trio — Happy Thursday Cruiser Ride Special Edition */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428]">
              <div className="relative aspect-square w-full overflow-hidden bg-[#ECE6E1]">
                <ResilientImage
                  src={UNDIE_OCTI_MEDIA.src}
                  alt={UNDIE_OCTI_MEDIA.alt}
                  title={UNDIE_OCTI_MEDIA.title}
                  className="h-full w-full bg-[#ECE6E1]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#A4AEC8]">
                    {UNDIE_OCTI_MEDIA.meta}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F6F7FC]">
                    {UNDIE_OCTI_MEDIA.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                    {UNDIE_OCTI_MEDIA.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#F6F7FC]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectConcept(UNDIE_OCTI_MEDIA.title)}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isUndieSelected
                        ? 'bg-[#84F28B] text-[#070914]'
                        : 'bg-[#181E38] text-[#F6F7FC] hover:bg-[#232B4D]'
                    }`}
                  >
                    {isUndieSelected && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isUndieSelected ? 'Voted for Drop 01' : 'Vote for Undie Octis'}
                    </span>
                  </button>

                  {isUndieSelected && (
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
                const isActive = selectedConcept === concept.label;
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

