import Logo from "./Logo.jsx";

// Continuous right-to-left breeze leaves entering smoothly from the right edge across the banner
const BREEZE_LEAVES = [
  { left: "96%", top: "14%", size: 17, dur: "14s", delay: "-1.0s", color: "#2E9E44", wide: true },
  { left: "98%", top: "30%", size: 14, dur: "16s", delay: "-4.2s", color: "#43B64F", wide: false },
  { left: "94%", top: "48%", size: 18, dur: "15s", delay: "-7.8s", color: "#8DC63F", wide: true },
  { left: "97%", top: "22%", size: 13, dur: "17.5s", delay: "-11.1s", color: "#37AD4B", wide: false },
  { left: "95%", top: "64%", size: 15, dur: "14.8s", delay: "-2.9s", color: "#268B3A", wide: true },
  { left: "99%", top: "38%", size: 16, dur: "16.8s", delay: "-9.4s", color: "#6BB35A", wide: false },
  { left: "96%", top: "74%", size: 14, dur: "15.6s", delay: "-13.2s", color: "#43B64F", wide: true },
  { left: "94%", top: "18%", size: 15, dur: "18.2s", delay: "-6.1s", color: "#8DC63F", wide: false },
  { left: "98%", top: "56%", size: 13, dur: "13.6s", delay: "-10.3s", color: "#2E9E44", wide: true },
  { left: "95%", top: "42%", size: 16, dur: "17.0s", delay: "-14.7s", color: "#37AD4B", wide: false },
];

// 3 distinct artistic gouache-streak clouds sharing one cycle duration with uneven phase offsets
// so they feel organically scattered and never catch up or crowd together.
const PAINT_CLOUDS = [
  { shape: "cirrus", top: "8%", width: 270, height: 68, dur: "44s", delay: "-4s", opacity: 0.78 },
  { shape: "cumulus", top: "54%", width: 240, height: 86, dur: "44s", delay: "-18s", opacity: 0.84 },
  { shape: "wisp", top: "24%", width: 210, height: 64, dur: "44s", delay: "-32s", opacity: 0.66 },
];

function CloudBrush({ shape }) {
  if (shape === "cirrus") {
    return (
      <>
        <ellipse cx="152" cy="36" rx="108" ry="11" fill="rgb(var(--c-pearl))" fillOpacity="0.72" />
        <ellipse cx="116" cy="28" rx="64" ry="13" fill="rgb(var(--c-pearl))" fillOpacity="0.86" />
        <ellipse cx="212" cy="40" rx="58" ry="6" fill="rgb(var(--c-pearl))" fillOpacity="0.5" />
        <ellipse cx="64" cy="40" rx="48" ry="6" fill="rgb(var(--c-pearl))" fillOpacity="0.45" />
      </>
    );
  }
  if (shape === "cumulus") {
    return (
      <>
        <ellipse cx="136" cy="54" rx="84" ry="16" fill="rgb(var(--c-pearl))" fillOpacity="0.76" />
        <ellipse cx="112" cy="38" rx="48" ry="22" fill="rgb(var(--c-pearl))" fillOpacity="0.9" />
        <ellipse cx="158" cy="44" rx="42" ry="17" fill="rgb(var(--c-pearl))" fillOpacity="0.82" />
        <ellipse cx="196" cy="58" rx="52" ry="8" fill="rgb(var(--c-pearl))" fillOpacity="0.52" />
        <ellipse cx="74" cy="56" rx="40" ry="9" fill="rgb(var(--c-pearl))" fillOpacity="0.48" />
      </>
    );
  }
  return (
    <>
      <ellipse cx="132" cy="34" rx="78" ry="12" transform="rotate(-3 132 34)" fill="rgb(var(--c-pearl))" fillOpacity="0.74" />
      <ellipse cx="164" cy="28" rx="46" ry="14" fill="rgb(var(--c-pearl))" fillOpacity="0.84" />
      <ellipse cx="82" cy="40" rx="54" ry="7" fill="rgb(var(--c-pearl))" fillOpacity="0.5" />
    </>
  );
}

