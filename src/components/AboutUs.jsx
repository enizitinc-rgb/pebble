import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, BookBookmark, Compass, Leaf, PaintBrush } from "@phosphor-icons/react";
import { EASE } from "../lib/motion.js";

const PILLARS = [
  {
    num: "01",
    label: "Early learning",
    desc: "Non-glare child-safe paper, large readable fonts, and durable binding built for reading confidence.",
    bar: "bg-canopy",
    Icon: BookBookmark,
  },
  {
    num: "02",
    label: "Tactile craft",
    desc: "From 2+ sensory firsts and alphabet tracing to 6+ origami paper folding and puzzles kids love to finish.",
    bar: "bg-mango",
    Icon: Compass,
  },
  {
    num: "03",
    label: "Classic tales",
    desc: "Illustrated editions of Alice in Wonderland, Peter Pan, and Jungle Book beside zoo colouring sets.",
    bar: "bg-teal",
    Icon: PaintBrush,
  },
  {
    num: "04",
    label: "Screen-free",
    desc: "Crafted to nurture creativity, fine motor skills, neural pathways, and focused young minds.",
    bar: "bg-coral",
    Icon: Leaf,
  },
];

const IMPACT = [
  { value: "50+", label: "Curated titles" },
  { value: "100%", label: "Screen-free" },
  { value: "2–7+", label: "Reading ages" },
];

export default function AboutUs() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="bg-pearl/80 py-16 sm:py-24"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Centered two-tone header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-3 font-mono text-xs text-muted">
            <span className="tabular-nums">03</span>
            <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
            <span>Our press</span>
          </p>
          <h2
            id="about-title"
            className="mt-3 font-display text-4xl font-normal tracking-[-0.02em] text-espresso sm:text-5xl"
          >
            About <span className="text-muted">Us</span>
          </h2>
          <p className="mt-4 text-base leading-6 text-soft">
            Screen-free picture books, colouring sets, activity books, and storybooks for ages two to seven. Published in Mumbai by Coact Imprints Pvt. Ltd.
          </p>
        </div>

        {/* Asymmetric 2-column bento layout in unified warm-paper Pebble Tree palette */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left column: statement card + 4-quadrant Pebble Tree pillar framework */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-ink/10 bg-linen p-7 sm:p-8">
              <p className="font-display text-2xl font-normal leading-snug tracking-[-0.015em] text-espresso sm:text-3xl">
                Books built for small hands,{" "}
                <span className="text-muted">
                  tactile learning, and screen-free imagination
                </span>
              </p>
            </div>

            {/* Warm paper 2x2 quadrant */}
            <div className="flex-1 rounded-2xl border border-ink/10 bg-linen p-5 sm:p-6">
              <div className="grid h-full grid-cols-1 gap-3.5 sm:grid-cols-2">
                {PILLARS.map(({ num, label, desc, bar, Icon }, idx) => (
                  <motion.div
                    key={label}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-ink/10 bg-pearl p-4 transition-colors duration-150 hover:border-ink/20"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[3px] ${bar}`}
                    />
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-display text-base font-medium text-espresso">
                        {label}
                      </span>
                      <Icon size={16} weight="regular" className="text-muted" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-soft">
                      {desc}
                    </p>
                    <span className="mt-3 font-mono text-[10px] tabular-nums text-muted">
                      {num}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: 2 warm highlight cards + narrative card + 3 impact metrics */}
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex min-h-[176px] flex-col justify-between rounded-2xl border border-canopy/20 bg-tint-canopy p-5 text-espresso"
              >
                <span className="inline-flex w-fit rounded-md border border-canopy/20 bg-pearl/80 px-2.5 py-1 font-mono text-[11px] text-canopy">
                  Published in Mumbai
                </span>
                <div>
                  <h3 className="font-display text-lg font-normal text-espresso">
                    Coact Imprints Pvt. Ltd.
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-soft">
                    Non-glare child-safe paper, soy-based inks, and heavy durable binding.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
                className="flex min-h-[176px] flex-col justify-between rounded-2xl border border-ink/10 bg-sand p-5 text-espresso"
              >
                <span className="inline-flex w-fit rounded-md border border-ink/15 bg-pearl/70 px-2.5 py-1 font-mono text-[11px] text-soft">
                  Storybook classics
                </span>
                <div>
                  <h3 className="font-display text-lg font-normal text-espresso">
                    Timeless Tales &amp; Art
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-soft">
                    Alice in Wonderland, Peter Pan, Jungle Book, origami, and zoo colouring sets.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Narrative card */}
            <div className="rounded-2xl border border-ink/10 bg-linen p-6">
              <p className="text-sm leading-6 text-soft">
                Every Pebble Tree book is thoughtfully crafted with non-glare child-safe paper, large readable fonts, and durable binding. From 2+ sensory firsts and alphabet tracing to 6+ origami paper folding and classic storybooks, we design hands-on books that build neural pathways, fine motor skills, and confidence without screens—delivered fast across India.
              </p>
              <a
                href="#shelf"
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-canopy-hover active:scale-[0.98]"
              >
                <span>Explore books</span>
                <ArrowRight size={16} weight="regular" />
              </a>
            </div>

            {/* Our impact 3-stat row in cohesive warm-paper cards */}
            <div>
              <p className="font-mono text-xs text-muted">Our impact</p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {IMPACT.map(({ value, label }, idx) => (
                  <motion.div
                    key={label}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                    className="rounded-xl border border-ink/10 bg-linen p-4 text-espresso"
                  >
                    <p className="font-display text-2xl font-normal tabular-nums text-espresso sm:text-3xl">
                      {value}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
