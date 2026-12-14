import { useEffect, useRef } from "react";
import Cover from "./Cover.jsx";
import PageScene from "./PageScene.jsx";
import { BOOKS } from "../data/books.js";
import { HERO_STORY } from "../data/heroStory.js";
import { prefersReduced } from "../lib/useCan3D.js";

const RAIN = BOOKS.find((b) => b.id === "rain");

// Lightweight CSS-3D book fallback for mobile, low-power devices, reduced motion, or lost WebGL contexts.
export default function Book2D({ chapter = 0, onAdvance }) {
  const tilt = useRef(null);
  const reduced = prefersReduced();
  const open = chapter > 0;
  const spread = HERO_STORY[chapter] || HERO_STORY[0];

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = tilt.current;
        if (!el) return;
        el.style.setProperty("--ry", `${((e.clientX / window.innerWidth) * 2 - 1) * 8}deg`);
        el.style.setProperty("--rx", `${-((e.clientY / window.innerHeight) * 2 - 1) * 5}deg`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const dur = reduced ? "0s" : "0.75s";

  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="[perspective:1400px]">
        <div
          ref={tilt}
          onClick={onAdvance}
          className="relative aspect-[3/4] w-[195px] cursor-pointer sm:w-[235px] lg:w-[270px] [transform-style:preserve-3d]"
          style={{
            transform: `translateX(${open ? "44%" : "0"}) rotateX(var(--rx, 0deg)) rotateY(calc(var(--ry, 0deg) + ${open ? "-6deg" : "-12deg"}))`,
            transition: `transform ${dur} cubic-bezier(.22,1,.36,1)`,
          }}
        >
          <div className="absolute -bottom-6 left-[6%] h-5 w-[88%] rounded-[50%] bg-[#5C4D3C]/25 blur-lg" />
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-r-lg border border-ink/10 bg-[#FAF4E6] shadow-[0_18px_32px_-16px_rgba(31,27,22,0.34)]">
            <div className="h-[62%] w-full">
              <PageScene book={RAIN} i={Math.min(chapter, 2)} />
            </div>
            <div className="flex flex-1 flex-col justify-center p-3">
              <p className="font-mono text-[10px] text-muted">{spread.index}</p>
              <p className="mt-1 font-display text-sm font-normal leading-snug text-espresso">
                {spread.title}
              </p>
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#46320f]/22 to-transparent" />
          </div>
          <div
            className="absolute inset-0 origin-left [transform-style:preserve-3d]"
            style={{
              transform: `rotateY(${open ? -162 : 0}deg)`,
              transition: `transform ${dur} cubic-bezier(.22,1,.36,1)`,
            }}
          >
            <div className="absolute inset-0 [backface-visibility:hidden]">
              <Cover book={RAIN} className="!aspect-auto h-full w-full" />
            </div>
            <div className="absolute inset-0 grid place-items-center rounded-l-lg border border-ink/10 bg-linen p-4 text-center font-display text-sm text-soft [backface-visibility:hidden] [transform:rotateY(180deg)]">
              This book belongs to ________
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
