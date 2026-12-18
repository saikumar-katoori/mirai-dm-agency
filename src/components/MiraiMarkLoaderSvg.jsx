import { forwardRef } from 'react';

/**
 * Exact Mirai "m" Mark Vector Geometry
 * Derived from Mirai_Mark_Loader.jsx (1080x1080 artboard), styled via CSS
 * color tokens from variables.css with rounded-cap SVG stroke masks.
 */
const MiraiMarkLoaderSvg = forwardRef(function MiraiMarkLoaderSvg(
  { className = 'w-24 h-24 sm:w-28 sm:h-28' },
  ref
) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 1080 1080"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id="mirai-mask-left" maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="1080" height="1080" fill="black" />
          <path
            data-mark-matte="left"
            d="M 218.7 901.8 L 218.7 283.5 L 319.95 283.5 C 448.2 294.3, 529.2 422.55, 529.2 611.55"
            stroke="white"
            strokeWidth="250"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </mask>

        <mask id="mirai-mask-right" maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="1080" height="1080" fill="black" />
          <path
            data-mark-matte="right"
            d="M 371.25 915.3 L 727.65 314.55 C 765.45 253.8, 781.65 283.5, 819.45 283.5 C 859.95 283.5, 857.25 301.05, 857.25 341.55 L 857.25 733.05"
            stroke="white"
            strokeWidth="236"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </mask>
      </defs>

      <g data-mark-group>
        {/* Left Stem & Arch */}
        <path
          mask="url(#mirai-mask-left)"
          d="M 460.58 574.9 C 450.49 500.96, 419.88 422.36, 360.16 377.59 C 339.01 361.73, 314.49 352.43, 288.05 352.29 L 288.07 866.53 L 150.4 866.4 L 150.39 214.64 L 298.56 215.22 C 338.18 215.37, 374.6 227.89, 409.12 246.06 C 477.2 283.59, 525.44 344.92, 557.5 416.02 L 460.58 574.9 Z"
          fill="var(--color-text)"
        />

        {/* Right Diagonal & Stem */}
        <path
          mask="url(#mirai-mask-right)"
          d="M 783.07 374.45 L 594.74 680.6 L 484.09 865.12 L 330.56 865.04 L 389.97 764.44 L 559.86 482.47 L 695.58 260.85 C 710.88 235.88, 742.06 214.11, 770.31 214.04 L 862.9 213.79 C 894.33 213.71, 928.43 247.2, 928.49 280.25 L 929.28 689.5 L 894.5 690.7 L 849.69 690.59 L 783.41 690.84 L 783.07 374.45 Z"
          fill="var(--color-text)"
        />

        {/* Signature Burgundy Dot */}
        <path
          data-mark-dot
          d="M 927.63 792.34 C 927.63 832.47, 895.09 865, 854.97 865 C 814.84 865, 782.31 832.47, 782.31 792.34 C 782.31 752.21, 814.84 719.68, 854.97 719.68 C 895.09 719.68, 927.63 752.21, 927.63 792.34 Z"
          fill="var(--color-burgundy-accent)"
        />
      </g>
    </svg>
  );
});

export default MiraiMarkLoaderSvg;
