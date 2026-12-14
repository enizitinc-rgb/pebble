import { forwardRef, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import Cover from "./Cover.jsx";
import PageScene from "./PageScene.jsx";
import { inr } from "../data/books.js";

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
      className="m-auto w-[min(94vw,860px)] overflow-visible rounded-2xl border border-ink/10 bg-pearl p-5 text-espresso shadow-[0_16px_40px_rgba(31,27,22,0.14)] sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h1 id="look-inside-title" className="font-display text-xl font-normal sm:text-2xl">
            {book.title}
          </h1>
          <p className="mt-1 font-mono text-xs tabular-nums text-muted" aria-live="polite">
            Page {pageIndex + 1} of {totalPages} · Drag any corner to flip
          </p>
        </div>

        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          aria-label="Close preview"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink/10 bg-linen text-espresso transition-colors duration-150 hover:bg-sand"
        >
          <X size={16} weight="regular" />
        </button>
      </div>

      {/* Interactive react-pageflip book stage */}
      <div className="flex justify-center overflow-hidden rounded-xl border border-ink/10 bg-linen px-2 py-6 sm:px-6">
        <HTMLFlipBook
          ref={flipRef}
          width={310}
          height={410}
          size="stretch"
          minWidth={220}
          maxWidth={360}
          minHeight={290}
          maxHeight={460}
          maxShadowOpacity={0.3}
          showCover
          mobileScrollSupport
          useMouseEvents
          onFlip={(e) => setPageIndex(e.data)}
        >
          {/* Page 1: Front Cover */}
          <FlipPage className="!bg-transparent">
            <Cover book={book} className="!aspect-auto h-full w-full !rounded-r-lg !rounded-l-none" />
          </FlipPage>

          {/* Page 2: Endpaper / Belongs to */}
          <FlipPage className="flex flex-col items-center justify-center border-r border-ink/10 p-6 text-center">
            <span className="font-mono text-xs text-muted">
              Pebble Tree Press
            </span>
            <p className="mt-4 font-display text-2xl font-normal text-espresso">{book.title}</p>
            <p className="mt-1 text-sm text-soft">by {book.author}</p>
            <div className="mt-10 w-4/5 border-t border-ink/10 pt-6">
              <p className="font-display text-sm text-soft">This book belongs to</p>
              <div className="mx-auto mt-6 h-px w-40 bg-ink/25" />
            </div>
          </FlipPage>

          {/* Page 3: Spread 1 Illustration */}
          <FlipPage className="relative border-r border-ink/10">
            <PageScene book={book} i={0} />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/15 to-transparent" />
          </FlipPage>

          {/* Page 4: Spread 1 Story Text */}
          <FlipPage className="relative flex flex-col justify-center p-6">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent" />
            <span className="font-mono text-xs text-muted">
              Chapter one
            </span>
            <p className="mt-3 font-display text-2xl font-normal leading-snug text-espresso">
              {book.blurb}
            </p>
            <p className="mt-4 text-sm leading-6 text-soft">
              Set for reading aloud, with short rhythmic lines, gentle pauses, and warm details for small fingers to point at on every spread.
            </p>
          </FlipPage>

          {/* Page 5: Spread 2 Illustration */}
          <FlipPage className="relative border-r border-ink/10">
            <PageScene book={book} i={2} />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/15 to-transparent" />
          </FlipPage>

          {/* Page 6: Final CTA Page */}
          <FlipPage className="relative flex flex-col items-center justify-center p-6 text-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent" />
            <span className="font-mono text-xs text-muted">
              Soy-ink printed paperback
            </span>
            <p className="mt-4 font-display text-2xl font-normal leading-snug text-espresso">
              Ready for bedtime?
            </p>
            <p className="mt-2 text-sm text-soft">
              Thick matte pages and rounded corners, shipped to your doorstep across India.
            </p>
            <p className="mt-5 font-sans text-3xl font-medium tabular-nums text-espresso">
              {inr(book.paperback)}
            </p>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("pebble:add-to-cart", {
                    detail: { id: book.id, title: book.title, format: "paperback" },
                  }),
                );
                dialogRef.current?.close();
              }}
              className="mt-5 h-10 rounded-lg bg-canopy px-5 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-[#14261D] active:scale-[0.98]"
            >
              Add paperback to cart
            </button>
          </FlipPage>
        </HTMLFlipBook>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={flipPrev}
          disabled={pageIndex === 0}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-ink/10 bg-pearl px-4 text-sm font-medium text-espresso transition-colors duration-150 hover:border-ink/25 disabled:opacity-40"
        >
          <ArrowLeft size={16} weight="regular" />
          <span>Previous</span>
        </button>

        <p className="hidden text-xs text-muted sm:block">
          Arrow keys or drag corners to turn pages
        </p>

        <button
          type="button"
          onClick={flipNext}
          disabled={pageIndex >= totalPages - 1}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-[#14261D] disabled:opacity-40"
        >
          <span>Next</span>
          <ArrowRight size={16} weight="regular" />
        </button>
      </div>
    </dialog>
  );
}
