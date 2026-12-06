import { describe, expect, it } from 'vitest'
import { activeSection, type SectionBox } from './activeSection'

const VH = 1000

/** Three stacked sections, shifted by how far the page has scrolled past `about`. */
function page(offset: number): SectionBox[] {
  return [
    { id: 'about', top: 1200 - offset, bottom: 2200 - offset },
    { id: 'projects', top: 2200 - offset, bottom: 3400 - offset },
    { id: 'contact', top: 3400 - offset, bottom: 3800 - offset },
  ]
}

describe('activeSection', () => {
  it('is null while still in the Hero', () => {
    expect(activeSection(page(0), VH, false)).toBeNull()
  })

  it('activates a section once its top passes the probe line', () => {
    expect(activeSection(page(799), VH, false)).toBeNull()
    expect(activeSection(page(800), VH, false)).toBe('about')
  })

  it('moves on to the next section', () => {
    expect(activeSection(page(2000), VH, false)).toBe('projects')
  })

  it('picks the last section at the bottom of the page, even if it is short', () => {
    // contact's top is at 600px, below the 400px probe line
    expect(activeSection(page(2800), VH, false)).toBe('projects')
    expect(activeSection(page(2800), VH, true)).toBe('contact')
  })

  it('ignores atBottom when the last section is not on screen', () => {
    expect(activeSection(page(0), VH, true)).toBeNull()
  })

  it('handles no sections', () => {
    expect(activeSection([], VH, true)).toBeNull()
  })
})
