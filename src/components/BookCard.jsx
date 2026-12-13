import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpenText, Sparkle } from "@phosphor-icons/react";
import Cover from "./Cover.jsx";
import { AGE_GROUPS, inr } from "../data/books.js";
import { EASE } from "../lib/motion.js";

const FORMATS = [
  ["paperback", "Paperback"],
  ["ebook", "eBook"],
];

export default function BookCard({ book, onLook }) {
  const [fmt, setFmt] = useState("paperback");
  const ageLabel = AGE_GROUPS.find((g) => g.id === book.age)?.label || `Ages ${book.age}`;

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-[#231F1B]/[0.08] bg-[#F5F2EB] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(35,31,27,0.2)]">
      <div className="relative">
        <div className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          <Cover book={book} />
        </div>

        <button
          type="button"
          onClick={() => onLook(book)}
          aria-label={`Look inside ${book.title}`}
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-pearl px-3 py-1.5 text-xs font-semibold text-espresso shadow-sm transition-colors hover:bg-espresso hover:text-pearl"
        >
          <BookOpenText size={14} weight="duotone" />
          <span>Look inside</span>
        </button>
      </div>

      {/* Metadata row below cover for clean cover typography */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#FDECE7] px-2.5 py-1 text-[11px] font-semibold leading-none text-[#B8391D]">
          {ageLabel}
        </span>
        <span className="text-xs font-medium text-soft">{book.author}</span>
      </div>

      <h3 className="mt-2.5 font-display text-xl font-medium leading-snug text-espresso">
        {book.title}
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-soft">{book.blurb}</p>

      {/* Format toggle: Warm Espresso for Paperback, River Teal for eBook */}
      <div
        role="group"
        aria-label={`Format for ${book.title}`}
        className="relative mt-5 grid grid-cols-2 rounded-full border border-[#231F1B]/[0.08] bg-pearl p-1 text-sm"
      >
        {FORMATS.map(([k, label]) => {
          const active = fmt === k;
          const activeBg = k === "ebook" ? "bg-teal" : "bg-espresso";
          return (
            <button
              key={k}
              type="button"
              aria-pressed={active}
              onClick={() => setFmt(k)}
              className={`relative z-10 rounded-full py-2 font-semibold transition-colors ${
                active ? "text-pearl" : "text-soft hover:text-espresso"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`pill-${book.id}`}
                  className={`absolute inset-0 -z-10 rounded-full ${activeBg}`}
                  transition={{ duration: 0.3, ease: EASE }}
                />
              )}
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="min-w-[5.5rem]">
          <div className="h-8 overflow-hidden font-sans text-2xl font-bold tabular-nums text-espresso">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={fmt}
                className="block"
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                {inr(book[fmt])}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="text-xs font-medium text-soft">
            {fmt === "ebook" ? "Instant eBook download" : "Ships in 2–4 days"}
          </p>
        </div>

        <button
          type="button"
          className="rounded-full bg-espresso px-4 py-2.5 text-sm font-semibold text-pearl transition-colors hover:bg-canopy"
        >
          Add to cart
        </button>
      </div>

      {/* Sunny Mango Read & Hold Bundle highlight pinned cleanly at bottom */}
      <div className="mt-4 border-t border-[#231F1B]/[0.08] pt-3.5">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FEF6DC] px-3 py-2 text-xs text-[#8A6100]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Sparkle size={14} weight="duotone" className="text-mango" />
            Read &amp; Hold Bundle — Save 20%
          </span>
          <span className="font-bold tabular-nums text-espresso">
            {inr(book.bundle)}
          </span>
        </div>
      </div>
    </article>
  );
}
