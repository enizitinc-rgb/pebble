const ITEMS = [
  { text: "Screen-free bedtime adventures", dot: "rgb(var(--c-mango))" },
  { text: "100% screen-free picture books", dot: "rgb(var(--c-canopy))" },
  { text: "Origami, colouring and classic tales", dot: "rgb(var(--c-coral))" },
  { text: "50+ illustrated Indian stories", dot: "rgb(var(--c-teal))" },
  { text: "Soy-ink printed in Mumbai", dot: "rgb(var(--c-mango))" },
  { text: "Free pan-India shipping from ₹499", dot: "rgb(var(--c-canopy))" },
];

export default function MarqueeRibbon() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="overflow-hidden border-y border-ink/10 bg-linen py-3.5"
      aria-label="Pebble Tree publishing highlights"
    >
      <div className="animate-pebble-marquee flex items-center gap-10">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="inline-flex shrink-0 items-center gap-3 text-sm font-medium text-espresso/85"
          >
            <span
              className="h-2.5 w-3.5 rounded-[55%_45%_50%_50%/50%_55%_45%_50%]"
              style={{ backgroundColor: item.dot }}
              aria-hidden="true"
            />
            <span>{item.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
