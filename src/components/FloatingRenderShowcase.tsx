import { useEffect, useState } from 'react';
import { THEMED_RENDER_SLIDES } from '../data/octiContent';

const SLIDE_INTERVAL_MS = 4500;

export function FloatingRenderShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        setExitingIndex(prev);
        return (prev + 1) % THEMED_RENDER_SLIDES.length;
      });
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto flex max-w-[460px] flex-col items-center lg:mx-0"
    >
      {/* Open cosmic drift stage — pure CSS transitions for silky zero-gravity float-in */}
      <div className="relative flex aspect-square w-full items-center justify-center overflow-visible">
        {THEMED_RENDER_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isExiting = index === exitingIndex && !isActive;

          const stateClasses = isActive
            ? 'z-10 opacity-100 translate-x-0 translate-y-0 rotate-0 scale-100 transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
            : isExiting
              ? 'z-0 opacity-0 -translate-x-14 -translate-y-5 -rotate-6 scale-90 transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none'
              : 'z-0 opacity-0 translate-x-14 translate-y-5 rotate-6 scale-90 transition-none pointer-events-none';

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 flex items-center justify-center p-4 sm:p-6 ${stateClasses}`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-6 rounded-full bg-radial ${slide.softGlowClass} blur-2xl`}
              />
              <img
                src={slide.src}
                alt={slide.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`relative z-10 max-h-[340px] w-[88%] max-w-[380px] select-none object-contain ${
                  isActive ? 'animate-octi-float' : ''
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Quiet, unboxed floating caption synced with whichever Octi drifts in */}
      <div className="relative mt-1 min-h-[46px] w-full text-center">
        {THEMED_RENDER_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={`label-${slide.id}`}
              aria-hidden={!isActive}
              className={`transition-all duration-500 ease-out ${
                isActive
                  ? 'relative opacity-100 translate-y-0'
                  : 'pointer-events-none absolute inset-x-0 top-0 opacity-0 translate-y-1.5'
              }`}
            >
              <p className="font-display text-sm font-bold text-[#F6F7FC]">
                {slide.name}
              </p>
              <p className="mt-0.5 text-xs text-[#A4AEC8]">{slide.subtitle}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