// One seamless 1440px tile of emulsion waves & droplets (duplicated at x=0 and x=1440 for infinite breeze flow)
function EmulsionTile({ offsetX = 0 }) {
  return (
    <g transform={`translate(${offsetX} 0)`}>
      {/* Upper tinted fluid wave dipping softly into pearl */}
      <path
        d="M0,0 L1440,0 L1440,48 C1300,76 1140,20 960,54 C770,90 600,24 420,56 C250,86 120,24 0,48 Z"
        fill="rgb(var(--c-tint-canopy))"
        fillOpacity="0.82"
      />
      {/* Lower pearl fluid wave rising softly into the tint */}
      <path
        d="M0,120 L1440,120 L1440,68 C1270,36 1110,96 930,62 C740,26 550,94 350,58 C190,30 95,84 0,68 Z"
        fill="rgb(var(--c-pearl))"
        fillOpacity="0.88"
      />
      {/* Suspended tinted droplets in the pearl layer */}
      <ellipse cx="145" cy="76" rx="52" ry="12" fill="rgb(var(--c-tint-canopy))" fillOpacity="0.54" />
      <ellipse cx="395" cy="82" rx="70" ry="14" fill="rgb(var(--c-tint-canopy))" fillOpacity="0.46" />
      <ellipse cx="700" cy="74" rx="60" ry="13" fill="rgb(var(--c-tint-canopy))" fillOpacity="0.52" />
      <ellipse cx="1030" cy="80" rx="74" ry="14" fill="rgb(var(--c-tint-canopy))" fillOpacity="0.46" />
      <ellipse cx="1320" cy="72" rx="50" ry="12" fill="rgb(var(--c-tint-canopy))" fillOpacity="0.52" />

      {/* Suspended pearl droplets rising into the upper tinted layer */}
      <ellipse cx="265" cy="40" rx="58" ry="12" fill="rgb(var(--c-pearl))" fillOpacity="0.62" />
      <ellipse cx="545" cy="36" rx="52" ry="11" fill="rgb(var(--c-pearl))" fillOpacity="0.58" />
      <ellipse cx="855" cy="42" rx="66" ry="13" fill="rgb(var(--c-pearl))" fillOpacity="0.6" />
      <ellipse cx="1185" cy="34" rx="56" ry="12" fill="rgb(var(--c-pearl))" fillOpacity="0.58" />
    </g>
  );
}

