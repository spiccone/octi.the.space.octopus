import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_OCTI_MODEL } from '../data/octiContent';

interface HeroSectionProps {
  onJoinClick: () => void;
}

export function HeroSection({ onJoinClick }: HeroSectionProps) {
  const [imgSrc, setImgSrc] = useState(HERO_OCTI_MODEL.src);
  const [showEyesOverlay, setShowEyesOverlay] = useState(true);

  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pt-8 pb-20 lg:px-8 lg:pt-12 lg:pb-28"
    >
      {/* Seamless full-bleed luminous cosmic nebula behind Octi so his dark silhouette pops naturally */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-visible"
      >
        <div className="hero-nebula-glow h-[520px] w-[960px] max-w-[140vw] -translate-y-4 opacity-95" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col items-center text-center">
        {/* Big Floating Transparent Starry Octi Stage */}
        <div className="relative flex w-full max-w-[740px] items-center justify-center py-6 sm:py-10">
          {/* Organic soft nebula wisps, orbital rings, and crisp twinkling stars */}
          <svg
            viewBox="0 0 760 480"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <filter id="nebulaSoftBlur" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="28" />
              </filter>
            </defs>

            {/* Dreamy lighter nebula cloud directly behind Octi for high silhouette contrast */}
            <g filter="url(#nebulaSoftBlur)">
              <ellipse cx="380" cy="235" rx="195" ry="125" fill="#9BB5FF" fillOpacity="0.28" />
              <ellipse cx="290" cy="268" rx="145" ry="88" fill="#6BE6C2" fillOpacity="0.22" />
              <ellipse cx="475" cy="218" rx="140" ry="96" fill="#C49BFF" fillOpacity="0.24" />
              <ellipse cx="390" cy="292" rx="130" ry="64" fill="#F2D27A" fillOpacity="0.16" />
            </g>

            {/* Delicate tilted orbital rings */}
            <ellipse
              cx="380"
              cy="246"
              rx="332"
              ry="122"
              transform="rotate(-8 380 246)"
              stroke="#F6F7FC"
              strokeOpacity="0.18"
              strokeWidth="1.15"
              strokeDasharray="4 8"
            />
            <ellipse
              cx="380"
              cy="246"
              rx="268"
              ry="166"
              transform="rotate(13 380 246)"
              stroke="#F2D27A"
              strokeOpacity="0.18"
              strokeWidth="1"
            />

            {/* Subtle constellation threads flanking Octi */}
            <path
              d="M62 146 L118 104 L164 156 M606 96 L674 134 L642 204"
              stroke="#F6F7FC"
              strokeOpacity="0.24"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            <circle cx="62" cy="146" r="2.4" fill="#F2D27A" fillOpacity="0.88" />
            <circle cx="118" cy="104" r="2.8" fill="#F6F7FC" fillOpacity="0.9" />
            <circle cx="164" cy="156" r="2.2" fill="#84F28B" fillOpacity="0.85" />
            <circle cx="606" cy="96" r="2.4" fill="#84F28B" fillOpacity="0.88" />
            <circle cx="674" cy="134" r="2.8" fill="#F2D27A" fillOpacity="0.92" />
            <circle cx="642" cy="204" r="2.2" fill="#F6F7FC" fillOpacity="0.8" />

            {/* Crisp four-point sparkles */}
            <path
              d="M116 346 L119 355 L128 358 L119 361 L116 370 L113 361 L104 358 L113 355 Z"
              fill="#F2D27A"
              fillOpacity="0.92"
            />
            <path
              d="M652 342 L654.5 349 L661.5 351.5 L654.5 354 L652 361 L649.5 354 L642.5 351.5 L649.5 349 Z"
              fill="#84F28B"
              fillOpacity="0.92"
            />
            <path
              d="M380 28 L382 34 L388 36 L382 38 L380 44 L378 38 L372 36 L378 34 Z"
              fill="#F6F7FC"
              fillOpacity="0.88"
            />
            <circle cx="222" cy="64" r="2" fill="#F6F7FC" fillOpacity="0.72" />
            <circle cx="534" cy="58" r="2" fill="#F2D27A" fillOpacity="0.75" />
            <circle cx="76" cy="272" r="2" fill="#84F28B" fillOpacity="0.7" />
            <circle cx="696" cy="274" r="2.2" fill="#F6F7FC" fillOpacity="0.65" />
          </svg>

          {/* 100% Transparent PNG Octi + pixel-locked color-shifting eyes floating seamlessly over the nebula */}
          <div className="animate-octi-float relative z-10 w-[86%] max-w-[540px] aspect-[1100/745] select-none">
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
              className="h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(4,6,18,0.62)]"
            />

            {showEyesOverlay && (
              <img
                src={HERO_OCTI_MODEL.eyesOverlaySrc}
                alt=""
                aria-hidden="true"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setShowEyesOverlay(false)}
                className="animate-octi-eyes pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
            )}
          </div>
        </div>

        <p className="mt-2 text-xs font-medium text-[#A4AEC8]">
          <span>3D-Printed Pocket Friends</span>
          <span aria-hidden="true" className="mx-2 text-[#F2D27A]">
            ✦
          </span>
          <span>Glow-in-the-Dark Eyes</span>
          <span aria-hidden="true" className="mx-2 text-[#84F28B]">
            ✦
          </span>
          <span>First Drop Coming Soon</span>
        </p>

        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-[#F6F7FC]">
          One cosmic octopus. Endless silly forms.
        </h1>

        <p className="mt-5 max-w-[58ch] text-base leading-[1.7] text-[#C8D0E4] sm:text-lg">
          Meet Octi—born from a vision of a constellation octopus drifting
          through deep space, now 3D printed in tiny batches as glow-eyed pals,
          spooky critters, and whatever silly disguise comes next.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={onJoinClick}
            className="min-h-[48px] cursor-pointer rounded-full bg-[#84F28B] px-7 py-3 text-sm font-semibold text-[#070914] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9DF7A3]"
          >
            Get Notified for Drop 01
          </button>

          <a
            href="#editions"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F6F7FC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#84F28B]"
          >
            <span>Meet the crew</span>
            <ArrowDown className="h-4 w-4 text-[#F2D27A]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
