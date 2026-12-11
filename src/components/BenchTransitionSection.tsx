import { MAKER_HIGHLIGHTS, PRINT_BED_MEDIA } from '../data/octiContent';
import { ResilientImage } from './ResilientImage';

export function BenchTransitionSection() {
  return (
    <section
      id="bench"
      className="border-t border-[#F6F7FC]/8 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#84F28B]">
              From the Print Bed
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-tight text-[#F6F7FC]">
              I used to give Octis away. Now I&apos;m opening the shop.
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#C8D0E4]">
              For a long time, I just printed Octis to hand out to friends,
              coworkers, and anyone whose face lit up when they spotted those
              glowing eyes. Soon enough, people started asking to adopt whole
              crews of them—so it&apos;s finally time to open official small-batch
              drops.
            </p>

            <ul className="mt-8 divide-y divide-[#F6F7FC]/10 border-y border-[#F6F7FC]/10">
              {MAKER_HIGHLIGHTS.map((item) => (
                <li key={item.title} className="py-5">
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

          <div className="lg:col-span-6">
            <figure className="mx-auto max-w-[520px] lg:ml-auto lg:mr-0">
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
          </div>
        </div>
      </div>
    </section>
  );
}
