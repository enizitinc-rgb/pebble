import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpenText, Check } from "@phosphor-icons/react";
import Cover from "./Cover.jsx";
import { AGE_GROUPS, inr } from "../data/books.js";

const ADD_CONFETTI = [
  { x: -24, y: -26, color: "#E8B224" },
  { x: -8, y: -34, color: "#B6543A" },
  { x: 10, y: -32, color: "#386E73" },
  { x: 26, y: -24, color: "#1E3529" },
  { x: 0, y: -22, color: "#E8B224" },
];

export default function BookCard({ book, onLook }) {
  const [added, setAdded] = useState(false);
  const ageLabel = AGE_GROUPS.find((g) => g.id === book.age)?.label || `Ages ${book.age}`;

  const addToCart = () => {
    window.dispatchEvent(
      new CustomEvent("pebble:add-to-cart", {
        detail: { id: book.id, title: book.title, format: "paperback" },
      }),
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-pearl p-4 shadow-[0_8px_24px_-14px_rgba(31,27,22,0.1)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-canopy/35 hover:shadow-[0_20px_38px_-16px_rgba(30,53,41,0.2)] sm:p-5">
      {/* Warm sunlit book presentation stage */}
      <div className="relative flex items-center justify-center rounded-xl border border-ink/5 bg-linen/75 px-8 py-6">
        <div className="w-full max-w-[216px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
          <Cover book={book} />
        </div>

        <button
          type="button"
          onClick={() => onLook(book)}
          aria-label={`Look inside ${book.title}`}
          className="absolute bottom-3 right-3 inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-ink/10 bg-pearl px-3 text-xs font-medium text-espresso shadow-[0_2px_10px_rgba(31,27,22,0.08)] transition-colors duration-150 hover:border-canopy hover:bg-canopy hover:text-pearl active:scale-[0.98]"
        >
          <BookOpenText size={15} weight="regular" />
          <span>Look inside</span>
        </button>
      </div>

      {/* Title, author, and blurb */}
      <div className="mt-4 flex items-center justify-between gap-2 text-xs">
        <span className="font-mono text-canopy">{ageLabel}</span>
        <span className="text-muted">{book.author}</span>
      </div>

      <h3 className="mt-1.5 font-display text-xl font-normal leading-snug text-espresso">
        {book.title}
      </h3>
      <p className="mt-1 flex-1 text-sm leading-6 text-soft">{book.blurb}</p>

      {/* Price + Add to cart */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
        <div>
          <p className="font-sans text-xl font-medium tabular-nums text-espresso">
            {inr(book.paperback)}
          </p>
          <p className="font-mono text-[11px] text-muted">Paperback · Ships in 2–4 days</p>
        </div>

        <div className="relative">
          <AnimatePresence>
            {added && (
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 z-20">
                {ADD_CONFETTI.map((dot, i) => (
                  <motion.span
                    key={i}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{ x: dot.x, y: dot.y, scale: [0, 1.15, 0.7], opacity: [1, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut", delay: i * 0.025 }}
                    className="absolute block h-2 w-2.5 rounded-full"
                    style={{ backgroundColor: dot.color }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={addToCart}
            className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium text-pearl transition-colors duration-150 active:scale-[0.98] ${added ? "bg-canopy-hover" : "bg-canopy hover:bg-canopy-hover"
              }`}
          >
            {added ? (
              <>
                <Check size={16} weight="regular" />
                <span>Added</span>
              </>
            ) : (
              <span>Add to cart</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
