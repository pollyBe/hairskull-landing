/** Soft gold glow placed under the skull; drawn in the scheme image's 982×1185 coordinates. */
export default function SkullGlow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 982 1185"
      className="absolute inset-0 size-full overflow-visible text-gold"
    >
      <defs>
        <filter id="skull-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="38" />
        </filter>
      </defs>
      <g fill="currentColor" opacity="0.6" filter="url(#skull-glow)">
        <ellipse cx="515" cy="450" rx="430" ry="405" />
        <path d="M80 430 30 570 70 800 40 900 70 980 60 1080 100 1110 430 1030 490 850 700 700Z" />
      </g>
    </svg>
  );
}
