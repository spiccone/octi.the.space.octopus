import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_NEBULA_BACKDROP, HERO_OCTI_MODEL } from '../data/octiContent';

interface HeroSectionProps {
  onJoinClick: () => void;
}

export function HeroSection({ onJoinClick }: HeroSectionProps) {
  const [imgSrc, setImgSrc] = useState(HERO_OCTI_MODEL.src);
  const [showEyesOverlay, setShowEyesOverlay] = useState(true);
  const [showNebula, setShowNebula] = useState(true);

  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pt-8 pb-16 lg:px-8 lg:pt-12 lg:pb-20"
    >
      {/* Expansive, rich painterly cosmic nebula stretching full-width across the hero */}
      {showNebula && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={HERO_NEBULA_BACKDROP.src}
            alt=""
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setShowNebula(false)}
            className="h-full w-full object-cover object-[50%_72%] opacity-95"
          />
          <div className="hero-nebula-glow absolute inset-0" />
          <div className="hero-nebula-scrim absolute inset-0" />
          <span className="shooting-star shooting-star-a" />
          <span className="shooting-star shooting-star-b" />
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col items-center text-center">
        {/* Big Floating Transparent Starry Octi grounded naturally inside the rich painted nebula */}
        <div className="relative flex w-full max-w-[700px] items-center justify-center py-4 sm:py-8">
          <div className="animate-octi-breath relative z-10 w-[86%] max-w-[540px] aspect-[1100/745] select-none">
            <div className="animate-octi-sway relative h-full w-full">
              <img
                src={imgSrc}
                alt={HERO_OCTI_MODEL.alt}
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (imgSrc !== HERO_OCTI_MODEL.fallbackSrc) {
                    setImgSrc(HERO_OCTI_MODEL.fallbackSrc);
                    setShowEyesOverlay(false);
                  }
                }}
                className="h-full w-full object-contain"
              />

              {showEyesOverlay && (
                <>
                  {/* Synced bounce light on the eye rims & tentacles shifting in lockstep with the eyes */}
                  <img
                    src={HERO_OCTI_MODEL.tentacleGlowOverlaySrc}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="animate-octi-eyes pointer-events-none absolute inset-0 h-full w-full object-contain mix-blend-screen"
                  />
                  <img
                    src={HERO_OCTI_MODEL.eyesOverlaySrc}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setShowEyesOverlay(false)}
                    className="animate-octi-eyes pointer-events-none absolute inset-0 h-full w-full object-contain"
                  />
                  {/* Soft atmospheric glow cast by Octi's eyes into the surrounding cosmic mist */}
                  <img
                    src={HERO_OCTI_MODEL.eyesOverlaySrc}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="animate-octi-eyes pointer-events-none absolute inset-0 h-full w-full object-contain opacity-40 blur-xl mix-blend-screen"
                  />
                </>
              )}
            </div>
          </div>
        </div>

        <p className="mt-2 text-xs font-medium text-[#D6DDF0]">
          <span>3D-Printed Friends</span>
          <span aria-hidden="true" className="mx-2 text-[#F2D27A]">
            ✦
          </span>
          <span>Cosmic Earrings</span>
          <span aria-hidden="true" className="mx-2 text-[#84F28B]">
            ✦
          </span>
          <span>Handmade with Love</span>
        </p>

        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-[#F6F7FC] drop-shadow-[0_4px_24px_rgba(7,9,20,0.85)]">
          One cosmic octopus. Endless silly forms.
        </h1>

        <p className="mt-5 max-w-[58ch] text-base leading-[1.7] text-[#E1E7F5] sm:text-lg drop-shadow-[0_2px_16px_rgba(7,9,20,0.9)]">
          Meet Octi—born from a vision of a constellation octopus drifting
          through deep space, now 3D printed in tiny batches as glow-eyed charms,
          earrings, spooky critters, and whatever silly disguise comes next.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={onJoinClick}
            className="min-h-[48px] cursor-pointer rounded-full bg-[#84F28B] px-7 py-3 text-sm font-semibold text-[#070914] whitespace-nowrap shrink-0 shadow-[0_8px_28px_rgba(7,9,20,0.55)] transition-colors duration-150 hover:bg-[#9DF7A3]"
          >
            Get Notified for Drop 01
          </button>

          <a
            href="#gallery"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F6F7FC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#84F28B]"
          >
            <span>Explore gallery</span>
            <ArrowDown className="h-4 w-4 text-[#F2D27A]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
