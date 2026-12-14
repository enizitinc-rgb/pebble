// Asymmetric organic storybook paper-cut wave divider with light layered shading.
const VARIANTS = [
  {
    // Back translucent ridge (gentle offset swell)
    back: "M0,44 C190,14 390,62 640,28 C890,-4 1140,56 1440,22 L1440,84 L0,84 Z",
    // Subtle soft shadow rim tucked just behind the main crest
    shade: "M0,52 C170,74 360,18 610,42 C860,66 1080,10 1280,36 C1360,46 1410,42 1440,36 L1440,84 L0,84 Z",
    // Main asymmetric front wave
    front: "M0,56 C170,78 360,22 610,46 C860,70 1080,14 1280,40 C1360,50 1410,46 1440,40 L1440,84 L0,84 Z",
    edge: "M0,56 C170,78 360,22 610,46 C860,70 1080,14 1280,40 C1360,50 1410,46 1440,40",
  },
  {
    back: "M0,30 C240,66 470,10 760,44 C1010,72 1230,18 1440,46 L1440,84 L0,84 Z",
    shade: "M0,40 C210,14 430,68 720,38 C980,12 1190,66 1440,34 L1440,84 L0,84 Z",
    front: "M0,44 C210,18 430,72 720,42 C980,16 1190,70 1440,38 L1440,84 L0,84 Z",
    edge: "M0,44 C210,18 430,72 720,42 C980,16 1190,70 1440,38",
  },
  {
    back: "M0,48 C280,16 520,58 820,24 C1080,-2 1260,52 1440,30 L1440,84 L0,84 Z",
    shade: "M0,34 C160,58 340,60 560,34 C790,8 1030,68 1260,44 C1350,34 1405,40 1440,46 L1440,84 L0,84 Z",
    front: "M0,38 C160,62 340,64 560,38 C790,12 1030,72 1260,48 C1350,38 1405,44 1440,50 L1440,84 L0,84 Z",
    edge: "M0,38 C160,62 340,64 560,38 C790,12 1030,72 1260,48 C1350,38 1405,44 1440,50",
  },
];

export default function WaveDivider({
  fill = "#F6F1E7",
  bg = "transparent",
  flip = false,
  variant = 0,
}) {
  const v = VARIANTS[variant % VARIANTS.length];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden leading-none"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-14 ${flip ? "-scale-x-100" : ""}`}
      >
        {/* Soft translucent background ridge for depth */}
        <path d={v.back} fill={fill} fillOpacity="0.34" />
        {/* Delicate paper-edge shadow tucked behind the main wave */}
        <path d={v.shade} fill="rgb(var(--c-ink) / 0.045)" />
        {/* Primary asymmetric wave */}
        <path d={v.front} fill={fill} />
        {/* Subtle hairline highlight/contour along the cut edge */}
        <path
          d={v.edge}
          fill="none"
          stroke="rgb(var(--c-ink) / 0.06)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
