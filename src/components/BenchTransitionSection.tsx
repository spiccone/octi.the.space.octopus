import {
  EARLY_HANDHELD_MEDIA,
  FLOATING_THEMED_OCTIS,
  MAKER_HIGHLIGHTS,
  PRINT_BED_MEDIA,
} from '../data/octiContent';
import { FloatingOctiLayer } from './FloatingOctiLayer';
import { ResilientImage } from './ResilientImage';

export function BenchTransitionSection() {
  const floatingItems = FLOATING_THEMED_OCTIS.filter(
    (item) => item.section === 'bench'
  );

  return (
    <section
      id="about"
      className="octi-section relative overflow-hidden border-t border-[#F6F7FC]/8"
    >
      <FloatingOctiLayer items={floatingItems} />
      <div className="relative z-10 mx-auto max-w-[1000px] px-6 sm:px-10 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_292px] lg:items-stretch lg:gap-10">
          {/* Complete About story on the left */}
          <div>
            <p className="text-xs font-medium text-[#F2D27A]">About Octi</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.16] tracking-tight text-[#F6F7FC]">
              How a giant constellation became a pocket-sized companion.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-[1.7] text-[#C8D0E4]">
              <p>
                Octi began with a wild, vivid vision: a giant octopus traced in
                starlight across deep space, holding the quiet memory of
                everything that has ever been, is happening now, or could ever
                exist—the whole living archive of the universe wrapped gently in
                eight cosmic arms.
              </p>
              <p>
                In the physical world, Octi started as a little 3D-printed
                festival gift. Before long, those glow-eyed pocket friends grew
                into a whole crew of seasonal disguises and cosmic
                characters—and now it&apos;s finally time to open official
                small-batch drops.
              </p>
            </div>

            <ul className="mt-7 divide-y divide-[#F6F7FC]/10 border-y border-[#F6F7FC]/10">
              {MAKER_HIGHLIGHTS.map((item) => (
                <li key={item.title} className="py-4">
                  <h3 className="font-display text-base font-bold text-[#F6F7FC]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A4AEC8]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Two stacked print photos sized to match the full height of the About text */}
          <div className="mx-auto grid w-full max-w-[540px] grid-cols-1 gap-5 sm:grid-cols-2 lg:mx-0 lg:flex lg:max-w-none lg:flex-col lg:gap-4">
            <figure className="flex flex-col lg:min-h-0 lg:flex-1">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#F6F7FC]/12 bg-[#101428] lg:aspect-auto lg:min-h-0 lg:flex-1">
                <ResilientImage
                  src={PRINT_BED_MEDIA.src}
                  alt={PRINT_BED_MEDIA.alt}
                  title="Twenty Classic Space Octis on the Build Plate"
                  className="h-full w-full bg-[#101428] lg:absolute lg:inset-0"
                />
              </div>
              <figcaption className="mt-2 shrink-0 text-xs text-[#A4AEC8]">
                {PRINT_BED_MEDIA.caption}
              </figcaption>
            </figure>

            <figure className="flex flex-col lg:min-h-0 lg:flex-1">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#F6F7FC]/12 bg-[#101428] lg:aspect-auto lg:min-h-0 lg:flex-1">
                <ResilientImage
                  src={EARLY_HANDHELD_MEDIA.src}
                  alt={EARLY_HANDHELD_MEDIA.alt}
                  title={EARLY_HANDHELD_MEDIA.title}
                  className="h-full w-full bg-[#070914] lg:absolute lg:inset-0"
                />
              </div>
              <figcaption className="mt-2 shrink-0 text-xs text-[#A4AEC8]">
                {EARLY_HANDHELD_MEDIA.title}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
