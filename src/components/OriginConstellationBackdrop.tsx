import { useId } from 'react';
import {
  OCTI_BODY_PATH,
  OCTI_BODY_TRANSFORM,
  OCTI_INNER_MATRIX,
  OCTI_OUTER_MATRIX,
  OCTI_VIEWBOX,
} from '../data/octiVectorPaths';

export function OriginConstellationBackdrop() {
  const starGlowId = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      {/* Content-locked coordinate frame so constellation stays anchored to the layout and clips cleanly on narrow screens */}
      <div className="mx-auto h-full max-w-[1160px] px-6 lg:px-8">
        <div className="relative h-full w-full">
          <svg
            viewBox={OCTI_VIEWBOX}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            fillRule="evenodd"
            clipRule="evenodd"
            strokeLinejoin="round"
            strokeMiterlimit={2}
            className="absolute right-0 top-[-72px] w-[740px] translate-x-[27%] rotate-[5deg] select-none sm:top-[-100px] lg:top-[-106px] lg:w-[780px] lg:translate-x-[30%]"
          >
            <defs>
              <filter
                id={starGlowId}
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="2.2" result="starHalo" />
                <feMerge>
                  <feMergeNode in="starHalo" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g transform={OCTI_OUTER_MATRIX}>
              <g transform={OCTI_INNER_MATRIX}>
                {/* Subtle multi-magnitude star outline of Octi (no eyes) */}
                <g transform={OCTI_BODY_TRANSFORM}>
                  {/* Base star dots */}
                  <path
                    d={OCTI_BODY_PATH}
                    fill="none"
                    stroke="#F6F7FC"
                    strokeOpacity="0.24"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="0.1 22"
                  />
                  {/* Medium bright blue-white stars landing cleanly on every 6th dot */}
                  <path
                    d={OCTI_BODY_PATH}
                    fill="none"
                    stroke="#E4F0FF"
                    strokeOpacity="0.48"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    strokeDasharray="0.1 132"
                    strokeDashoffset="44"
                  />
                  {/* Occasional larger, warmer constellation anchor stars on every 11th dot */}
                  <path
                    d={OCTI_BODY_PATH}
                    fill="none"
                    stroke="#FFF4D6"
                    strokeOpacity="0.58"
                    strokeWidth="5.8"
                    strokeLinecap="round"
                    strokeDasharray="0.1 242"
                    strokeDashoffset="110"
                    filter={`url(#${starGlowId})`}
                  />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
