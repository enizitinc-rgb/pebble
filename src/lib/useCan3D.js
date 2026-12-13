import { useEffect, useState } from "react";

export const prefersReduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function detectTier() {
  if (matchMedia("(max-width: 1023px)").matches || prefersReduced()) return "none";
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return "none";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    return "none";
  }
  const cores = navigator.hardwareConcurrency || 8;
  const mem = navigator.deviceMemory || 8;
  if (cores <= 4 || mem <= 4) return "medium";
  return "high";
}

// Returns "high" | "medium" | "none" for progressive 3D quality scaling.
export function use3DTier() {
  const [tier, setTier] = useState(detectTier);
  useEffect(() => {
    const qs = [
      matchMedia("(max-width: 1023px)"),
      matchMedia("(prefers-reduced-motion: reduce)"),
    ];
    const on = () => setTier(detectTier());
    qs.forEach((q) => q.addEventListener("change", on));
    return () => qs.forEach((q) => q.removeEventListener("change", on));
  }, []);
  return tier;
}

// Backwards-compatible boolean hook
export function useCan3D() {
  return use3DTier() !== "none";
}
