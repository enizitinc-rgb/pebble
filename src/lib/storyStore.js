// Zero-re-render mutable state bridge between GSAP ScrollTrigger and React Three Fiber useFrame.
// GSAP tweens these scalar properties directly; R3F reads and damps them every animation frame.

export const STORY_ACTS = [
  { id: "act-1", numeral: "I", title: "The Quiet Pebble", progress: 0.0 },
  { id: "act-2", numeral: "II", title: "Monsoon Pop-Up", progress: 0.34 },
  { id: "act-3", numeral: "III", title: "Reading Worlds", progress: 0.67 },
  { id: "act-4", numeral: "IV", title: "Read & Hold", progress: 1.0 },
];

export const INITIAL_STORY_STATE = {
  progress: 0,
  cameraT: 0,
  lookAtT: 0,
  pebbleRipple: 0,
  heroBookLift: 1,
  bookOpen: 0,
  pageCurl: 0,
  popupUnfold: 0,
  rainIntensity: 0,
  gallerySpread: 0,
  galleryFocus: 1, // 0 = Ages 2-3 (Moo), 1 = Ages 4-5 (Rain), 2 = Ages 6-7+ (Clockmaker)
  galleryHoverFocus: null, // Optional interactive hover override in Act III
  tabletReveal: 0,
  bedtimeWarmth: 0,
  bedtimeMode: null, // null = scroll-driven, 0 = daylight travel, 1 = cozy bedtime lamp
  gustImpulse: 0, // Interactive Act II monsoon breeze/splash pulse
  activeAct: 0,
};

export const storyStore = { ...INITIAL_STORY_STATE };

export const storyPointer = { x: 0, y: 0 };

export function resetStoryStore() {
  Object.assign(storyStore, INITIAL_STORY_STATE);
}

export function getActIndex(progress) {
  if (progress < 0.22) return 0;
  if (progress < 0.5) return 1;
  if (progress < 0.76) return 2;
  return 3;
}

export function syncActiveAct(progress) {
  const next = getActIndex(progress);
  if (next !== storyStore.activeAct) {
    storyStore.activeAct = next;
    window.dispatchEvent(new CustomEvent("pebble:act-change", { detail: { act: next } }));
  }
}
