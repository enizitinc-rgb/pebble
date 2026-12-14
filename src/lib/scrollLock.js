// Single place to freeze/unfreeze page scroll (Lenis when present, plain overflow otherwise). Ref-counted.
export const lenisRef = { current: null };
let n = 0;
export const lockScroll = () => { if (n++ === 0) { lenisRef.current ? lenisRef.current.stop() : (document.documentElement.style.overflow = "hidden"); } };
export const unlockScroll = () => { n = Math.max(0, n - 1); if (n === 0) { lenisRef.current ? lenisRef.current.start() : (document.documentElement.style.overflow = ""); } };
