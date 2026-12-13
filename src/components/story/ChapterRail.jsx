import { useEffect, useState } from "react";
import { CaretDown, CaretUp } from "@phosphor-icons/react";
import { STORY_ACTS } from "../../lib/storyStore.js";

export default function ChapterRail({ visible, onSelectAct }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onAct = (e) => setActive(e.detail?.act ?? 0);
    window.addEventListener("pebble:act-change", onAct);
    return () => window.removeEventListener("pebble:act-change", onAct);
  }, []);

  if (!visible) return null;

  const goPrev = () => {
    const nextIdx = Math.max(0, active - 1);
    onSelectAct(STORY_ACTS[nextIdx].progress);
  };

  const goNext = () => {
    if (active < STORY_ACTS.length - 1) {
      onSelectAct(STORY_ACTS[active + 1].progress);
    } else {
      document.getElementById("shelf")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Story chapters"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex"
    >
      <button
        type="button"
        onClick={goPrev}
        disabled={active === 0}
        aria-label="Previous chapter"
        className="mb-1 grid h-7 w-7 place-items-center rounded-full text-espresso/60 transition-colors hover:bg-espresso/5 hover:text-espresso disabled:opacity-25"
      >
        <CaretUp size={15} weight="bold" />
      </button>

      <div className="relative flex flex-col items-end gap-3 py-1">
        {/* Vertical track line behind dots */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-[9px] top-3 w-[1.5px] bg-espresso/10"
        />

        {STORY_ACTS.map((act, idx) => {
          const isCurrent = idx === active;
          const isPast = idx < active;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onSelectAct(act.progress)}
              aria-current={isCurrent ? "step" : undefined}
              className="group relative flex items-center gap-2.5 rounded-full py-1 pl-3 pr-1 text-right transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopy"
            >
              <span
                className={`text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 ${
                  isCurrent
                    ? "translate-x-0 opacity-100 text-espresso"
                    : "translate-x-2 opacity-0 text-soft group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {act.numeral}. {act.title}
              </span>
              <span
                className={`relative z-10 block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "h-3 w-3 bg-canopy ring-4 ring-canopy/20"
                    : isPast
                      ? "h-2 w-2 bg-canopy/55 group-hover:bg-coral"
                      : "h-2 w-2 bg-espresso/25 group-hover:bg-coral"
                }`}
              />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={goNext}
        aria-label={active < STORY_ACTS.length - 1 ? "Next chapter" : "Continue to shelf"}
        className="mt-1 grid h-7 w-7 place-items-center rounded-full text-espresso/60 transition-colors hover:bg-espresso/5 hover:text-espresso"
      >
        <CaretDown size={15} weight="bold" />
      </button>
    </nav>
  );
}
