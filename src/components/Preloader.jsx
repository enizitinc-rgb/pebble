import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Logo from "./Logo.jsx";
import { EASE } from "../lib/motion.js";

// Shares layoutId="brand-logo" with Navbar so the animated vector logo glides into the sticky header.
export default function Preloader({ done }) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[60] grid place-items-center bg-pearl"
          exit={{ opacity: 0, transition: { duration: 0.35, ease: EASE } }}
        >
          <motion.div
            layoutId="brand-logo"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="w-44 sm:w-56"
          >
            <Logo animate="intro" className="h-auto w-full" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
