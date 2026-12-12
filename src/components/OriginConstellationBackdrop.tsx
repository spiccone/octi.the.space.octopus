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
      <svg
        viewBox={OCTI_VIEWBOX}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        fillRule="evenodd"
        clipRule="evenodd"
        strokeLinejoin="round"
        strokeMiterlimit={2}
        className="absolute right-[-10%] top-1/2 w-[780px] max-w-[115vw] -translate-y-1/2 select-none lg:right-[-4%] lg:w-[860px]"
      >
        <defs>
          <filter id={glowFilterId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="16" result="softBlur" />
            <feMerge>
              <feMergeNode in="softBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform={OCTI_OUTER_MATRIX}>
          <g transform={OCTI_INNER_MATRIX}>
            {/* Subtle dotted constellation outline of Octi's authentic silhouette */}
            <g transform={OCTI_BODY_TRANSFORM}>
              <path
                d={OCTI_BODY_PATH}
                fill="none"
                stroke="#F6F7FC"
                strokeOpacity="0.16"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="2 22"
              />
            </g>

            {/* Subtle soft-glowing eyes with zero outline that occasionally blink */}
            <g filter={`url(#${glowFilterId})`}>
              <g transform={OCTI_RIGHT_EYE_TRANSFORM}>
                <path
                  d={OCTI_EYE_PATH}
                  fill="#84F28B"
                  fillOpacity="0.24"
                  className="animate-octi-blink"
                />
              </g>
              <g transform={OCTI_LEFT_EYE_TRANSFORM}>
                <path
                  d={OCTI_EYE_PATH}
                  fill="#84F28B"
                  fillOpacity="0.24"
                  className="animate-octi-blink"
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
