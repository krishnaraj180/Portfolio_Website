export const GRAPHICS_QUALITY = { high: { dpr: 1.5, particles: 64, segments: 96, label: "High" }, medium: { dpr: 1.15, particles: 40, segments: 64, label: "Balanced" }, low: { dpr: 1, particles: 20, segments: 32, label: "Light" } };

export function getInitialGraphicsQuality() {
  if (typeof window === "undefined") return "medium";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "low";
  if (window.matchMedia("(pointer: coarse)").matches) return "low";
  return "high";
}
