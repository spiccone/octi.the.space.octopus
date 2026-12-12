import { FEATURED_RENDER_SLIDES } from '../data/octiContent';
import { OriginConstellationBackdrop } from './OriginConstellationBackdrop';

export function OriginStorySection() {
  return (
    <section
      id="seasonal"
      className="octi-section relative border-t border-[#F6F7FC]/8"
    >
      <OriginConstellationBackdrop />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-[clamp(1.55rem,2.7vw,2.35rem)] font-bold leading-[1.22] tracking-tight text-[#F6F7FC]">
            <span className="inline-block">Octi loves to dress up.</span>{' '}
            <span className="inline-block">
              Say hi to this season&apos;s crew.
            </span>
          </h2>
        </div>

        {/* All seasonal renders visible simultaneously, floating gently in open space */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 items-center gap-10 sm:grid-cols-2 lg:gap-14">
          {FEATURED_RENDER_SLIDES.map((octi, index) => (
            <figure
              key={octi.id}
              className="flex flex-col items-center text-center"
            >
              <div className="relative flex aspect-[5/4] w-full max-w-[340px] items-center justify-center px-4 pt-4 pb-1">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-6 rounded-full bg-radial ${octi.softGlowClass} blur-2xl`}
                />
                <div
                  className={`relative z-10 flex w-full items-center justify-center ${
                    index % 2 === 0
                      ? 'animate-octi-breath'
                      : 'animate-octi-float-alt'
                  }`}
                >
                  <img
                    src={octi.src}
                    alt={octi.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`max-h-[260px] w-[88%] max-w-[310px] select-none object-contain ${
                      index % 2 === 0 ? 'animate-octi-sway' : ''
                    }`}
                  />
                </div>
              </div>
              <figcaption className="mt-2 font-display text-sm font-medium tracking-wide text-[#D6DDF0]">
                {octi.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
