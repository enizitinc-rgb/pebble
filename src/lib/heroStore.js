// Plain mutable stores read inside useFrame (no React re-renders).
export const heroStore = {
  p: 0, // 0 → 1 scroll progress through the Hero story runway
  chapter: 0, // 0 (cover) → 4 (final spread)
};

export const pointer = { x: 0, y: 0 }; // normalised -1..1 cursor position
