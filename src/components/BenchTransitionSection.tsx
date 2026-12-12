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
      id="bench"
      className="relative overflow-hidden border-t border-[#F6F7FC]/8 py-20 lg:py-28"
    >
      <FloatingOctiLayer items={floatingItems} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#84F28B]">
            From the Print Bed
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-tight text-[#F6F7FC]">
            Octi started as a festival gift. Now I&apos;m opening the shop.
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#C8D0E4]">
            What began as a little 3D-printed festival gift grew into a whole
            crew of glow-eyed pals—and it&apos;s finally time to open official
            small-batch drops.
          </p>
        </div>

        {/* Equal-prominence two-up photo showcase: Build Plate + First Print */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <figure>
            <div className="overflow-hidden rounded-3xl border border-[#F6F7FC]/12 bg-[#101428]">
              <ResilientImage
                src={PRINT_BED_MEDIA.src}
                alt={PRINT_BED_MEDIA.alt}
                title="Twenty Classic Space Octis on the Build Plate"
                className="aspect-square w-full bg-[#101428]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#A4AEC8]">
              {PRINT_BED_MEDIA.caption}
            </figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-3xl border border-[#F6F7FC]/12 bg-[#101428]">
              <ResilientImage
                src={EARLY_HANDHELD_MEDIA.src}
                alt={EARLY_HANDHELD_MEDIA.alt}
                title={EARLY_HANDHELD_MEDIA.title}
                className="aspect-square w-full bg-[#070914]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#A4AEC8]">
              {EARLY_HANDHELD_MEDIA.title}
            </figcaption>
          </figure>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-8 border-t border-[#F6F7FC]/10 pt-8 md:grid-cols-3">
          {MAKER_HIGHLIGHTS.map((item) => (
            <li key={item.title}>
              <h3 className="font-display text-base font-bold text-[#F6F7FC]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A4AEC8]">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
