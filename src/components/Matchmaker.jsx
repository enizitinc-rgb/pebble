import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
  Sparkle,
  Star,
  UsersThree,
} from "@phosphor-icons/react";
import Cover from "./Cover.jsx";
import { AGE_GROUPS, BOOKS, inr } from "../data/books.js";
import { EASE } from "../lib/motion.js";

const STEPS = [
  {
    key: "age",
    q: "How old is your child?",
    opts: [
      { v: "2-3", label: "Ages 2–3", sub: "Rhymes & big pictures", Icon: Baby },
      { v: "4-5", label: "Ages 4–5", sub: "Playful storyworlds", Icon: BookOpen },
      { v: "6-7", label: "Ages 6–7+", sub: "Early chapter quests", Icon: Compass },
    ],
  },
  {
    key: "interest",
    q: "What are they into right now?",
    opts: [
      { v: "animals", label: "Animals & farms", sub: "Calves, crows & frogs", Icon: PawPrint },
      { v: "monsoon", label: "Rain & weather", sub: "Puddles & paper boats", Icon: CloudRain },
      { v: "family", label: "Family & festivals", sub: "Dadi, mangoes & warmth", Icon: UsersThree },
      { v: "mystery", label: "Little mysteries", sub: "Clues & tiny detectives", Icon: MagnifyingGlass },
    ],
  },
  {
    key: "skill",
    q: "What should the book help with?",
    opts: [
      { v: "words", label: "First & new words", sub: "Rhythm & phonics", Icon: ChatCircleText },
      { v: "counting", label: "Counting & logic", sub: "Playful puzzles", Icon: Calculator },
      { v: "reading", label: "Reading confidence", sub: "Read-aloud flow", Icon: Star },
    ],
  },
];

const ICON_TINTS = [
  "bg-[#ECF7EF] text-canopy",
  "bg-[#FEF6DC] text-[#A87606]",
  "bg-[#FDEEE9] text-coral",
  "bg-[#E9F6F7] text-teal",
];

const pick = (a) => {
  const score = (b) => (b.interest === a.interest ? 2 : 0) + (b.skill === a.skill ? 1 : 0);
  return BOOKS.filter((b) => b.age === a.age).sort((x, y) => score(y) - score(x))[0];
};

export default function Matchmaker() {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState({});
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
    <section id="matchmaker" className="bg-pearl py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="grid gap-10 rounded-3xl border border-[#231F1B]/[0.08] bg-[#F5F2EB] p-7 sm:p-12 lg:grid-cols-[0.95fr_1.15fr] lg:items-center lg:gap-12"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-canopy">
              AI Book Matchmaker
            </p>
            <h2 className="mt-2.5 font-display text-4xl font-medium leading-tight tracking-tight text-espresso sm:text-[2.75rem]">
              Not sure what to pick? Answer three questions.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-soft">
              Tell us your child&rsquo;s age, curiosity, and reading stage. We&rsquo;ll pair them with a Pebble Tree story they&rsquo;ll reach for every night.
            </p>
          </div>

          <div
            className="rounded-2xl border border-[#231F1B]/[0.08] bg-white p-6 sm:p-8"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {!book ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-soft">
                    <span>Question {step + 1} of 3</span>
                    <span className="text-canopy">{Math.round(((step + 1) / 3) * 100)}%</span>
                  </div>

                  <div className="mt-2.5 flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                          i <= step ? "bg-canopy" : "bg-[#231F1B]/10"
                        }`}
                      />
                    ))}
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-medium text-espresso">
                    {STEPS[step].q}
                  </h3>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {STEPS[step].opts.map(({ v, label, sub, Icon }, idx) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => choose(STEPS[step].key, v)}
                        className="group flex items-center gap-3.5 rounded-2xl border border-[#231F1B]/[0.08] bg-pearl p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-espresso/30 hover:bg-white hover:shadow-sm"
                      >
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                            ICON_TINTS[idx % ICON_TINTS.length]
                          }`}
                          aria-hidden="true"
                        >
                          <Icon size={20} weight="duotone" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold leading-snug text-espresso">
                            {label}
                          </p>
                          <p className="text-xs text-soft">{sub}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-soft transition-colors hover:text-espresso"
                    >
                      <ArrowLeft size={14} weight="bold" />
                      <span>Back</span>
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  className="flex flex-col gap-6 sm:flex-row sm:items-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <div className="w-36 shrink-0 self-center sm:self-auto">
                    <Cover book={book} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-canopy">
                      Recommended first read
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-medium leading-tight text-espresso sm:text-3xl">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-sm text-soft">{book.author}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-soft">
                      {book.blurb} A calm fit for ages{" "}
                      {AGE_GROUPS.find((g) => g.id === book.age).label.replace("Ages ", "")}.
                    </p>

                    <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#FEF6DC] px-3.5 py-1.5 text-xs font-semibold text-[#8A6100]">
                      <Sparkle size={14} weight="duotone" className="text-mango" />
                      <span>Read &amp; Hold Bundle — {inr(book.bundle)}</span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <a
                        href="#shelf"
                        className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-pearl transition-colors hover:bg-canopy"
                      >
                        <span>See on shelf</span>
                        <ArrowRight size={15} weight="bold" />
                      </a>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-soft transition-colors hover:text-espresso"
                      >
                        <ArrowCounterClockwise size={15} weight="bold" />
                        <span>Start over</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
