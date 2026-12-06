/** Where a section sits relative to the viewport, in px (like getBoundingClientRect). */
export interface SectionBox {
  id: string
  top: number
  bottom: number
}

/** A section becomes active once its top passes this fraction of the viewport height. */
export const PROBE = 0.4

/**
 * Which nav section is "current": the last one whose top has scrolled past
 * the probe line. null while none has (still in the Hero). When the page is
 * scrolled to the very bottom, the last section wins even if it's too short
 * to ever reach the probe line.
 *
 * @param sections in page order
 */
export function activeSection(
  sections: readonly SectionBox[],
  viewportHeight: number,
  atBottom: boolean,
): string | null {
  const last = sections.at(-1)
  if (atBottom && last && last.top < viewportHeight) return last.id

  const probe = viewportHeight * PROBE
  let active: string | null = null
  for (const section of sections) {
    if (section.top <= probe) active = section.id
  }
  return active
}
