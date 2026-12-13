import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import BookCard from "./BookCard.jsx";
import LookInside from "./LookInside.jsx";
import { AGE_GROUPS, BOOKS } from "../data/books.js";
import { EASE } from "../lib/motion.js";
import { lenisRef } from "../lib/scrollLock.js";

export default function AgeShelf() {
  const [age, setAge] = useState("2-3");
  const [look, setLook] = useState(null);
  const close = useCallback(() => setLook(null), []);

  useEffect(() => {
    const onSelectAge = (e) => {
      const next = e.detail?.age;
      if (AGE_GROUPS.some((g) => g.id === next)) setAge(next);
      if (e.detail?.scroll) {
        const el = document.getElementById("shelf");
        if (!el) return;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -72, duration: 1.2 });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    window.addEventListener("pebble:select-age", onSelectAge);
    return () => window.removeEventListener("pebble:select-age", onSelectAge);
  }, []);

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
      className="bg-pearl py-20 sm:py-24"
      aria-labelledby="shelf-title"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-canopy">
              Curated by reading stage
            </p>
            <h2
              id="shelf-title"
              className="mt-2.5 max-w-lg font-display text-4xl font-medium leading-tight tracking-tight text-espresso sm:text-5xl"
            >
              Pick a shelf by age.
            </h2>
            <p className="mt-3 max-w-md text-soft">
              Every title comes as a tactile paperback, an instant eBook, or both together in a Read &amp; Hold Bundle.
            </p>
          </div>

          {/* Canopy Green pill tabs */}
          <div
            role="tablist"
            aria-label="Age group"
            onKeyDown={onKey}
            className="inline-flex self-start rounded-full border border-[#231F1B]/[0.08] bg-[#F5F2EB] p-1"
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
                  className={`relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? "text-pearl" : "text-soft hover:text-espresso"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="shelf-tab"
                      className="absolute inset-0 -z-10 rounded-full bg-canopy"
                      transition={{ duration: 0.3, ease: EASE }}
                    />
                  )}
                  {g.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={age}
            id="shelf-panel"
            role="tabpanel"
            aria-labelledby={`tab-${age}`}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
          >
            {BOOKS.filter((b) => b.age === age).map((b) => (
              <BookCard key={b.id} book={b} onLook={setLook} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {look && <LookInside key={look.id} book={look} onClose={close} />}
    </section>
  );
}
