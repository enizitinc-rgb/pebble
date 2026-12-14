import { useId, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";

const TOP_PEBBLES = [
  { char: "P", cx: 56, cy: 205, rx: 38, ry: 28, rot: -8, fill: "#8DC63F", shade: "#72A82C" },
  { char: "E", cx: 116, cy: 200, rx: 35, ry: 29, rot: 4, fill: "#E52521", shade: "#BE1915" },
  { char: "B", cx: 178, cy: 201, rx: 37, ry: 28, rot: -5, fill: "#2F9B4E", shade: "#227A3B" },
  { char: "B", cx: 240, cy: 203, rx: 35, ry: 27, rot: 5, fill: "#F37021", shade: "#D25510" },
  { char: "L", cx: 298, cy: 202, rx: 35, ry: 28, rot: -6, fill: "#7A3A8C", shade: "#5B266B" },
  { char: "E", cx: 356, cy: 199, rx: 36, ry: 30, rot: 12, fill: "#1EB1C2", shade: "#158B99" },
];

const BOTTOM_PEBBLES = [
  { char: "T", cx: 103, cy: 262, rx: 36, ry: 32, rot: -12, fill: "#1D9EAE", shade: "#147A88" },
  { char: "R", cx: 165, cy: 258, rx: 33, ry: 35, rot: -8, fill: "#EE6C22", shade: "#C95111" },
  { char: "E", cx: 231, cy: 256, rx: 35, ry: 33, rot: 6, fill: "#F5C223", shade: "#D5A011" },
  { char: "E", cx: 302, cy: 260, rx: 41, ry: 30, rot: -14, fill: "#849233", shade: "#677322" },
];

const LEAF_GREENS = ["#2E9E44", "#37AD4B", "#268B3A", "#43B64F", "#2C9440"];

// Deterministically build an airy, lush dome of ~96 pointed leaves matching the original logo canopy.
function buildCanopyLeaves() {
  const leaves = [];
  const rings = [
    { rX: 112, rY: 96, count: 24, aStart: -195, aEnd: 15, ring: 3 },
    { rX: 90, rY: 78, count: 22, aStart: -192, aEnd: 12, ring: 2 },
    { rX: 68, rY: 59, count: 18, aStart: -188, aEnd: 8, ring: 1 },
    { rX: 46, rY: 40, count: 14, aStart: -185, aEnd: 5, ring: 0 },
    { rX: 22, rY: 20, count: 7, aStart: -180, aEnd: 0, ring: 0 },
  ];

  const cx = 208;
  const cy = 122;

  rings.forEach(({ rX, rY, count, aStart, aEnd, ring }, ri) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      // Deterministic organic jitter so leaves feel hand-illustrated
      const jitter = Math.sin((i + 1) * 12.9898 + ri * 78.233) * 0.5;
      const deg = aStart + t * (aEnd - aStart) + jitter * 7;
      const rad = (deg * Math.PI) / 180;
      const radialJit = 1 + Math.cos(i * 4.3 + ri * 2.1) * 0.08;

      const x = cx + Math.cos(rad) * rX * radialJit;
      const y = cy + Math.sin(rad) * rY * radialJit;

      // Skip the narrow trunk gap at bottom-center
      if (y > 116 && Math.abs(x - cx) < 42) continue;

      const angle = deg + 90 + jitter * 36;
      const scale = 0.85 + ((i * 7 + ri * 3) % 5) * 0.08;
      const fill = LEAF_GREENS[(i + ri * 2) % LEAF_GREENS.length];
      const cluster = x < 172 ? 0 : x > 244 ? 2 : 1;

      leaves.push({ x, y, angle, scale, fill, ring, cluster });
    }
  });

  return leaves;
}

const CANOPY_LEAVES = buildCanopyLeaves();

const SHEDDING_LEAVES = [
  { x: 138, y: 74, scale: 1.04, fill: "#2E9E44", cls: "animate-canopy-shed-left", dur: "7.2s", delay: "-0.6s" },
  { x: 162, y: 46, scale: 0.94, fill: "#43B64F", cls: "animate-canopy-shed-left-high", dur: "8.6s", delay: "-2.4s" },
  { x: 118, y: 108, scale: 1.0, fill: "#8DC63F", cls: "animate-canopy-shed-left", dur: "6.8s", delay: "-4.1s" },
  { x: 205, y: 36, scale: 0.92, fill: "#37AD4B", cls: "animate-canopy-shed-left-high", dur: "9.2s", delay: "-5.8s" },
  { x: 152, y: 122, scale: 0.88, fill: "#268B3A", cls: "animate-canopy-shed-left", dur: "7.8s", delay: "-1.9s" },
  { x: 256, y: 66, scale: 0.96, fill: "#43B64F", cls: "animate-canopy-shed-left-high", dur: "8.4s", delay: "-6.7s" },
  { x: 282, y: 92, scale: 0.94, fill: "#2E9E44", cls: "animate-canopy-shed-left", dur: "8.0s", delay: "-3.2s" },
  { x: 244, y: 112, scale: 0.86, fill: "#8DC63F", cls: "animate-canopy-shed-left", dur: "7.4s", delay: "-5.1s" },
];

