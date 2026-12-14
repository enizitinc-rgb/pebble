import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useCan3D } from "../lib/useCan3D.js";
import ErrorBoundary from "./ErrorBoundary.jsx";
import Book2D from "./Book2D.jsx";

const HeroScene = lazy(() => import("./HeroScene.jsx"));

// Stage for the Hero 3D hardcover book; falls back to CSS-3D Book2D on mobile/low-power/reduced motion.
export default function Hero3DCanvas({ onReady, chapter = 0, onAdvance }) {
  const wrap = useRef(null);
  const can3D = useCan3D();
  const [onScreen, setOnScreen] = useState(true);
  const [lost, setLost] = useState(false);
  const [failed, setFailed] = useState(false);
  const use3D = can3D && !failed;

  useEffect(() => {
    const el = wrap.current;
    const hero = el?.closest("section") || el?.parentElement;
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!use3D) onReady?.();
  }, [use3D, onReady]);

  const onFail = useCallback(() => setFailed(true), []);
  const onLost = useCallback(() => setLost(true), []);
  const onRestored = useCallback(() => setLost(false), []);

  return (
    <div
      ref={wrap}
      id="hero-3d-canvas"
      className="relative h-[310px] w-full sm:h-[365px] lg:h-[410px]"
    >
      {use3D && (
        <ErrorBoundary onError={onFail} fallback={null}>
          <Suspense fallback={null}>
            <div className={`absolute inset-0 ${lost ? "invisible" : ""}`} aria-hidden="true">
              <HeroScene
                active={onScreen && !lost}
                onReady={onReady}
                onLost={onLost}
                onRestored={onRestored}
              />
            </div>
          </Suspense>
        </ErrorBoundary>
      )}
      {(!use3D || lost) && <Book2D chapter={chapter} onAdvance={onAdvance} />}
    </div>
  );
}
