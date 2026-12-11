import { ORIGIN_MEDIA } from '../data/octiContent';
import { ResilientImage } from './ResilientImage';

export function OriginStorySection() {
  return (
    <section
      id="origin"
      className="border-t border-[#F6F7FC]/8 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-[460px] lg:mx-0">
              <div className="overflow-hidden rounded-3xl border border-[#F6F7FC]/12 bg-[#101428]">
                <ResilientImage
                  src={ORIGIN_MEDIA.src}
                  alt={ORIGIN_MEDIA.alt}
                  title="Classic Space Octi"
                  className="aspect-square w-full bg-[#070914]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#A4AEC8]">
                {ORIGIN_MEDIA.caption}
              </figcaption>
            </figure>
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
                glowing pumpkins, sneaky little black cats, spooky skull hoods,
                and every silly idea that makes people grin.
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