export default function TopBanner() {
  return (
    <section
      aria-label="Pebble Tree cloud banner"
      className="relative overflow-hidden bg-tint-canopy pt-3 sm:pt-4"
    >
      {/* Sleek, matte tinted banner canvas with painted blur-streak clouds & right-to-left breeze */}
      <div className="relative flex items-center justify-center overflow-hidden py-2.5 sm:py-3.5 lg:py-4">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Shared directional paint-streak blur filter for dreamy wind-brushed clouds */}
          <svg width="0" height="0" className="absolute">
            <defs>
              <filter id="cloud-paint-streak" x="-25%" y="-35%" width="150%" height="170%">
                <feGaussianBlur stdDeviation="9 2.6" />
              </filter>
            </defs>
          </svg>

          {/* Painted blur-streak clouds gliding smoothly right to left without crowding */}
          {PAINT_CLOUDS.map((c, i) => (
            <svg
              key={i}
              viewBox="0 0 280 90"
              width={c.width}
              height={c.height}
              style={{
                left: "92%",
                top: c.top,
                opacity: c.opacity,
                "--dur": c.dur,
                "--delay": c.delay,
              }}
              className="animate-cloud-breeze absolute"
            >
              <g filter="url(#cloud-paint-streak)">
                <CloudBrush shape={c.shape} />
              </g>
            </svg>
          ))}

          {/* Subtle flowing wind-breeze ribbons moving right to left */}
          <svg
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <path
              d="M1440 66 C1180 34, 920 102, 660 78 C420 56, 200 112, 0 84"
              stroke="rgb(var(--c-pearl) / 0.85)"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-breeze-stream"
              style={{ "--dur": "11s", "--delay": "-2s" }}
            />
            <path
              d="M1440 152 C1180 120, 920 186, 660 158 C420 132, 200 190, 0 162"
              stroke="rgb(var(--c-sand) / 0.6)"
              strokeWidth="1.75"
              strokeLinecap="round"
              className="animate-breeze-stream"
              style={{ "--dur": "13.5s", "--delay": "-6.5s" }}
            />
            <path
              d="M1440 214 C1180 190, 920 236, 660 212 C420 190, 200 230, 0 206"
              stroke="rgb(var(--c-pearl) / 0.7)"
              strokeWidth="1.75"
              strokeLinecap="round"
              className="animate-breeze-stream"
              style={{ "--dur": "15s", "--delay": "-9s" }}
            />
          </svg>

          {/* Smooth right-to-left drifting leaves */}
          {BREEZE_LEAVES.map((leaf, i) => (
            <svg
              key={i}
              viewBox="0 0 24 14"
              width={leaf.size}
              height={Math.round(leaf.size * 0.6)}
              style={{
                left: leaf.left,
                top: leaf.top,
                "--dur": leaf.dur,
                "--delay": leaf.delay,
              }}
              className={`absolute ${
                leaf.wide ? "animate-leaf-breeze-wide" : "animate-leaf-breeze"
              }`}
            >
              <path
                d="M1 7 C6 1, 16 1, 23 7 C16 13, 6 13, 1 7 Z"
                fill={leaf.color}
                opacity="0.88"
              />
              <path
                d="M3 7 Q12 6.5 21 7"
                stroke="#FAF8F4"
                strokeWidth="0.9"
                strokeOpacity="0.45"
                fill="none"
              />
            </svg>
          ))}
        </div>

        {/* Centered Pebble Tree emblem sized to coexist cleanly above the Hero */}
        <div className="relative z-10 mx-auto flex max-w-[1380px] items-center justify-center px-5 sm:px-8">
          <Logo animate="idle" lively className="h-40 w-auto sm:h-44 lg:h-48" />
        </div>
      </div>

      {/* Moving oil-and-water emulsion layer gliding right-to-left with the breeze */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-4 h-14 w-full overflow-hidden sm:h-[72px]"
        style={{
          background:
            "linear-gradient(to bottom, rgb(var(--c-tint-canopy) / 1) 0%, rgb(var(--c-tint-canopy) / 0.55) 42%, rgb(var(--c-tint-canopy) / 0.14) 76%, rgb(var(--c-tint-canopy) / 0) 100%)",
        }}
      >
        {/* Primary breeze-flowing blurred emulsion layer (200% seamless tile) */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="animate-emulsion-flow absolute inset-y-0 left-0 h-full w-[200%]"
          style={{ "--dur": "24s" }}
        >
          <defs>
            <filter id="emulsion-soft" x="-2%" y="-25%" width="104%" height="150%">
              <feGaussianBlur stdDeviation="8 3.5" />
            </filter>
          </defs>
          <g filter="url(#emulsion-soft)">
            <EmulsionTile offsetX={0} />
            <EmulsionTile offsetX={1440} />
          </g>
        </svg>

        {/* Secondary slower parallax emulsion drift for liquid depth */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="animate-emulsion-flow absolute inset-y-0 left-0 h-full w-[200%] opacity-60"
          style={{ "--dur": "38s", "--delay": "-14s" }}
        >
          <defs>
            <filter id="emulsion-soft-2" x="-2%" y="-25%" width="104%" height="150%">
              <feGaussianBlur stdDeviation="12 4" />
            </filter>
          </defs>
          <g filter="url(#emulsion-soft-2)">
            <EmulsionTile offsetX={0} />
            <EmulsionTile offsetX={1440} />
          </g>
        </svg>

        {/* Soft feathered fade-out at the bottom edge so the flowy backdrop shines through seamlessly */}
        <div
          className="absolute inset-x-0 bottom-0 h-3"
          style={{
            background:
              "linear-gradient(to bottom, rgb(var(--c-pearl) / 0) 0%, rgb(var(--c-pearl) / 0.78) 100%)",
          }}
        />
      </div>
    </section>
  );
}
