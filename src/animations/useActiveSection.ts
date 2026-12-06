import { useEffect, useState } from 'react'
import { activeSection } from './activeSection'
import { ScrollTrigger } from './gsap'

/**
 * id of the section currently in view (or null), checked on every scroll.
 * A page-wide ScrollTrigger is used so it updates with Lenis (which drives
 * ScrollTrigger) and with native scroll under reduced motion, and it
 * re-measures after refreshes such as the Hero's pin being set up.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(' ')

  useEffect(() => {
    const sectionIds = key.split(' ')
    const update = () => {
      const sections = sectionIds.flatMap((id) => {
        const element = document.getElementById(id)
        if (!element) return []
        const { top, bottom } = element.getBoundingClientRect()
        return [{ id, top, bottom }]
      })
      const viewportHeight = window.innerHeight
      const root = document.documentElement
      const atBottom = window.scrollY + viewportHeight >= root.scrollHeight - 2
      setActive(activeSection(sections, viewportHeight, atBottom))
    }

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: update,
      onRefresh: update,
    })
    update()
    return () => trigger.kill()
  }, [key])

  return active
}
