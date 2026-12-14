// Gentle organic wave divider to replace flat horizontal section breaks.
export default function WaveDivider({
  fill = "#F6F1E7",
  bg = "transparent",
  flip = false,
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden leading-none"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 ${flip ? "rotate-180" : ""}`}
      >
        <path
          d="M0,36 C240,74 480,2 720,34 C960,66 1200,8 1440,38 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

