import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowsClockwise } from "@phosphor-icons/react";
import { BENTO_BOOKS } from "../data/bentoBooks.js";
import { inr } from "../data/books.js";
import { EASE } from "../lib/motion.js";

// Physical miniature hardcover book with bespoke Nano Banana artwork on front,
// clean easy-to-read warm-paper back cover (no barcode), and a slow delayed 3D flip.
function LittleBookCard({ book, onFocusBook }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group [perspective:1600px]"
      onMouseEnter={() => onFocusBook(book)}
    >
      <button
        type="button"
        onClick={() => {
          setFlipped((f) => !f);
          onFocusBook(book);
        }}
        onFocus={() => onFocusBook(book)}
        aria-pressed={flipped}
        aria-label={`${book.title} by ${book.author}. Hover or click to turn book over`}
        className={`relative block aspect-[3/4] w-full text-left transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-[160ms] [transform-style:preserve-3d] group-hover:delay-[280ms] group-hover:[transform:rotateY(180deg)] group-focus-visible:delay-[280ms] group-focus-visible:[transform:rotateY(180deg)] ${flipped ? "!delay-0 [transform:rotateY(180deg)]" : ""
          }`}
      >
        {/* Front cover of the little hardcover book */}
        <div className="absolute inset-0 pr-[6px] pb-[2px] [backface-visibility:hidden]">
          {/* Stacked cream paper fore-edge on right side */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-[5px] right-0 w-[7px] rounded-r-[4px] border-y border-r border-[#D6CBB8]"
            style={{
              background:
                "repeating-linear-gradient(to right, #FAF4E6 0px, #FAF4E6 1.5px, #E4D8C1 1.5px, #E4D8C1 2.5px)",
            }}
          />

          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[4px_12px_12px_4px] shadow-[0_14px_26px_-14px_rgba(31,27,22,0.4),0_3px_8px_-3px_rgba(31,27,22,0.16)] ring-1 ring-black/15"
            style={{ backgroundColor: book.bg }}
          >
            {/* Full-bleed Nano Banana storybook illustration */}
            <img
              src={book.coverImage}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Soft top & bottom editorial scrims so title and author stay crisp */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#1F1B16]/75 via-[#1F1B16]/35 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1F1B16]/75 via-[#1F1B16]/30 to-transparent"
            />

            {/* Physical left spine crease & embossed hinge groove */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[10px] w-[1.5px] bg-black/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[12px] w-[1px] bg-white/30"
            />

            {/* Title at top */}
            <div className="relative z-10 p-3.5 pl-5">
              <p className="font-mono text-[10px] text-[#FAF8F4]/85">{book.age}</p>
              <h3 className="mt-1 font-display text-base font-medium leading-tight text-[#FAF8F4] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] sm:text-[17px]">
                {book.title}
              </h3>
            </div>

            {/* Author & price at bottom */}
            <div className="relative z-10 flex items-center justify-between gap-2 px-3.5 pb-3 pl-5">
              <p className="truncate text-[11px] font-medium text-[#FAF8F4]/90">
                {book.author}
              </p>
              <span className="shrink-0 rounded-md bg-[#FAF8F4]/90 px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums text-espresso">
                {inr(book.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Back cover of the little hardcover book — clean, warm, effortless to read, NO barcode */}
        <div className="absolute inset-0 pl-[6px] pb-[2px] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {/* Stacked cream paper fore-edge mirrored to the left side */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-[5px] left-0 w-[7px] rounded-l-[4px] border-y border-l border-[#D6CBB8]"
            style={{
              background:
                "repeating-linear-gradient(to left, #FAF4E6 0px, #FAF4E6 1.5px, #E4D8C1 1.5px, #E4D8C1 2.5px)",
            }}
          />

          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px_4px_4px_12px] border border-ink/10 bg-[#FAF6EE] p-4 pr-5 text-espresso shadow-[0_18px_34px_-14px_rgba(31,27,22,0.34)]">
            {/* Bookcloth colour strip along top edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
              style={{ backgroundColor: book.bg }}
            />

            {/* Mirrored right-side spine crease & hinge groove */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-3.5 bg-gradient-to-l from-black/20 via-black/5 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-[9px] w-[1px] bg-black/15"
            />

            <div className="relative z-10">
              {/* Miniature rounded art vignette + book meta */}
              <div className="flex items-center gap-2.5 pt-1">
                <img
                  src={book.coverImage}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-ink/10"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-medium text-espresso">
                    {book.title}
                  </p>
                  <p className="font-mono text-[10px] text-muted">
                    {book.age} · {book.pages}
                  </p>
                </div>
              </div>

              {/* Clean, large, high-contrast back-cover blurb */}
              <p className="mt-3.5 text-[13px] leading-relaxed text-espresso/90">
                {book.backBlurb}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-ink/10 pt-2.5">
              <span className="font-mono text-[10px] text-muted">
                Pebble Tree Press
              </span>
              <span className="font-mono text-xs font-medium tabular-nums text-canopy">
                {inr(book.price)}
              </span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

export default function BookBentoGrid() {
  const [books, setBooks] = useState(BENTO_BOOKS);
  const [page, setPage] = useState(0);
  const visibleBooks = books.slice(page * 6, page * 6 + 6);
  const [activeBook, setActiveBook] = useState(BENTO_BOOKS[0]);
  const reduced = useReducedMotion();

  const shuffle = () => {
    const next = [...books];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setBooks(next);
    setPage(0);
    setActiveBook(next[0]);
  };

  return (
    <section
      id="library-wall"
      className="relative overflow-hidden bg-linen/82 py-16 sm:py-24"
      aria-labelledby="bento-title"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-sb-drift absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--c-pearl) / 0.9) 0%, rgb(var(--c-pearl) / 0) 70%)",
          }}
        />
        <div
          className="animate-sb-drift-reverse absolute -bottom-24 left-[12%] h-72 w-72 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--c-sand) / 0.8) 0%, rgb(var(--c-sand) / 0) 70%)",
          }}
        />
      </div>
      <div className="relative z-10 mx-auto grid max-w-[1380px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:px-10">
        {/* Left column: Two-tone editorial heading, subhead, and live featured hardcover preview */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="flex items-center gap-3 font-mono text-xs text-muted">
              <span className="tabular-nums">02</span>
              <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
              <span>Catalogue highlights · {page === 0 ? "1–6" : "7–12"} of 12</span>
            </p>

            <h2
              id="bento-title"
              className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-5xl"
            >
              <span className="block">Picture Book</span>
              <span className="block text-muted">Highlights</span>
            </h2>

            <p className="mt-4 max-w-sm text-base leading-6 text-soft">
              Rest your cursor on any little book to turn it over slowly and read the story summary on the back cover.
            </p>
          </div>

          {/* Left showcase card with real Nano Banana artwork */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-pearl p-5">
            <div className="relative min-h-[210px] overflow-hidden rounded-xl border border-ink/10 bg-linen/70 p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBook.id}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="flex flex-col items-start gap-5 sm:flex-row sm:items-center"
                >
                  <div className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden rounded-[4px_10px_10px_4px] shadow-[0_12px_22px_-10px_rgba(31,27,22,0.35)] ring-1 ring-black/15">
                    <img
                      src={activeBook.coverImage}
                      alt={activeBook.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/35 to-transparent"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-canopy">
                      {activeBook.age} · {activeBook.pages}
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-normal leading-tight text-espresso">
                      {activeBook.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">by {activeBook.author}</p>
                    <p className="mt-3 text-sm leading-6 text-soft">
                      {activeBook.backBlurb}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-ink/10 bg-linen p-1">
                {[0, 1].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPage(idx);
                      setActiveBook(books[idx * 6]);
                    }}
                    className={`h-8 rounded-lg px-3 font-mono text-xs transition-colors duration-150 ${page === idx
                      ? "bg-canopy text-pearl"
                      : "text-soft hover:text-espresso"
                      }`}
                  >
                    {idx === 0 ? "Set 01" : "Set 02"}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={shuffle}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-ink/10 bg-linen px-3.5 text-xs font-medium text-espresso transition-colors duration-150 hover:border-ink/25 hover:bg-sand active:scale-[0.98]"
              >
                <ArrowsClockwise size={15} weight="regular" className="text-muted" />
                <span>Shuffle 12 books</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right column: 3 × 2 physical little hardcover books */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {visibleBooks.map((book) => (
            <div key={book.id}>
              <LittleBookCard
                book={book}
                onFocusBook={setActiveBook}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
