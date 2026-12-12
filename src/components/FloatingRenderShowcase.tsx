import { useEffect, useState } from 'react';
import { FEATURED_RENDER_SLIDES } from '../data/octiContent';

const SLIDE_INTERVAL_MS = 5000;
const FLOAT_AWAY_MS = 1150;

interface SlideState {
  activeIndex: number;
  exitingIndex: number | null;
  cycleId: number;
}

export function FloatingRenderShowcase() {
  const [slideState, setSlideState] = useState<SlideState>({
    activeIndex: 0,
    exitingIndex: null,
    cycleId: 0,
  });
  const [isPaused, setIsPaused] = useState(false);

  const { activeIndex, exitingIndex, cycleId } = slideState;

  useEffect(() => {
    if (isPaused || FEATURED_RENDER_SLIDES.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setSlideState((prev) => ({
        activeIndex: (prev.activeIndex + 1) % FEATURED_RENDER_SLIDES.length,
        exitingIndex: prev.activeIndex,
        cycleId: prev.cycleId + 1,
      }));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (exitingIndex === null) {
      return;
    }
    const clearTimer = window.setTimeout(() => {
      setSlideState((prev) =>
        prev.exitingIndex === null ? prev : { ...prev, exitingIndex: null }
      );
    }, FLOAT_AWAY_MS);

    return () => window.clearTimeout(clearTimer);
  }, [exitingIndex, cycleId]);

  const activeSlide = FEATURED_RENDER_SLIDES[activeIndex];
  const exitingSlide =
    exitingIndex !== null && exitingIndex !== activeIndex
      ? FEATURED_RENDER_SLIDES[exitingIndex]
      : null;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto flex max-w-[460px] flex-col items-center lg:mx-0"
    >
      {/* Open cosmic stage: renders zoom in smoothly from space, sway, then float off-screen */}
      <div className="relative flex aspect-square w-full items-center justify-center overflow-visible">
        {/* Departing Octi floating away off-screen */}
        {exitingSlide && (
          <div
            key={`exit-${exitingSlide.id}-${cycleId}`}
            aria-hidden="true"
            className="animate-octi-float-away pointer-events-none absolute inset-0 z-0 flex items-center justify-center p-4 sm:p-6"
          >
            <img
              src={exitingSlide.src}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="max-h-[340px] w-[88%] max-w-[380px] select-none object-contain"
            />
          </div>
        )}

        {/* Active Octi zooming smoothly forward into view and gently swaying */}
        <div
          key={`enter-${activeSlide.id}-${cycleId}`}
          className="animate-octi-zoom-in relative z-10 flex h-full w-full items-center justify-center p-4 sm:p-6"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-6 rounded-full bg-radial ${activeSlide.softGlowClass} blur-2xl`}
          />
          <div className="animate-octi-breath relative z-10 flex w-full items-center justify-center">
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="animate-octi-sway max-h-[340px] w-[88%] max-w-[380px] select-none object-contain"
            />
          </div>
        </div>
      </div>

      {/* Quiet unboxed name caption — no extra "current" badge or buttons */}
      <div className="relative mt-1 min-h-[46px] w-full text-center">
        {FEATURED_RENDER_SLIDES.map((slide, index) => {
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
