import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowCounterClockwise,
  ArrowLeft,
  ArrowRight,
  Baby,
  BookOpen,
  Calculator,
  ChatCircleText,
  CloudRain,
  Compass,
  MagnifyingGlass,
  PawPrint,
  Star,
  UsersThree,
} from "@phosphor-icons/react";
import Cover from "./Cover.jsx";
import CornerReader from "./CornerReader.jsx";
import { AGE_GROUPS, BOOKS, inr } from "../data/books.js";
import { EASE } from "../lib/motion.js";

const STEPS = [
  {
    key: "age",
    q: "How old is your child?",
    opts: [
      { v: "2-3", label: "Ages 2–3", sub: "Rhymes and big pictures", Icon: Baby },
      { v: "4-5", label: "Ages 4–5", sub: "Playful storyworlds", Icon: BookOpen },
      { v: "6-7", label: "Ages 6–7+", sub: "Early chapter quests", Icon: Compass },
    ],
  },
  {
    key: "interest",
    q: "What are they into right now?",
    opts: [
      { v: "animals", label: "Animals and farms", sub: "Calves, crows, and frogs", Icon: PawPrint },
      { v: "monsoon", label: "Rain and weather", sub: "Puddles and paper boats", Icon: CloudRain },
      { v: "family", label: "Family and festivals", sub: "Dadi, mangoes, and home", Icon: UsersThree },
      { v: "mystery", label: "Little mysteries", sub: "Clues and tiny detectives", Icon: MagnifyingGlass },
    ],
  },
  {
    key: "skill",
    q: "What should the book help with?",
    opts: [
      { v: "words", label: "First and new words", sub: "Rhythm and phonics", Icon: ChatCircleText },
      { v: "counting", label: "Counting and logic", sub: "Playful puzzles", Icon: Calculator },
      { v: "reading", label: "Reading confidence", sub: "Read-aloud flow", Icon: Star },
    ],
  },
];

const OPTION_BADGES = [
  "bg-[#EAEFE9] text-canopy",
  "bg-[#F7EDD4] text-[#8F6512]",
  "bg-[#F5E5DF] text-[#9E4229]",
  "bg-[#E3EFF0] text-[#285B60]",
];

const REVEAL_CONFETTI = [
  { x: -85, y: -55, color: "#E8B224", rot: -20 },
  { x: -45, y: -72, color: "#1E3529", rot: 25 },
  { x: 0, y: -80, color: "#B6543A", rot: -12 },
  { x: 52, y: -68, color: "#386E73", rot: 32 },
  { x: 88, y: -48, color: "#E8B224", rot: 18 },
  { x: -65, y: 24, color: "#B6543A", rot: -30 },
  { x: 75, y: 20, color: "#1E3529", rot: 28 },
];

const pick = (a) => {
  const score = (b) => (b.interest === a.interest ? 2 : 0) + (b.skill === a.skill ? 1 : 0);
  return BOOKS.filter((b) => b.age === a.age).sort((x, y) => score(y) - score(x))[0];
};

export default function Matchmaker() {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState({});
  const reduced = useReducedMotion();
  const book = step >= 3 ? pick(ans) : null;

  const choose = (k, v) => {
    setAns((a) => ({ ...a, [k]: v }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAns({});
    setStep(0);
  };

  return (
    <section id="matchmaker" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-2xl border border-ink/10 bg-linen p-6 sm:p-10 lg:grid lg:grid-cols-[0.88fr_1.2fr] lg:items-center lg:gap-12 lg:p-12">
          <div className="pb-6 lg:pb-0">
            <p className="flex items-center gap-3 font-mono text-xs text-muted">
              <span className="tabular-nums">05</span>
              <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
              <span>Book finder</span>
            </p>

            <h2 className="mt-3 font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-espresso sm:text-4xl">
              Not sure what to pick? Answer three questions
            </h2>

            <p className="mt-4 max-w-md text-base leading-6 text-soft">
              Tell us your child&rsquo;s age, curiosity, and reading stage. We&rsquo;ll match them with a Pebble Tree story they&rsquo;ll reach for at bedtime.
            </p>

            {/* Wooden ABC toy blocks & little duck sitting cleanly in flow below copy */}
            <CornerReader
              variant="blocks"
              className="mt-6 hidden h-20 w-32 lg:block"
            />
          </div>

          <div
            className="rounded-xl border border-ink/10 bg-pearl p-5 sm:p-7"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {!book ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  <div className="flex items-center justify-between font-mono text-xs tabular-nums text-muted">
                    <span>Question {step + 1} of 3</span>
                    <span className="text-canopy">{Math.round(((step + 1) / 3) * 100)}%</span>
                  </div>

                  <div className="mt-2 flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors duration-200 ${
                          i <= step ? "bg-canopy" : "bg-ink/10"
                        }`}
                      />
                    ))}
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-normal text-espresso">
                    {STEPS[step].q}
                  </h3>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {STEPS[step].opts.map(({ v, label, sub, Icon }, idx) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => choose(STEPS[step].key, v)}
                        className="group flex items-center gap-3.5 rounded-xl border border-ink/10 bg-pearl p-3.5 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-canopy/40 hover:bg-linen/70 active:scale-[0.98]"
                      >
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-[48%_52%_46%_54%/52%_48%_52%_48%] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 ${OPTION_BADGES[idx % OPTION_BADGES.length]}`}
                          aria-hidden="true"
                        >
                          <Icon size={18} weight="regular" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium leading-snug text-espresso">
                            {label}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">{sub}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-soft transition-colors duration-150 hover:text-espresso"
                    >
                      <ArrowLeft size={16} weight="regular" />
                      <span>Previous question</span>
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  className="relative flex flex-col gap-6 sm:flex-row sm:items-center"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  {!reduced && (
                    <div aria-hidden="true" className="pointer-events-none absolute left-20 top-1/2 z-20">
                      {REVEAL_CONFETTI.map((c, i) => (
                        <motion.span
                          key={i}
                          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                          animate={{ x: c.x, y: c.y, scale: [0, 1.15, 0.7], opacity: [1, 1, 0], rotate: c.rot }}
                          transition={{ duration: 0.85, ease: "easeOut", delay: i * 0.03 }}
                          className="absolute block h-2.5 w-3.5 rounded-full"
                          style={{ backgroundColor: c.color }}
                        />
                      ))}
                    </div>
                  )}
                  <div className="w-36 shrink-0 self-center sm:self-auto">
                    <Cover book={book} />
                  </div>

                  <div>
                    <p className="font-mono text-xs text-canopy">
                      Recommended match
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-normal leading-tight text-espresso">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{book.author}</p>
                    <p className="mt-3 text-sm leading-6 text-soft">
                      {book.blurb} A good fit for ages{" "}
                      {AGE_GROUPS.find((g) => g.id === book.age).label.replace("Ages ", "")}.
                    </p>

                    <p className="mt-3 font-mono text-xs tabular-nums text-espresso">
                      Soy-ink paperback · {inr(book.paperback)}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <a
                        href="#shelf"
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-[#14261D] active:scale-[0.98]"
                      >
                        <span>See on shelf</span>
                        <ArrowRight size={16} weight="regular" />
                      </a>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-2 text-sm font-medium text-soft transition-colors duration-150 hover:text-espresso"
                      >
                        <ArrowCounterClockwise size={16} weight="regular" />
                        <span>Start over</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
