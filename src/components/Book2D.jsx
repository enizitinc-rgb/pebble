import { useEffect, useRef, useState } from "react";
import Cover from "./Cover.jsx";
import PageScene from "./PageScene.jsx";
import { BOOKS } from "../data/books.js";
import { prefersReduced } from "../lib/useCan3D.js";

const RAIN = BOOKS.find((b) => b.id === "rain");

// Lightweight CSS-3D book fallback for mobile, low-power devices, reduced motion, or lost WebGL contexts.
export default function Book2D() {
  const [open, setOpen] = useState(false);
  const tilt = useRef(null);
  const reduced = prefersReduced();

  useEffect(() => {
    const t = () => setOpen((o) => !o);
    window.addEventListener("pebble:toggle-book", t);
    return () => window.removeEventListener("pebble:toggle-book", t);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("pebble:book-state", { detail: { open } }));
  }, [open]);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = tilt.current;
        if (!el) return;
        el.style.setProperty("--ry", `${(e.clientX / window.innerWidth * 2 - 1) * 10}deg`);
        el.style.setProperty("--rx", `${-(e.clientY / window.innerHeight * 2 - 1) * 6}deg`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const dur = reduced ? "0s" : "0.9s";

  return (
    <div className="flex h-full w-full items-center justify-center">
      <div style={{ transform: "scale(calc(1 - var(--p, 0) * 0.2))" }}>
        <div className="[perspective:1400px]">
          <div
            ref={tilt}
            onClick={() => setOpen((o) => !o)}
            className="relative aspect-[3/4] w-[195px] cursor-pointer sm:w-[235px] lg:w-[270px] [transform-style:preserve-3d]"
            style={{
              transform: `translateX(${open ? "44%" : "0"}) rotateX(var(--rx, 0deg)) rotateY(calc(var(--ry, 0deg) + ${open ? "-8deg" : "-14deg"}))`,
              transition: `transform ${dur} cubic-bezier(.22,1,.36,1)`,
            }}
          >
            <div className="absolute -bottom-6 left-[6%] h-5 w-[88%] rounded-[50%] bg-[#5C4D3C]/30 blur-lg" />
            <div className="absolute inset-0 overflow-hidden rounded-r-lg bg-[#FAF4E6] shadow-[0_22px_36px_-18px_rgba(35,31,27,0.42)]">
              <PageScene book={RAIN} i={2} />
              <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#46320f]/28 to-transparent" />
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
              <div className="absolute inset-0 grid place-items-center rounded-l-lg bg-linen p-4 text-center font-display text-sm text-soft [backface-visibility:hidden] [transform:rotateY(180deg)]">
                This book belongs to ________
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
