import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { THEMED_RENDER_SLIDES } from '../data/octiContent';

const SLIDE_INTERVAL_MS = 4500;

export function FloatingRenderShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % THEMED_RENDER_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = THEMED_RENDER_SLIDES[activeIndex];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto flex max-w-[460px] flex-col items-center lg:mx-0"
    >
      {/* Open cosmic drift stage — no boxy frame or click buttons */}
      <div className="relative flex aspect-square w-full items-center justify-center overflow-visible">
        {/* Soft subtle atmospheric back-glow tuned per Octi so darker sculpts separate cleanly */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`glow-${current.id}`}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className={`pointer-events-none absolute inset-6 rounded-full bg-radial ${current.softGlowClass} blur-2xl`}
          />
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 54, y: 22, rotate: 7, scale: 0.92 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: -54, y: -20, rotate: -6, scale: 0.92 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.35 : 0.95,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex h-full w-full items-center justify-center p-4 sm:p-6"
          >
            <img
              src={current.src}
              alt={current.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="animate-octi-float max-h-[340px] w-[88%] max-w-[380px] select-none object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quiet, unboxed floating caption synced with whichever Octi drifts in */}
      <div className="mt-1 min-h-[44px] text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`label-${current.id}`}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <p className="font-display text-sm font-bold text-[#F6F7FC]">
              {current.name}
            </p>
            <p className="mt-0.5 text-xs text-[#A4AEC8]">{current.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
