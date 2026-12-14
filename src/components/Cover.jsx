// Multi-layered illustrated storybook SVG art tailored to each title.
function CoverArt({ id }) {
  switch (id) {
    case "rain":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="rain-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D5A69" />
              <stop offset="60%" stopColor="#257B87" />
              <stop offset="100%" stopColor="#174954" />
            </linearGradient>
          </defs>
          <rect width="240" height="320" fill="url(#rain-sky)" />
          {/* Warm glow behind monsoon clouds */}
          <circle cx="176" cy="112" r="42" fill="#E8B224" opacity="0.24" />
          {/* Monsoon clouds */}
          <g fill="#FAF9F6" opacity="0.24">
            <ellipse cx="168" cy="116" rx="44" ry="16" />
            <ellipse cx="138" cy="124" rx="28" ry="12" />
            <ellipse cx="196" cy="126" rx="24" ry="11" />
          </g>
          {/* Slanted raindrops */}
          <g stroke="#FAF4E6" strokeWidth="1.6" strokeLinecap="round" opacity="0.45">
            {[
              [42, 125], [68, 140], [98, 120], [126, 146], [156, 134], [190, 142],
              [54, 170], [84, 165], [142, 178], [178, 168], [208, 158],
            ].map(([x, y], i) => (
              <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 13} />
            ))}
          </g>
          {/* Puddle waves */}
          <path d="M0 232 Q30 220 60 232 T120 232 T180 232 T240 232 V320 H0Z" fill="#25949A" opacity="0.6" />
          <path d="M0 256 Q30 245 60 256 T120 256 T180 256 T240 256 V320 H0Z" fill="#1C6E75" />
          {/* Coral & mango umbrella */}
          <path d="M54 214 A48 48 0 0 1 150 214 Z" fill="#D94B2B" />
          <path d="M102 166 Q118 190 120 214 L84 214 Q86 190 102 166 Z" fill="#E8B224" />
          <path d="M102 214 V254 A6 6 0 0 1 90 254" fill="none" stroke="#FAF4E6" strokeWidth="3" strokeLinecap="round" />
          {/* Paper boat */}
          <polygon points="154,254 212,254 200,270 166,270" fill="#FAF9F6" />
          <polygon points="183,226 204,254 162,254" fill="#F6E9C8" />
          <ellipse cx="183" cy="275" rx="32" ry="4" fill="#FAF9F6" opacity="0.28" />
        </svg>
      );

    case "mango":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="mango-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B84A24" />
              <stop offset="55%" stopColor="#D96831" />
              <stop offset="100%" stopColor="#9B391A" />
            </linearGradient>
          </defs>
          <rect width="240" height="320" fill="url(#mango-sky)" />
          {/* Orchard sun */}
          <circle cx="176" cy="120" r="36" fill="#FCE18A" opacity="0.92" />
          <circle cx="176" cy="120" r="52" fill="#E8B224" opacity="0.24" />
          {/* Lush green canopy */}
          <ellipse cx="64" cy="182" rx="68" ry="44" fill="#236E35" />
          <ellipse cx="144" cy="176" rx="72" ry="42" fill="#2F8F46" />
          <ellipse cx="102" cy="156" rx="56" ry="34" fill="#44A857" />
          {/* Tree trunk */}
          <path d="M98 206 Q104 246 92 290 H126 Q116 246 122 206 Z" fill="#613D23" />
          {/* Hanging golden mangoes */}
          {[
            [68, 198, -12], [116, 188, 10], [154, 196, -8], [134, 212, 14], [86, 216, -6],
          ].map(([x, y, rot], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
              <line x1="0" y1="-12" x2="0" y2="-4" stroke="#231F1B" strokeWidth="1.4" opacity="0.5" />
              <ellipse cx="0" cy="4" rx="8.5" ry="11.5" fill="#F2BE2B" />
              <ellipse cx="-2.5" cy="1" rx="2.5" ry="4.5" fill="#FEF4C5" opacity="0.65" />
            </g>
          ))}
          {/* Rolling orchard hill */}
          <path d="M0 264 Q76 238 156 262 T240 256 V320 H0Z" fill="#2A7D3D" />
        </svg>
      );

    case "moo":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="moo-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F0BD47" />
              <stop offset="65%" stopColor="#F5CE6B" />
              <stop offset="100%" stopColor="#E6A935" />
            </linearGradient>
          </defs>
          <rect width="240" height="320" fill="url(#moo-sky)" />
          {/* Warm morning sun */}
          <circle cx="182" cy="116" r="28" fill="#FFF4CC" opacity="0.88" />
          {/* Rolling hills */}
          <path d="M0 218 Q65 186 140 212 T240 202 V320 H0Z" fill="#5CA45E" />
          <path d="M0 248 Q90 226 175 246 T240 240 V320 H0Z" fill="#2F8F46" />
          {/* Farm barn */}
          <polygon points="124,186 164,154 204,186 204,232 124,232" fill="#D94B2B" />
          <polygon points="118,188 164,148 210,188 202,193 164,160 126,193" fill="#8C2A17" />
          <rect x="150" y="200" width="28" height="32" fill="#FAF4E6" />
          <path d="M150 200 L178 232 M178 200 L150 232" stroke="#D94B2B" strokeWidth="2.4" />
          {/* Cute spotted calf */}
          <g transform="translate(86 238)">
            {/* Body */}
            <ellipse cx="0" cy="12" rx="30" ry="20" fill="#FAF9F6" />
            <ellipse cx="-10" cy="8" rx="9" ry="7" fill="#3B312B" />
            <ellipse cx="11" cy="16" rx="8" ry="6" fill="#3B312B" />
            {/* Legs */}
            <rect x="-20" y="26" width="6" height="16" rx="3" fill="#FAF9F6" />
            <rect x="-6" y="26" width="6" height="16" rx="3" fill="#FAF9F6" />
            <rect x="8" y="26" width="6" height="16" rx="3" fill="#FAF9F6" />
            <rect x="19" y="26" width="6" height="16" rx="3" fill="#FAF9F6" />
            {/* Head */}
            <ellipse cx="-26" cy="-4" rx="16" ry="14" fill="#FAF9F6" />
            <ellipse cx="-38" cy="-12" rx="7" ry="4" fill="#3B312B" transform="rotate(-24 -38 -12)" />
            <ellipse cx="-14" cy="-12" rx="7" ry="4" fill="#3B312B" transform="rotate(24 -14 -12)" />
            <ellipse cx="-26" cy="3" rx="11" ry="7" fill="#F2B8A2" />
            <circle cx="-31" cy="-6" r="2.2" fill="#231F1B" />
            <circle cx="-21" cy="-6" r="2.2" fill="#231F1B" />
          </g>
        </svg>
      );

    case "band":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="240" height="320" fill="#2A6B58" />
          <circle cx="176" cy="124" r="34" fill="#E8B224" opacity="0.88" />
          {/* Lily pond */}
          <path d="M0 226 Q60 212 120 226 T240 226 V320 H0Z" fill="#25949A" opacity="0.65" />
          <ellipse cx="86" cy="248" rx="44" ry="12" fill="#4EB05E" />
          <ellipse cx="174" cy="256" rx="38" ry="11" fill="#4EB05E" />
          {/* Marching frog + drum */}
          <circle cx="86" cy="228" r="18" fill="#7AC74F" />
          <circle cx="78" cy="212" r="5" fill="#FAF9F6" />
          <circle cx="94" cy="212" r="5" fill="#FAF9F6" />
          <circle cx="78" cy="212" r="2.3" fill="#231F1B" />
          <circle cx="94" cy="212" r="2.3" fill="#231F1B" />
          {/* Drum */}
          <rect x="122" y="218" width="44" height="28" rx="5" fill="#D94B2B" />
          <ellipse cx="144" cy="218" rx="22" ry="6" fill="#FAF4E6" />
          <path d="M126 220 L138 244 L150 220 L162 244" fill="none" stroke="#E8B224" strokeWidth="2.2" />
          {/* Coral umbrella */}
          <path d="M132 184 A44 44 0 0 1 220 184 Z" fill="#D94B2B" opacity="0.92" />
        </svg>
      );

    case "dadi":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="240" height="320" fill="#283558" />
          {/* Crescent moon */}
          <circle cx="176" cy="116" r="26" fill="#FCE18A" />
          <circle cx="188" cy="110" r="22" fill="#283558" />
          {/* Glowing fireflies */}
          {[[60, 154], [96, 134], [142, 168], [194, 178], [122, 206]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="#E8B224" opacity="0.28" />
              <circle cx={x} cy={y} r="2.5" fill="#FFF3C4" />
            </g>
          ))}
          {/* Garden arch & night foliage */}
          <path d="M48 320 V206 A72 72 0 0 1 192 206 V320 Z" fill="#1E2845" />
          <path d="M72 320 V214 A48 48 0 0 1 168 214 V320 Z" fill="#2F8F46" opacity="0.38" />
          <path d="M0 264 Q75 236 145 258 T240 248 V320 H0Z" fill="#246B39" />
          {/* Blooming marigolds */}
          {[[56, 260], [92, 250], [148, 256], [188, 264]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="9" fill="#E8B224" />
          ))}
        </svg>
      );

    case "crow":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="240" height="320" fill="#E8A598" />
          <circle cx="172" cy="126" r="34" fill="#FCE6B4" />
          {/* Tiled school roofs */}
          <polygon points="0,240 74,194 148,240 148,320 0,320" fill="#D94B2B" />
          <polygon points="118,248 186,204 240,242 240,320 118,320" fill="#A63A22" />
          {/* Perched crow */}
          <g transform="translate(114 196)">
            <ellipse cx="0" cy="0" rx="22" ry="15" fill="#231F1B" />
            <circle cx="18" cy="-14" r="11" fill="#231F1B" />
            <polygon points="27,-16 40,-12 27,-8" fill="#E8B224" />
            <circle cx="21" cy="-16" r="2.2" fill="#FAF9F6" />
            <polygon points="-16,2 -36,14 -14,12" fill="#231F1B" />
          </g>
        </svg>
      );

    case "clock":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="240" height="320" fill="#8C2E39" />
          {/* Jaipur arch */}
          <path d="M40 320 V192 Q120 120 200 192 V320 Z" fill="#6D1F29" />
          <path d="M62 320 V200 Q120 146 178 200 V320 Z" fill="#F6E7C8" opacity="0.16" />
          {/* Ornate brass clock set to 4:10 */}
          <circle cx="120" cy="224" r="46" fill="#E8B224" />
          <circle cx="120" cy="224" r="39" fill="#FAF4E6" />
          <line x1="120" y1="224" x2="144" y2="236" stroke="#231F1B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="120" y1="224" x2="144" y2="206" stroke="#D94B2B" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="120" cy="224" r="4" fill="#231F1B" />
        </svg>
      );

    case "map":
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="240" height="320" fill="#C7D7B2" />
          {/* Dotted adventure path */}
          <path d="M36 274 Q92 246 112 204 T192 146" fill="none" stroke="#D94B2B" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
          <circle cx="192" cy="146" r="8" fill="#D94B2B" />
          {/* Compass rose */}
          <g transform="translate(120 226)">
            <circle cx="0" cy="0" r="38" fill="#FAF9F6" opacity="0.82" />
            <polygon points="0,-32 8,0 0,32 -8,0" fill="#25949A" />
            <polygon points="-32,0 0,-8 32,0 0,8" fill="#E8B224" />
            <circle cx="0" cy="0" r="5" fill="#231F1B" />
          </g>
        </svg>
      );

    case "tank":
    default:
      return (
        <svg viewBox="0 0 240 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="240" height="320" fill="#1D5C75" />
          <path d="M0 244 Q80 220 160 244 T240 236 V320 H0Z" fill="#25949A" opacity="0.55" />
          {/* Magnifying glass */}
          <circle cx="116" cy="204" r="38" fill="#FAF4E6" opacity="0.18" stroke="#E8B224" strokeWidth="7" />
          <line x1="144" y1="232" x2="184" y2="272" stroke="#D94B2B" strokeWidth="11" strokeLinecap="round" />
          {/* Little footprints / chappal clues */}
          <ellipse cx="106" cy="202" rx="7" ry="12" fill="#E8B224" transform="rotate(-14 106 202)" />
          <ellipse cx="126" cy="208" rx="7" ry="12" fill="#FAF4E6" transform="rotate(14 126 208)" />
        </svg>
      );
  }
}

