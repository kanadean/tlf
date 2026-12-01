/**
 * Flat, hand-drawn India Post pillar box with a letter on its way into the slot —
 * the "Ek Chitthi, Dil Se…" initiative's illustration. Decorative (aria-hidden).
 */
export function LetterboxIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 380"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Faint path the letter has flown, and a few small hearts */}
      <path
        d="M18 150c40-70 110-96 150-62"
        className="stroke-gold"
        strokeWidth="2"
        strokeDasharray="2 9"
      />
      <path d="M34 108c-4-6 4-10 7-4 3-6 11-2 7 4l-7 7z" className="fill-sindoor/50" />
      <path d="M72 64c-3-5 3-8 6-3 2-5 9-2 6 3l-6 6z" className="fill-gold/70" />

      {/* Ground shadow */}
      <ellipse cx="164" cy="352" rx="92" ry="9" className="fill-rule" />

      {/* Pillar box */}
      <g className="stroke-ink" strokeWidth="3">
        {/* plinth */}
        <rect x="94" y="322" width="140" height="22" rx="3" className="fill-sindoor" />
        {/* body */}
        <path d="M110 140h108v182H110z" className="fill-sindoor" />
        {/* cap rim and dome */}
        <rect x="100" y="128" width="128" height="16" rx="4" className="fill-sindoor" />
        <path d="M108 128c0-40 24-62 56-62s56 22 56 62z" className="fill-sindoor" />
        <path d="M164 66v-10" />
        <circle cx="164" cy="52" r="5" className="fill-gold" />
        {/* slot */}
        <rect x="128" y="160" width="72" height="12" rx="6" className="fill-ink" />
        {/* name plate */}
        <rect
          x="126"
          y="196"
          width="76"
          height="46"
          rx="3"
          className="fill-paper"
          strokeWidth="2.5"
        />
        {/* collection door */}
        <rect x="134" y="262" width="60" height="44" rx="3" strokeWidth="2.5" />
        <circle cx="186" cy="284" r="3" className="fill-ink" stroke="none" />
      </g>
      <text
        x="164"
        y="215"
        textAnchor="middle"
        lang="hi"
        className="fill-sindoor font-deva text-[13px] font-semibold"
      >
        पत्र पेटी
      </text>
      <text
        x="164"
        y="233"
        textAnchor="middle"
        className="fill-ink font-display text-[8px] tracking-[0.1em]"
      >
        LETTER BOX
      </text>
      {/* Highlight down the body */}
      <path d="M122 150v160" className="stroke-paper/40" strokeWidth="5" />

      {/* Letter, tilted, its edge just entering the slot */}
      <g transform="rotate(-16 168 120)">
        <rect
          x="120"
          y="86"
          width="96"
          height="62"
          rx="3"
          className="fill-paper stroke-ink"
          strokeWidth="2.5"
        />
        <path d="M120 89l48 34 48-34" className="stroke-ink" strokeWidth="2.5" />
        {/* stamp */}
        <rect
          x="192"
          y="94"
          width="16"
          height="19"
          rx="1"
          className="fill-gold/40 stroke-gold-deep"
          strokeWidth="1.5"
          strokeDasharray="2 2"
        />
        {/* heart seal */}
        <path d="M160 128c-6-9 5-15 8-6 4-9 15-3 8 6l-8 9z" className="fill-sindoor" />
      </g>
    </svg>
  );
}
