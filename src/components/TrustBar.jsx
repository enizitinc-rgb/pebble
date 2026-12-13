import { motion } from "motion/react";
import {
  ArrowsCounterClockwise,
  DeviceTabletSpeaker,
  Leaf,
  Package,
} from "@phosphor-icons/react";
import { EASE } from "../lib/motion.js";

const ITEMS = [
  {
    Icon: Package,
    title: "Pan-India delivery",
    desc: "Free shipping ₹499+ to every serviceable PIN code.",
    badgeBg: "bg-[#ECF7EF] text-canopy",
  },
  {
    Icon: ArrowsCounterClockwise,
    title: "7-day replacement or refund",
    desc: "Damaged in transit or not quite right? Tell us within 7 days.",
    badgeBg: "bg-[#FEF6DC] text-[#A87606]",
  },
  {
    Icon: Leaf,
    title: "Non-toxic, child-safe print",
    desc: "Soy-based inks, thick matte paper, and rounded corners.",
    badgeBg: "bg-[#FDEEE9] text-coral",
  },
  {
    Icon: DeviceTabletSpeaker,
    title: "Instant eBook access",
    desc: "Start reading on tablet or phone seconds after checkout.",
    badgeBg: "bg-[#E9F6F7] text-teal",
  },
];

export default function TrustBar() {
  return (
    <section id="trust" className="bg-pearl py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ITEMS.map(({ Icon, title, desc, badgeBg }) => (
            <li
              key={title}
              className="flex flex-col gap-3.5 rounded-2xl border border-[#231F1B]/[0.08] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-20px_rgba(35,31,27,0.16)]"
            >
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${badgeBg}`}
                aria-hidden="true"
              >
                <Icon size={22} weight="duotone" />
              </span>
              <div>
                <h3 className="font-display text-base font-medium leading-snug text-espresso">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-soft">{desc}</p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
