import { lazy, Suspense, useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import BookCard from "./BookCard.jsx";
import CornerReader from "./CornerReader.jsx";
import { AGE_GROUPS, BOOKS } from "../data/books.js";
import { EASE } from "../lib/motion.js";

const LookInside = lazy(() => import("./LookInside.jsx"));

export default function AgeShelf() {
  const [age, setAge] = useState("2-3");
  const [look, setLook] = useState(null);
  const close = useCallback(() => setLook(null), []);
  const reduced = useReducedMotion();

  const onKey = (e) => {
    const i = AGE_GROUPS.findIndex((g) => g.id === age);
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = AGE_GROUPS[(i + d + AGE_GROUPS.length) % AGE_GROUPS.length].id;
    setAge(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <section
      id="shelf"
      className="relative overflow-x-clip bg-pearl/80 py-16 sm:py-24"
      aria-labelledby="shelf-title"
    >
      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-3 font-mono text-xs text-muted">
              <span className="tabular-nums">01</span>
              <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
              <span>Curated by reading stage</span>
            </p>
            <h2
              id="shelf-title"
              className="mt-3 max-w-lg font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-espresso sm:text-4xl"
            >
              Pick a shelf by age
            </h2>
            <p className="mt-3 max-w-md text-base leading-6 text-soft">
              Every title is printed in India on thick non-glare matte paper with soy-based inks and rounded corners.
            </p>
          </div>

          <div className="flex items-end gap-4">
            <CornerReader
              variant="lying"
              className="-mb-2 hidden h-16 w-28 lg:block"
            />
            {/* Nested-radius age tabs */}
            <div
              role="tablist"
              aria-label="Age group"
              onKeyDown={onKey}
              className="inline-flex self-start rounded-xl border border-ink/10 bg-linen p-1"
            >
              {AGE_GROUPS.map((g) => {
                const active = age === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    id={`tab-${g.id}`}
                    role="tab"
                    aria-selected={active}
                    aria-controls="shelf-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setAge(g.id)}
                    className={`relative z-10 h-9 rounded-lg px-4 text-sm font-medium transition-colors duration-150 ${active ? "text-pearl" : "text-soft hover:text-espresso"
                      }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="shelf-tab"
                        className="absolute inset-0 -z-10 rounded-lg bg-canopy"
                        transition={{ duration: 0.28, ease: EASE }}
                      />
                    )}
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={age}
            id="shelf-panel"
            role="tabpanel"
            aria-labelledby={`tab-${age}`}
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {BOOKS.filter((b) => b.age === age).map((b, idx) => (
              <motion.div
                key={b.id}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
              >
                <BookCard book={b} onLook={setLook} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {look && (
          <Suspense fallback={null}>
            <LookInside key={look.id} book={look} onClose={close} />
          </Suspense>
        )}
      </div>
    </section>
  );
}
