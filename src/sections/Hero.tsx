import { lazy, Suspense, useRef, useState } from 'react'
import { gsap, useGSAP } from '../animations/gsap'
import { combinedBreak, HERO_SCROLL_ID, INTRO_BREAK, NAME_LABEL } from '../animations/heroScroll'
import type { CloudBreak } from '../components/HeroCloud'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'
import typography from '../styles/typography.module.css'
import styles from './Hero.module.css'

// three.js is heavy: load the cloud in its own chunk, after the page.
const HeroCloud = lazy(() => import('../components/HeroCloud'))

/** Terminal-style shortcuts, in English like the nav links. */
const shortcuts = [
  { id: 'projects', label: 'projects' },
  { id: 'contact', label: 'contact' },
] as const

/**
 * Pinned intro. The name is readable from the first frame: it sits above the
 * cloud, and on load the cloud opens part of the way on its own, swirling
 * around the name. Scrolling (scrub) carries on from there: the cloud breaks
 * the rest of the way, then the content shrinks and fades.
 */
export function Hero() {
  const { lang } = useLanguage()
  const root = useRef<HTMLElement>(null)
  // Under reduced motion there is no cloud at all (and three.js is never downloaded).
  const [showCloud] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  // GSAP writes it, the cloud's physics reads it on every frame.
  const cloudBreak = useRef<CloudBreak>({ progress: 0 })

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion) return

      // Two sources move the cloud: a timed intro and the scroll.
      const intro = { value: 0 }
      const scroll = { value: 0 }
      const sync = () => {
        cloudBreak.current.progress = combinedBreak(intro.value, scroll.value)
      }

      gsap.to(intro, {
        value: INTRO_BREAK,
        duration: 1.6,
        delay: 0.4,
        ease: 'power2.out',
        onUpdate: sync,
      })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: HERO_SCROLL_ID,
          trigger: root.current,
          start: 'top top',
          end: '+=115%',
          pin: true,
          scrub: true,
        },
      })

      timeline
        .to(scroll, { value: 1, duration: 1, onUpdate: sync }, 0)
        // The hint has done its job once you scroll: it fades straight away.
        .to('[data-hero-hint]', { opacity: 0, duration: 0.2 }, 0)
        // The cloud is gone: where the logo link scrolls to.
        .addLabel(NAME_LABEL, 1)
        // A short hold with the name alone, then the content leaves.
        .to('[data-hero-content]', {
          scale: 0.85,
          opacity: 0,
          transformOrigin: 'left center',
          duration: 0.8,
          delay: 0.2,
        })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className={styles.hero}>
      <div data-hero-content className={styles.content}>
        <p className={`${typography.label} ${styles.role}`}>{profile.role}</p>
        <h1 className={styles.title}>{profile.name}</h1>
        <p className={styles.tagline}>{profile.tagline[lang]}</p>
        <ul className={styles.shortcuts}>
          {shortcuts.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={styles.shortcut}>
                <span aria-hidden="true">→ </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {showCloud && (
        <Suspense fallback={null}>
          <HeroCloud cloudBreak={cloudBreak} />
        </Suspense>
      )}
      <p data-hero-hint className={styles.hint} aria-hidden="true">
        scroll ↓
      </p>
    </section>
  )
}
