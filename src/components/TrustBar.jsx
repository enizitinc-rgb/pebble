import { motion, useReducedMotion } from "motion/react";
import {
  ArrowsCounterClockwise,
  BookOpenText,
  Leaf,
  Package,
} from "@phosphor-icons/react";
import { EASE } from "../lib/motion.js";

const ITEMS = [
  {
    num: "01",
    Icon: Package,
    title: "Pan-India delivery",
    desc: "Free shipping from ₹499 to every serviceable PIN code",
    badge: "bg-tint-canopy text-canopy",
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
  const reduced = useReducedMotion();

  return (
    <section
      id="trust"
      className="relative overflow-hidden bg-mint/82 py-16 sm:py-20"
      aria-label="Publishing and delivery standards"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-sb-drift absolute -left-20 top-0 h-72 w-72 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--c-pearl) / 0.9) 0%, rgb(var(--c-pearl) / 0) 70%)",
          }}
        />
        <div
          className="animate-sb-drift-reverse absolute -right-16 bottom-0 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--c-sand) / 0.75) 0%, rgb(var(--c-sand) / 0) 70%)",
          }}
        />
      </div>
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ num, Icon, title, desc, badge }, idx) => (
            <motion.li
              key={title}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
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
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