function Pebble({ p, index, intro, reduced, lively, clipPrefix }) {
  const clipId = `${clipPrefix}-p-${index}`;
  return (
    <motion.g
      initial={
        intro && !reduced
          ? { opacity: 0, y: -38, scale: 0.72 }
          : false
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={reduced ? undefined : { y: -3, scale: 1.04 }}
      transition={
        intro && !reduced
          ? {
              type: "spring",
              stiffness: 260,
              damping: 17,
              mass: 0.75,
              delay: 0.04 + index * 0.038,
            }
          : { type: "spring", stiffness: 320, damping: 20 }
      }
      style={{ transformOrigin: `${p.cx}px ${p.cy}px` }}
    >
      <g
        className={lively && !reduced ? "animate-pebble-bob" : undefined}
        style={lively && !reduced ? { "--delay": `${(index * 0.24).toFixed(2)}s` } : undefined}
      >
        <g transform={`translate(${p.cx} ${p.cy}) rotate(${p.rot})`}>
        <defs>
          <clipPath id={clipId}>
            <ellipse cx="0" cy="0" rx={p.rx} ry={p.ry} />
          </clipPath>
        </defs>

        {/* Soft warm contact shadow beneath each pebble */}
        <ellipse
          cx="1.5"
          cy="3.5"
          rx={p.rx}
          ry={p.ry}
          fill="#231F1B"
          opacity="0.1"
        />

        {/* Pebble body */}
        <ellipse cx="0" cy="0" rx={p.rx} ry={p.ry} fill={p.fill} />

        {/* Tactile 3D lower-right crescent shade */}
        <g clipPath={`url(#${clipId})`}>
          <ellipse
            cx={p.rx * 0.14}
            cy={p.ry * 0.34}
            rx={p.rx * 1.06}
            ry={p.ry * 0.94}
            fill={p.shade}
          />
          <ellipse
            cx={-p.rx * 0.1}
            cy={-p.ry * 0.18}
            rx={p.rx * 0.96}
            ry={p.ry * 0.86}
            fill={p.fill}
          />
        </g>

        {/* Glossy top-left river-stone highlight arc */}
        <path
          d={`M ${-p.rx * 0.74} ${p.ry * 0.18} A ${p.rx * 0.82} ${p.ry * 0.82} 0 0 1 ${-p.rx * 0.28} ${-p.ry * 0.72}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.58"
        />

        {/* Crisp hand-lettered white uppercase letter */}
        <text
          x="0"
          y="2"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#FAF9F6"
          fontSize="40"
          fontWeight="700"
          style={{
            fontFamily: "'Fredoka', 'Plus Jakarta Sans', ui-rounded, system-ui, sans-serif",
            paintOrder: "stroke",
          }}
        >
          {p.char}
        </text>
        </g>
      </g>
    </motion.g>
  );
}

export default function Logo({ animate = "idle", lively = false, className = "" }) {
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const isIntro = animate === "intro";

  const clusters = useMemo(() => {
    return [0, 1, 2].map((c) => CANOPY_LEAVES.filter((l) => l.cluster === c));
  }, []);

  const swayConfigs = lively
    ? [
        { origin: "160px 128px", range: [-3.4, 3.0, -3.4], dur: 4.2 },
        { origin: "208px 110px", range: [-2.6, 3.2, -2.6], dur: 3.7 },
        { origin: "256px 128px", range: [3.2, -2.8, 3.2], dur: 4.6 },
      ]
    : [
        { origin: "160px 128px", range: [-1.4, 1.2, -1.4], dur: 6.2 },
        { origin: "208px 110px", range: [-1.1, 1.3, -1.1], dur: 5.4 },
        { origin: "256px 128px", range: [1.3, -1.2, 1.3], dur: 6.8 },
      ];

  return (
    <motion.svg
      viewBox="0 0 416 312"
      className={`overflow-visible select-none ${className}`}
      role="img"
      aria-label="Pebble Tree"
      whileHover={!isIntro && !reduced ? { scale: 1.03 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      {/* Tree trunk & organic finger branches rising from behind the pebbles */}
      <motion.g
        initial={isIntro && !reduced ? { scaleY: 0, opacity: 0 } : false}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 18,
          delay: isIntro ? 0.2 : 0,
        }}
        style={{ transformOrigin: "208px 218px" }}
      >
        <path
          d="
            M 193 224
            C 196 196, 198 168, 194 146
            C 180 144, 164 145, 146 151
            C 141 153, 138 148, 143 144
            C 155 136, 166 132, 174 130
            C 156 127, 138 126, 128 124
            C 123 123, 124 117, 130 117
            C 144 116, 160 118, 174 121
            C 162 110, 149 98, 142 90
            C 138 85, 144 80, 149 85
            C 161 95, 174 106, 186 117
            C 182 103, 178 90, 175 81
            C 173 75, 180 73, 184 79
            C 191 92, 198 106, 205 123
            C 212 105, 222 90, 232 78
            C 236 73, 243 77, 239 83
            C 231 94, 224 105, 220 118
            C 234 107, 250 96, 264 87
            C 269 83, 274 89, 268 94
            C 256 104, 243 113, 233 122
            C 249 120, 265 119, 279 121
            C 285 122, 284 129, 278 129
            C 263 130, 249 131, 238 134
            C 248 139, 260 145, 269 151
            C 274 155, 269 161, 263 157
            C 251 149, 237 144, 223 145
            C 217 166, 219 196, 224 224
            Z
          "
          fill="#6E4B23"
        />
        {/* Subtle lighter wood highlight along trunk curve */}
        <path
          d="M 200 210 C 203 182, 204 158, 200 140"
          fill="none"
          stroke="#885E2F"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </motion.g>

      {/* Lush green leaf canopy in 3 gently swaying breeze clusters */}
      {clusters.map((groupLeaves, ci) => {
        const sway = swayConfigs[ci];
        return (
          <motion.g
            key={ci}
            animate={
              !reduced
                ? { rotate: sway.range }
                : undefined
            }
            transition={{
              duration: sway.dur,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: sway.origin }}
          >
            {groupLeaves.map((leaf, li) => (
              <motion.g
                key={`${ci}-${li}`}
                initial={
                  isIntro && !reduced
                    ? { scale: 0, opacity: 0 }
                    : false
                }
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 16,
                  delay: isIntro ? 0.34 + leaf.ring * 0.06 + (li % 6) * 0.02 : 0,
                }}
                style={{ transformOrigin: `${leaf.x}px ${leaf.y}px` }}
              >
                <g transform={`translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.angle.toFixed(1)}) scale(${leaf.scale.toFixed(2)})`}>
                  <path
                    d="M 0 -8.5 C 5.5 -4.5, 5.5 4.5, 0 8.5 C -5.5 4.5, -5.5 -4.5, 0 -8.5 Z"
                    fill={leaf.fill}
                  />
                  <line
                    x1="0"
                    y1="-5.5"
                    x2="0"
                    y2="5.5"
                    stroke="#A6E3A1"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    opacity="0.45"
                  />
                </g>
              </motion.g>
            ))}
          </motion.g>
        );
      })}

      {/* Leaves detaching right out of the canopy on a gentle breeze */}
      {lively && !reduced && (
        <g aria-hidden="true">
          {SHEDDING_LEAVES.map((leaf, i) => (
            <g key={`shed-${i}`} transform={`translate(${leaf.x} ${leaf.y})`}>
              <g
                className={leaf.cls}
                style={{ "--dur": leaf.dur, "--delay": leaf.delay }}
              >
                <g transform={`scale(${leaf.scale})`}>
                  <path
                    d="M 0 -8.5 C 5.5 -4.5, 5.5 4.5, 0 8.5 C -5.5 4.5, -5.5 -4.5, 0 -8.5 Z"
                    fill={leaf.fill}
                  />
                  <line
                    x1="0"
                    y1="-5.5"
                    x2="0"
                    y2="5.5"
                    stroke="#A6E3A1"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                </g>
              </g>
            </g>
          ))}
        </g>
      )}

      {/* Bottom row pebbles (T R E E) rendered slightly behind top row overlap */}
      {BOTTOM_PEBBLES.map((p, i) => (
        <Pebble
          key={`bot-${i}`}
          p={p}
          index={TOP_PEBBLES.length + i}
          intro={isIntro}
          reduced={reduced}
          lively={lively}
          clipPrefix={uid}
        />
      ))}

      {/* Top row pebbles (P E B B L E) */}
      {TOP_PEBBLES.map((p, i) => (
        <Pebble
          key={`top-${i}`}
          p={p}
          index={i}
          intro={isIntro}
          reduced={reduced}
          lively={lively}
          clipPrefix={uid}
        />
      ))}
    </motion.svg>
  );
}
