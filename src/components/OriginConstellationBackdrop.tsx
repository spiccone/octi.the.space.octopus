import { useId } from 'react';
import {
  OCTI_BODY_PATH,
  OCTI_BODY_TRANSFORM,
  OCTI_EYE_PATH,
  OCTI_INNER_MATRIX,
  OCTI_LEFT_EYE_TRANSFORM,
  OCTI_OUTER_MATRIX,
  OCTI_RIGHT_EYE_TRANSFORM,
  OCTI_VIEWBOX,
} from '../data/octiVectorPaths';

export function OriginConstellationBackdrop() {
  const glowFilterId = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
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
              id={glowFilterId}
              x="-80%"
              y="-80%"
              width="260%"
              height="260%"
            >
              <feGaussianBlur stdDeviation="12" result="softBlur" />
              <feMerge>
                <feMergeNode in="softBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g transform={OCTI_OUTER_MATRIX}>
            <g transform={OCTI_INNER_MATRIX}>
              {/* Star-sized dotted constellation outline of Octi's silhouette */}
              <g transform={OCTI_BODY_TRANSFORM}>
                <path
                  d={OCTI_BODY_PATH}
                  fill="none"
                  stroke="#F6F7FC"
                  strokeOpacity="0.16"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="0.1 22"
                />
              </g>

              {/* Whisper-subtle glowing eyes that occasionally blink */}
              <g filter={`url(#${glowFilterId})`}>
                <g transform={OCTI_RIGHT_EYE_TRANSFORM}>
                  <path
                    d={OCTI_EYE_PATH}
                    fill="#84F28B"
                    fillOpacity="0.09"
                    className="animate-octi-blink"
                  />
                </g>
                <g transform={OCTI_LEFT_EYE_TRANSFORM}>
                  <path
                    d={OCTI_EYE_PATH}
                    fill="#84F28B"
                    fillOpacity="0.09"
                    className="animate-octi-blink"
                  />
                </g>
              </g>
            </g>
          </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
