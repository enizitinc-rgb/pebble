// Single place to freeze/unfreeze page scroll (Lenis when present, plain overflow otherwise). Ref-counted.
export const lenisRef = { current: null };
let lockCount = 0;

export const lockScroll = () => {
  if (lockCount++ === 0) {
    if (lenisRef.current) {
      lenisRef.current.stop();
    } else {
      document.documentElement.style.overflow = "hidden";
    }
  }
};

export const unlockScroll = () => {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.style.overflow = "";
    lenisRef.current?.start();
  }
};
