import type { RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP } from './gsap'

/** A short lift and a quick fade: the content arrives without making you wait. */
const RISE = 24
const DURATION = 0.6
/** Delay between siblings that scroll into view together. */
const STAGGER = 0.08

/**
 * Fades and lifts every `[data-reveal]` element inside `scope` as it
 * scrolls into view. Elements entering together are batched and staggered.
 */
export function useReveal(scope: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion) return

      const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      if (!elements.length) return

      gsap.set(elements, { y: RISE, opacity: 0 })
      ScrollTrigger.batch(elements, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: DURATION,
            ease: 'power2.out',
            stagger: STAGGER,
            overwrite: true,
          }),
      })
    },
    { scope },
  )
}
