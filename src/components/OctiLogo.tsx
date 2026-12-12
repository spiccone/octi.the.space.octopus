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

interface OctiLogoProps {
  className?: string;
  bodyFill?: string;
  eyeFill?: string;
}

export function OctiLogo({
  className = 'h-7 w-auto',
  bodyFill = '#F6F7FC',
  eyeFill = '#070914',
}: OctiLogoProps) {
  return (
    <svg
      viewBox={OCTI_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      fillRule="evenodd"
      clipRule="evenodd"
      strokeLinejoin="round"
      strokeMiterlimit={2}
    >
      <g transform={OCTI_OUTER_MATRIX}>
        <g transform={OCTI_INNER_MATRIX}>
          <g transform={OCTI_BODY_TRANSFORM}>
            <path d={OCTI_BODY_PATH} fill={bodyFill} />
          </g>
          <g transform={OCTI_RIGHT_EYE_TRANSFORM}>
            <path d={OCTI_EYE_PATH} fill={eyeFill} />
          </g>
          <g transform={OCTI_LEFT_EYE_TRANSFORM}>
            <path d={OCTI_EYE_PATH} fill={eyeFill} />
          </g>
        </g>
      </g>
    </svg>
  );
}
