// Story spreads for "Pebble’s First Rain", synced to Hero scroll progress (0 → 1).
export const HERO_STORY = [
  {
    id: "cover",
    index: "Cover",
    at: 0,
    title: "Stories small hands won’t want to put down",
    body: "Screen-free Indian picture books for ages 2–7+. Printed in Mumbai on thick matte soy-ink paper for small hands to hold at bedtime.",
    cue: "Scroll to read Pebble’s First Rain",
  },
  {
    id: "spread-1",
    index: "Spread 01 / 04",
    at: 0.24,
    title: "A monsoon plum sky",
    body: "The clouds rolled in over the mango lane, low and cool. One fat raindrop landed right on Pebble’s nose.",
    cue: "Keep scrolling to turn the page",
  },
  {
    id: "spread-2",
    index: "Spread 02 / 04",
    at: 0.50,
    title: "Out came the coral umbrella",
    body: "Two yellow boots, one bright coral umbrella. Splash, drip, puddle — every stone on the lane became a tiny monsoon sea.",
    cue: "Keep scrolling to turn the page",
  },
  {
    id: "spread-3",
    index: "Spread 03 / 04",
    at: 0.76,
    title: "A paper boat sets sail",
    body: "Fold once, fold twice, set it on the stream. The little paper boat raced past a surprised green frog toward the banyan corner.",
    cue: "One last page",
  },
  {
    id: "spread-4",
    index: "Spread 04 / 04",
    at: 0.96,
    title: "Warm milk by the window",
    body: "When the rain softened to a whisper, wet boots rested by the door. The paper boat dried on the sill, ready for tomorrow.",
    cue: "Continue to the book shelf",
  },
];

export function getStoryChapter(progress) {
  if (progress < 0.14) return 0;
  if (progress < 0.38) return 1;
  if (progress < 0.64) return 2;
  if (progress < 0.87) return 3;
  return 4;
}
