const ITEMS = [
  { text: "Screen-free bedtime adventures", dot: "#C69738" },
  { text: "100% screen-free picture books", dot: "#1E3529" },
  { text: "Origami, colouring and classic tales", dot: "#B6543A" },
  { text: "50+ illustrated Indian stories", dot: "#386E73" },
  { text: "Soy-ink printed in Mumbai", dot: "#C69738" },
  { text: "Free pan-India shipping from ₹499", dot: "#1E3529" },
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
