import { useCallback, useEffect, useState } from "react";
import { LayoutGroup } from "motion/react";
import Preloader from "./components/Preloader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import MarqueeRibbon from "./components/MarqueeRibbon.jsx";
import WaveDivider from "./components/WaveDivider.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import AgeShelf from "./components/AgeShelf.jsx";
import BookBentoGrid from "./components/BookBentoGrid.jsx";
import AboutUs from "./components/AboutUs.jsx";
import WhyReadAndHold from "./components/WhyReadAndHold.jsx";
import Matchmaker from "./components/Matchmaker.jsx";
import TrustBar from "./components/TrustBar.jsx";
import Footer from "./components/Footer.jsx";
import { lockScroll, unlockScroll } from "./lib/scrollLock.js";

const MIN_MS = 750;
const MAX_MS = 1200;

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:text-pearl"
      >
        Skip to books
      </a>
      <SmoothScroll />
      <Preloader done={ready} />
      <Navbar ready={ready} />
      <main id="scroll-root">
        <Hero ready={ready} onSceneReady={onSceneReady} />
        <MarqueeRibbon />
        <AgeShelf />
        <WaveDivider fill="#F3EEE4" bg="#FAF8F4" />
        <BookBentoGrid />
        <WaveDivider fill="#FAF8F4" bg="#F3EEE4" flip />
        <AboutUs />
        <WaveDivider fill="#F3EEE4" bg="#FAF8F4" />
        <WhyReadAndHold />
        <WaveDivider fill="#FAF8F4" bg="#F3EEE4" flip />
        <Matchmaker />
        <WaveDivider fill="#F3EEE4" bg="#FAF8F4" />
        <TrustBar />
        <WaveDivider fill="#EAE3D5" bg="#F3EEE4" />
      </main>
      <Footer />
    </LayoutGroup>
  );
}
