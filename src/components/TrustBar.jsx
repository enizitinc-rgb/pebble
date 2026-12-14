import {
  ArrowsCounterClockwise,
  BookOpenText,
  Leaf,
  Package,
} from "@phosphor-icons/react";

const ITEMS = [
  {
    num: "01",
    Icon: Package,
    title: "Pan-India delivery",
    desc: "Free shipping from ₹499 to every serviceable PIN code",
    badge: "bg-[#EAEFE9] text-canopy",
  },
  {
    num: "02",
    Icon: ArrowsCounterClockwise,
    title: "7-day replacement or refund",
    desc: "Damaged in transit or not the right stage? Tell us within 7 days",
    badge: "bg-[#F7EDD4] text-[#8F6512]",
  },
  {
    num: "03",
    Icon: Leaf,
    title: "Non-toxic, child-safe print",
    desc: "Soy-based inks, thick matte paper, and rounded corners",
    badge: "bg-[#F5E5DF] text-[#9E4229]",
  },
  {
    num: "04",
    Icon: BookOpenText,
    title: "50+ curated titles",
    desc: "Picture books, origami, colouring sets, and classic tales for ages 2–7+",
    badge: "bg-[#E3EFF0] text-[#285B60]",
  },
];

export default function TrustBar() {
  return (
    <section
      id="trust"
      className="bg-linen py-16 sm:py-20"
      aria-label="Publishing and delivery standards"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ num, Icon, title, desc, badge }) => (
            <li
              key={title}
              className="group rounded-2xl border border-ink/10 bg-pearl p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-canopy/25 hover:shadow-[0_12px_24px_-14px_rgba(31,27,22,0.14)]"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-[48%_52%_46%_54%/52%_48%_52%_48%] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 ${badge}`}
                  aria-hidden="true"
                >
                  <Icon size={18} weight="regular" />
                </span>
                <span className="font-mono text-[11px] tabular-nums text-muted">{num}</span>
              </div>
              <h3 className="mt-4 font-display text-base font-medium text-espresso">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-soft">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
