import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  BookBookmark,
  Leaf,
  ShieldCheck,
} from "@phosphor-icons/react";
import Cover from "./Cover.jsx";
import PageScene from "./PageScene.jsx";
import CornerReader from "./CornerReader.jsx";
import { BOOKS } from "../data/books.js";
import { EASE } from "../lib/motion.js";

const SHOWCASE = [
  {
    book: BOOKS.find((b) => b.id === "rain"),
    behind: BOOKS.find((b) => b.id === "mango"),
    tabLabel: "Pebble’s Rain",
    sceneIdx: 2,
    line: "Splash, drip, puddle",
    sub: "Every puddle is a tiny monsoon sea.",
    pageLabel: "Page 14 / 24",
    progress: "58%",
  },
  {
    book: BOOKS.find((b) => b.id === "mango"),
    behind: BOOKS.find((b) => b.id === "dadi"),
    tabLabel: "Mango Tree",
    sceneIdx: 0,
    line: "One to five on the mango tree",
    sub: "Golden summer fruit waiting in the leaves.",
    pageLabel: "Page 08 / 24",
    progress: "33%",
  },
  {
    book: BOOKS.find((b) => b.id === "dadi"),
    behind: BOOKS.find((b) => b.id === "rain"),
    tabLabel: "Night Garden",
    sceneIdx: 1,
    line: "The garden wakes after dark",
    sub: "Fireflies drift over Dadi’s marigolds.",
    pageLabel: "Page 19 / 24",
    progress: "79%",
  },
];

const FEATURES = [
  {
    Icon: Leaf,
    title: "100% screen-free, child-safe print",
    desc: "Printed on thick non-glare matte paper with soy-based inks, large readable fonts, and durable rounded-corner binding.",
  },
  {
    Icon: BookBookmark,
    title: "Parenting guides built in",
    desc: "Every title includes practical screen-free bedtime habits, read-aloud cues, and early phonics prompts for ages 2–7+.",
  },
  {
    Icon: ShieldCheck,
    title: "7-day replacement or refund",
    desc: "Transit damage or not the right reading stage? Message us on WhatsApp within 7 days for a replacement or refund.",
  },
];

export default function WhyReadAndHold() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { margin: "120px 0px" });
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bookY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [20, -20]);
  const spreadY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-16, 20]);

  // Smooth 2.5s auto-cycle through 3 real Pebble Tree printed editions (only while on-screen)
  useEffect(() => {
    if (reduced || paused || !inView) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % SHOWCASE.length);
    }, 2500);
    return () => clearInterval(id);
  }, [reduced, paused, inView]);

  const current = SHOWCASE[activeIdx];

  return (
    <section
      id="read-and-hold"
      ref={sectionRef}
      className="relative overflow-x-clip border-y border-ink/10 bg-linen py-16 sm:py-24"
      aria-labelledby="read-and-hold-title"
    >
      <div className="relative mx-auto grid max-w-[1380px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:gap-16 lg:px-10">
        {/* Left: Slow-changing physical paperback + matching open printed interior page */}
        <div
          className="flex flex-col items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative mx-auto flex min-h-[360px] w-full max-w-[480px] items-center justify-center sm:min-h-[410px]">
            {/* Secondary paperback peeking behind */}
            <div className="absolute left-4 top-10 w-32 -rotate-6 opacity-85 sm:left-6 sm:w-36">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.behind.id}
                  initial={reduced ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: 8 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Cover book={current.behind} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Primary physical paperback with gentle scroll-linked glide */}
            <motion.div
              style={{ y: bookY }}
              className="relative z-10 -ml-14 w-40 -rotate-2 sm:-ml-20 sm:w-48"
            >
              <div className="rounded-[4px_10px_10px_4px] bg-[#FAF4E6] pb-1 pr-1.5 shadow-[0_16px_32px_-16px_rgba(31,27,22,0.34)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.book.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <Cover book={current.book} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="mt-3 inline-block font-mono text-xs text-muted">
                Soy-ink paperback
              </span>
            </motion.div>

            {/* Open matte art-paper interior page spread with opposing scroll glide */}
            <motion.div
              style={{ y: spreadY }}
              className="relative z-20 -ml-8 mt-12 w-52 rotate-2 sm:-ml-10 sm:w-60"
            >
              <div className="relative overflow-hidden rounded-[6px_14px_14px_6px] border border-ink/15 bg-[#FAF4E6] shadow-[0_18px_36px_-14px_rgba(31,27,22,0.24)]">
                {/* Soft left book-gutter crease */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#3A2B18]/18 to-transparent"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.book.id}
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <div className="aspect-[4/3] w-full">
                      <PageScene book={current.book} i={current.sceneIdx} />
                    </div>
                    <div className="p-3.5 pl-5">
                      <p className="font-display text-sm font-medium text-espresso">
                        {current.line}
                      </p>
                      <p className="mt-1 text-xs text-soft">
                        {current.sub}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-2">
                        <span className="font-mono text-[10px] text-muted">
                          300gsm matte paper
                        </span>
                        <span className="font-mono text-[10px] tabular-nums text-muted">
                          {current.pageLabel}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="mt-3 block text-right font-mono text-xs text-muted">
                Inside the spread
              </span>
            </motion.div>
          </div>

          {/* Interactive edition selector */}
          <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Featured printed editions">
            {SHOWCASE.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.book.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors duration-200 ${
                    active
                      ? "border-canopy bg-pearl text-espresso"
                      : "border-ink/10 bg-pearl/50 text-muted hover:text-espresso"
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Heading + quiet hairlined feature list */}
        <div>
          <p className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="tabular-nums">04</span>
            <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
            <span>For parents and young readers</span>
          </p>

          <h2
            id="read-and-hold-title"
            className="mt-3 font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-espresso sm:text-4xl"
          >
            Built to be held and read aloud
          </h2>

          <p className="mt-3 max-w-lg text-base leading-6 text-soft">
            Every Pebble Tree book is made for real touch—thick non-glare pages, bold story art, and sturdy binding made to survive bedtime favourites.
          </p>

          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {FEATURES.map(({ Icon, title, desc }) => (
              <li
                key={title}
                className="flex items-start gap-4 py-5"
              >
                <span
                  className="mt-0.5 flex w-5 shrink-0 justify-center text-muted"
                  aria-hidden="true"
                >
                  <Icon size={18} weight="regular" />
                </span>
                <div>
                  <h3 className="text-base font-medium leading-snug text-espresso">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-soft">{desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-end">
            <CornerReader
              variant="elephant"
              className="h-20 w-28 opacity-95"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
