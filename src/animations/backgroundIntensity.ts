/**
 * How loud the background (dust + meteors) is at a scroll position.
 * Full over the Hero, then it fades so the content wins while you read.
 * Plain numbers in, a number out: cheap enough to call every frame.
 */

/** Scrolled past this share of the viewport, the calming starts... */
const FADE_START = 0.5
/** ...and by this share it is fully calm. */
const FADE_END = 1.2

/** Dust alpha multiplier once calm (1 = Hero strength). */
export const CALM_DUST = 0.35
/** Meteor spawn-rate multiplier once calm: one now and then, not every ~6 s. */
export const CALM_METEORS = 0.08

/** 1 over the Hero, easing smoothly down to 0 once you are reading. */
export function backgroundIntensity(scrollY: number, viewportHeight: number): number {
  if (viewportHeight <= 0) return 1
  const progress = (scrollY / viewportHeight - FADE_START) / (FADE_END - FADE_START)
  const t = Math.min(1, Math.max(0, progress))
  // Smoothstep, so the change has no visible start or end.
  return 1 - t * t * (3 - 2 * t)
}

/** Mixes a layer's calm value with its full one by the intensity. */
export function atIntensity(calm: number, intensity: number): number {
  return calm + (1 - calm) * intensity
}
