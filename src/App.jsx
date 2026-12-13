import { useCallback, useEffect, useState } from "react";
import { LayoutGroup } from "motion/react";
import Preloader from "./components/Preloader.jsx";
import Navbar from "./components/Navbar.jsx";
import StoryStage from "./components/story/StoryStage.jsx";
import SpecBar from "./components/SpecBar.jsx";
import AgeShelf from "./components/AgeShelf.jsx";
import Matchmaker from "./components/Matchmaker.jsx";
import TrustBar from "./components/TrustBar.jsx";
import Footer from "./components/Footer.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import { lockScroll, unlockScroll } from "./lib/scrollLock.js";

const MIN_MS = 750;
const MAX_MS = 1200; // Smooth preloader reveal capped at 1.2s

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [minDone, setMinDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  const onSceneReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    const a = setTimeout(() => setMinDone(true), MIN_MS);
    const b = setTimeout(() => setTimedOut(true), MAX_MS);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const ready = timedOut || (sceneReady && minDone);

  useEffect(() => {
    if (ready) return;
    lockScroll();
    return unlockScroll;
  }, [ready]);

  return (
    <LayoutGroup>
      <a
        href="#shelf"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:text-pearl"
      >
        Skip to books
      </a>
      <SmoothScroll />
      <Preloader done={ready} />
      <Navbar ready={ready} />
      <main id="scroll-root" className="bg-pearl">
        <StoryStage ready={ready} onSceneReady={onSceneReady} />
        <SpecBar />
        <AgeShelf />
        <Matchmaker />
        <TrustBar />
      </main>
      <Footer />
    </LayoutGroup>
  );
}
