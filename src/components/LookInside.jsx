import { forwardRef, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { ArrowLeft, ArrowRight, Sparkle, X } from "@phosphor-icons/react";
import Cover from "./Cover.jsx";
import PageScene from "./PageScene.jsx";
import { inr } from "../data/books.js";
import { lockScroll, unlockScroll } from "../lib/scrollLock.js";

// react-pageflip requires each child page to forward its ref to a real DOM element.
const FlipPage = forwardRef(function FlipPage({ children, className = "" }, ref) {
  return (
    <div
      ref={ref}
      className={`h-full w-full overflow-hidden bg-[#FAF4E6] shadow-inner ${className}`}
    >
      {children}
    </div>
  );
});

export default function LookInside({ book, onClose }) {
  const dialogRef = useRef(null);
  const flipRef = useRef(null);
  const [pageIndex, setPageIndex] = useState(0);
  const totalPages = 6;

  // Open as a native top-layer modal <dialog> with light-dismiss fallback for browsers without closedby.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    lockScroll();

    const onCloseEvent = () => onClose();
    dialog.addEventListener("close", onCloseEvent);

    let cleanupPointer = () => {};
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupPointer = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    const onKey = (e) => {
      if (e.key === "ArrowRight") flipRef.current?.pageFlip()?.flipNext();
      else if (e.key === "ArrowLeft") flipRef.current?.pageFlip()?.flipPrev();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      unlockScroll();
      dialog.removeEventListener("close", onCloseEvent);
      cleanupPointer();
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const flipPrev = () => flipRef.current?.pageFlip()?.flipPrev();
  const flipNext = () => flipRef.current?.pageFlip()?.flipNext();

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="look-inside-title"
      className="m-auto w-[min(94vw,860px)] overflow-visible rounded-3xl border border-line bg-pearl p-4 text-espresso shadow-2xl sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h1 id="look-inside-title" className="font-display text-xl font-medium sm:text-2xl">
            Look inside: {book.title}
          </h1>
          <p className="text-xs font-medium text-soft" aria-live="polite">
            Page {pageIndex + 1} of {totalPages} &bull; Click or drag any corner to flip
          </p>
        </div>

        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          aria-label="Close preview"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-linen text-espresso transition-colors hover:border-coral hover:bg-coral hover:text-pearl"
        >
          <X size={18} weight="bold" />
        </button>
      </div>

      {/* Interactive react-pageflip book stage */}
      <div className="flex justify-center overflow-hidden rounded-2xl bg-linen/90 px-2 py-6 sm:px-6">
        <HTMLFlipBook
          ref={flipRef}
          width={310}
          height={410}
          size="stretch"
          minWidth={220}
          maxWidth={360}
          minHeight={290}
          maxHeight={460}
          maxShadowOpacity={0.35}
          showCover
          mobileScrollSupport
          useMouseEvents
          onFlip={(e) => setPageIndex(e.data)}
          className="shadow-[0_24px_45px_-20px_rgba(35,31,27,0.4)]"
        >
          {/* Page 1: Front Cover */}
          <FlipPage className="!bg-transparent">
            <Cover book={book} className="!aspect-auto h-full w-full !rounded-r-lg !rounded-l-none" />
          </FlipPage>

          {/* Page 2: Endpaper / Belongs to */}
          <FlipPage className="flex flex-col items-center justify-center border-r border-line/70 p-6 text-center">
            <span className="rounded-full bg-[#E9F5EC] px-3 py-1 text-[11px] font-semibold text-canopy">
              Pebble Tree Press
            </span>
            <p className="mt-5 font-display text-2xl text-espresso">{book.title}</p>
            <p className="mt-1 text-sm text-soft">by {book.author}</p>
            <div className="mt-10 w-4/5 border-t border-line pt-6">
              <p className="font-display text-sm italic text-soft">This book belongs to</p>
              <div className="mx-auto mt-5 h-px w-40 bg-canopy/50" />
            </div>
          </FlipPage>

          {/* Page 3: Spread 1 Illustration */}
          <FlipPage className="relative border-r border-line/70">
            <PageScene book={book} i={0} />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/15 to-transparent" />
          </FlipPage>

          {/* Page 4: Spread 1 Story Text */}
          <FlipPage className="relative flex flex-col justify-center p-7">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent" />
            <span className="text-xs font-semibold uppercase tracking-widest text-coral">
              Chapter One
            </span>
            <p className="mt-3 font-display text-2xl leading-snug text-espresso">
              {book.blurb}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-soft">
              Crafted for reading aloud—short rhythmic lines, gentle pauses, and warm details for little fingers to point at on every spread.
            </p>
          </FlipPage>

          {/* Page 5: Spread 2 Illustration */}
          <FlipPage className="relative border-r border-line/70">
            <PageScene book={book} i={2} />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/15 to-transparent" />
          </FlipPage>

          {/* Page 6: Final CTA Page */}
          <FlipPage className="relative flex flex-col items-center justify-center p-7 text-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent" />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6DC] px-3 py-1 text-xs font-semibold text-[#8A6100]">
              <Sparkle size={14} weight="duotone" className="text-mango" />
              Read &amp; Hold Bundle — Save 20%
            </span>
            <p className="mt-4 font-display text-2xl leading-snug text-espresso">
              Ready for bedtime?
            </p>
            <p className="mt-2 text-sm text-soft">
              Get the paperback shipped to your door plus the instant eBook today.
            </p>
            <p className="mt-5 font-sans text-3xl font-bold tabular-nums text-espresso">
              {inr(book.bundle)}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mt-5 rounded-full bg-canopy px-6 py-2.5 text-sm font-semibold text-pearl shadow-sm transition-colors hover:bg-espresso"
            >
              Add Bundle to Cart
            </button>
          </FlipPage>
        </HTMLFlipBook>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={flipPrev}
          disabled={pageIndex === 0}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-pearl px-4 py-2 text-sm font-semibold text-espresso transition-colors hover:border-espresso disabled:opacity-40"
        >
          <ArrowLeft size={16} weight="bold" />
          <span>Previous</span>
        </button>

        <p className="hidden text-xs text-soft sm:block">
          Use arrow keys or drag page corners to flip spreads.
        </p>

        <button
          type="button"
          onClick={flipNext}
          disabled={pageIndex >= totalPages - 1}
          className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-pearl transition-colors hover:bg-canopy disabled:opacity-40"
        >
          <span>Next</span>
          <ArrowRight size={16} weight="bold" />
        </button>
      </div>
    </dialog>
  );
}
