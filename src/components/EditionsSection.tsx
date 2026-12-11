import { Check, ArrowRight } from 'lucide-react';
import {
  FLOATING_THEMED_OCTIS,
  GLOW_PUMPKIN_MEDIA,
  LINEUP_MEDIA,
  PUMPKIN_TRIO_MEDIA,
  UPCOMING_CONCEPTS,
} from '../data/octiContent';
import { FloatingOctiLayer } from './FloatingOctiLayer';
import { ResilientImage } from './ResilientImage';

interface EditionsSectionProps {
  selectedConcept: string;
  onSelectConcept: (conceptName: string) => void;
  onJumpToSignup: () => void;
}

export function EditionsSection({
  selectedConcept,
  onSelectConcept,
  onJumpToSignup,
}: EditionsSectionProps) {
  const isLineupSelected = selectedConcept === LINEUP_MEDIA.title;
  const isPumpkinSelected = selectedConcept === PUMPKIN_TRIO_MEDIA.title;
  const isGlowSelected = selectedConcept === GLOW_PUMPKIN_MEDIA.title;
  const floatingItems = FLOATING_THEMED_OCTIS.filter(
    (item) => item.section === 'editions'
  );

  return (
    <section
      id="editions"
      className="relative overflow-hidden border-t border-[#F6F7FC]/8 py-20 lg:py-28"
    >
      <FloatingOctiLayer items={floatingItems} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#84F28B]">
            Meet the Crew
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-tight text-[#F6F7FC]">
            One friendly silhouette. Wildly different vibes.
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#C8D0E4]">
            A peek at the real 3D-printed Octis coming off the bench so far—from
            classic glow-eyed space pals to seasonal pumpkin and spooky crews.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {/* Panoramic Full-Width Showcase of the 9-Octi Halloween Lineup (uncropped) */}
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

          {/* Two Clean Side-by-Side Square Showcase Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428] transition-colors duration-200 hover:border-[#F6F7FC]/22">
              <ResilientImage
                src={PUMPKIN_TRIO_MEDIA.src}
                alt={PUMPKIN_TRIO_MEDIA.alt}
                title={PUMPKIN_TRIO_MEDIA.title}
                className="aspect-square w-full bg-[#070914]"
                imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#A4AEC8]">
                    {PUMPKIN_TRIO_MEDIA.meta}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F6F7FC]">
                    {PUMPKIN_TRIO_MEDIA.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                    {PUMPKIN_TRIO_MEDIA.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#F6F7FC]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectConcept(PUMPKIN_TRIO_MEDIA.title)}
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
                      {isPumpkinSelected ? 'Voted for Drop 01' : 'Vote for Pumpkin Trio'}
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

            <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#F6F7FC]/10 bg-[#101428] transition-colors duration-200 hover:border-[#F6F7FC]/22">
              <ResilientImage
                src={GLOW_PUMPKIN_MEDIA.src}
                alt={GLOW_PUMPKIN_MEDIA.alt}
                title={GLOW_PUMPKIN_MEDIA.title}
                className="aspect-square w-full bg-[#070914]"
                imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#A4AEC8]">
                    {GLOW_PUMPKIN_MEDIA.meta}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F6F7FC]">
                    {GLOW_PUMPKIN_MEDIA.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8D0E4]">
                    {GLOW_PUMPKIN_MEDIA.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#F6F7FC]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectConcept(GLOW_PUMPKIN_MEDIA.title)}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isGlowSelected
                        ? 'bg-[#84F28B] text-[#070914]'
                        : 'bg-[#181E38] text-[#F6F7FC] hover:bg-[#232B4D]'
                    }`}
                  >
                    {isGlowSelected && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isGlowSelected ? 'Voted for Drop 01' : 'Vote for Glow Editions'}
                    </span>
                  </button>

                  {isGlowSelected && (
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

          {/* Simple, Fun Interactive Next-Form Picker Strip */}
          <div className="rounded-3xl border border-[#F6F7FC]/10 bg-[#101428] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-[#F2D27A]">
                  Help Steer Drop 01
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F6F7FC] sm:text-2xl">
                  What should Octi become next?
                </h3>
              </div>
              <button
                type="button"
                onClick={onJumpToSignup}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#84F28B] whitespace-nowrap shrink-0 hover:underline underline-offset-4"
              >
                <span>
                  {selectedConcept ? `Lock in "${selectedConcept}"` : 'Suggest your own idea'}
                </span>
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