// Physical hardcover/paperback book cover with stacked paper fore-edge, spine crease, art-paper grain, and overhead studio sheen.
export default function Cover({ book, className = "" }) {
  return (
    <div className={`relative aspect-[3/4] pr-[5px] pb-[2px] ${className}`}>
      {/* Stacked cream paper fore-edge peeking behind the board */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[5px] right-0 w-[7px] rounded-r-[4px] border-y border-r border-[#D6CBB8] shadow-sm"
        style={{
          background:
            "repeating-linear-gradient(to right, #FAF4E6 0px, #FAF4E6 1.5px, #E4D8C1 1.5px, #E4D8C1 2.5px)",
        }}
      />

      <div
        className="relative h-full w-full overflow-hidden rounded-[4px_9px_9px_4px] shadow-[0_20px_34px_-16px_rgba(35,31,27,0.46),0_4px_10px_-4px_rgba(35,31,27,0.18)] ring-1 ring-black/15"
        style={{ background: book.bg, color: book.fg }}
      >
        {/* Multi-layered storybook artwork */}
        <CoverArt id={book.id} />

        {/* Soft top editorial gradient for crisp title readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background:
              book.fg === "#1C1B18" || book.fg === "#231F1B"
                ? "linear-gradient(to bottom, rgba(255,250,235,0.46), transparent)"
                : "linear-gradient(to bottom, rgba(16,14,12,0.36), transparent)",
          }}
        />

        {/* Overhead studio light sheen across matte art paper */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(128deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 36%, transparent 56%, rgba(18,14,10,0.14) 100%)",
          }}
        />

        {/* Left-side physical spine crease gradient + embossed hinge groove */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/38 via-black/14 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[11px] w-[2px] bg-black/22"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[13px] w-[1.5px] bg-white/30"
        />

        {/* Crisp inner board bevel highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[4px_9px_9px_4px] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_-1px_0_0_rgba(255,255,255,0.16)]"
        />

        {/* Heavy 300gsm textured art-paper grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.075] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2'/></filter><rect width='120' height='120' filter='url(%23g)'/></svg>\")",
          }}
        />

        {/* Editorial title & author printed right on the cover */}
        <div className="relative z-10 flex h-full flex-col justify-between p-4 pl-6">
          <p className="font-display text-[clamp(1rem,1.75vw,1.3rem)] font-semibold leading-[1.14] tracking-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.14)]">
            {book.title}
          </p>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.13em] opacity-90">
              {book.author}
            </p>
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-65" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
