export function MountainRange({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 360"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Back ridge */}
      <path
        d="M0 240 L120 160 L230 220 L360 110 L480 200 L620 90 L760 210 L900 130 L1040 220 L1180 150 L1320 230 L1440 180 L1440 360 L0 360 Z"
        fill="var(--ivory-soft)"
      />
      {/* Front ridge, valley where a dzong sits on the shoulder */}
      <path
        d="M0 300 L100 250 L200 290 L320 210 L420 270 L520 200 L560 230 L600 205 L680 260 L800 190 L920 260 L1040 210 L1160 280 L1280 220 L1440 270 L1440 360 L0 360 Z"
        fill="var(--maroon-800)"
      />
      {/* Simple dzong silhouette on the front ridge shoulder */}
      <g fill="var(--maroon-900)">
        <rect x="540" y="150" width="80" height="60" />
        <rect x="555" y="120" width="50" height="35" />
        <polygon points="540,150 620,150 580,125" />
      </g>
      {/* Prayer-flag line strung from the peak */}
      <g stroke="var(--saffron-500)" strokeWidth="2" fill="none" opacity="0.85">
        <path d="M580 118 Q 700 60 860 130" />
      </g>
      <g fill="var(--saffron-400)">
        <polygon points="610,124 620,124 615,138" />
        <polygon points="650,109 660,109 655,123" />
        <polygon points="695,98 705,98 700,112" />
        <polygon points="740,95 750,95 745,109" />
        <polygon points="785,100 795,100 790,114" />
        <polygon points="825,112 835,112 830,126" />
      </g>
    </svg>
  );
}
