import { FLOATING_THEMED_OCTIS } from '../data/octiContent';
import { FloatingOctiLayer } from './FloatingOctiLayer';
import { FloatingRenderShowcase } from './FloatingRenderShowcase';
import { OriginConstellationBackdrop } from './OriginConstellationBackdrop';

export function OriginStorySection() {
  const floatingItems = FLOATING_THEMED_OCTIS.filter(
    (item) => item.section === 'origin'
  );

  return (
    <section
      id="origin"
      className="relative overflow-hidden border-t border-[#F6F7FC]/8 py-20 lg:py-28"
    >
      <OriginConstellationBackdrop />
      <FloatingOctiLayer items={floatingItems} />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <FloatingRenderShowcase />
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#F2D27A]">
              The Origin Story
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-tight text-[#F6F7FC]">
              How a giant space constellation became a pocket-sized goofball.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-[1.72] text-[#C8D0E4]">
              <p>
                Octi began with a wild, vivid vision: a giant octopus traced in
                starlight across deep space, holding the quiet memory of
                everything that has ever been, is happening now, or could ever
                exist—the whole living archive of the universe wrapped gently in
                eight cosmic arms.
              </p>
              <p>
                Which sounds deeply serious… until you realize what that really
                means. If a space octopus encompasses the entire universe, he
                doesn&apos;t just hold galaxies and starlight. He also holds
                tiny snowman mittens, Santa beards, six-eyed jumping spiders,
                sneaky black cats, and every silly idea that makes people grin.
              </p>
            </div>

            <blockquote className="mt-8 border-y border-[#F6F7FC]/12 py-5">
              <p className="font-display text-lg font-medium leading-relaxed text-[#F6F7FC]">
                &ldquo;If Octi holds the whole universe, nothing in creation is
                too silly for him to become.&rdquo;
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
