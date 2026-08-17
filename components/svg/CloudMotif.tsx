/**
 * A single repeating unit modelled on the spiral cloud-key border
 * (locally "trigyalpa"-style linework) painted around windows and
 * cornices on Bhutanese dzongs and temples. Rendered as a tiling
 * strip so it can run the full width of a section as a divider.
 */
export function CloudMotifStrip({
  color = "currentColor",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 40"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="cloudkey"
          width="60"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 30 Q 8 30 8 22 Q 8 14 16 14 Q 24 14 24 22 Q 24 30 32 30 Q 40 30 40 22 Q 40 14 48 14 Q 56 14 56 22 Q 56 30 64 30"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="14" r="1.6" fill={color} />
          <circle cx="48" cy="14" r="1.6" fill={color} />
        </pattern>
      </defs>
      <rect width="240" height="40" fill="url(#cloudkey)" />
    </svg>
  );
}

/** Ambient drifting cloud swirls used behind the hero. Decorative only. */
export function DriftingClouds({
  className = "",
  color = "var(--saffron-500)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 900 200"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke={color} strokeWidth="2" opacity="0.5">
        <path d="M20 60 Q40 40 60 60 Q80 80 100 60 Q120 40 140 60" />
        <path d="M180 120 Q200 100 220 120 Q240 140 260 120 Q280 100 300 120" />
        <path d="M340 40 Q360 20 380 40 Q400 60 420 40 Q440 20 460 40" />
        <path d="M520 100 Q540 80 560 100 Q580 120 600 100 Q620 80 640 100" />
        <path d="M700 50 Q720 30 740 50 Q760 70 780 50 Q800 30 820 50" />
      </g>
    </svg>
  );
}
