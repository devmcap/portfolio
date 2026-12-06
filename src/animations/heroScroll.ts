import { ScrollTrigger } from './gsap'

/** id of the Hero's pinned ScrollTrigger, so others can find it. */
export const HERO_SCROLL_ID = 'hero'
/** Label in the Hero timeline where the name is in full view. */
export const NAME_LABEL = 'name'

/**
 * How far the cloud opens on its own on load (0 = whole, 1 = gone): enough to
 * clear the name, while the puffs still swirl around it. Scrolling does the rest.
 */
export const INTRO_BREAK = 0.4

/**
 * Cloud break from the timed intro and the scroll, both 0–1-ish. The scroll
 * carries on from wherever the intro is, so it always ends fully broken at 1
 * and never jumps back while the intro is still playing.
 */
export function combinedBreak(intro: number, scroll: number): number {
  return intro + (1 - intro) * scroll
}

/**
 * Scroll position (px) where the name is in full view, or undefined when the
 * Hero has no scroll animation (reduced motion): then the top already shows it.
 */
export function nameScrollPosition(): number | undefined {
  return ScrollTrigger.getById(HERO_SCROLL_ID)?.labelToScroll(NAME_LABEL)
}
