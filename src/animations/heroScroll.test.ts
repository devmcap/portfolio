import { describe, expect, it } from 'vitest'
import { combinedBreak, INTRO_BREAK } from './heroScroll'

describe('combinedBreak', () => {
  it('is whole before the intro and the scroll start', () => {
    expect(combinedBreak(0, 0)).toBe(0)
  })

  it('rests at the intro break before scrolling', () => {
    expect(combinedBreak(INTRO_BREAK, 0)).toBe(INTRO_BREAK)
  })

  it('always ends fully broken at the end of the scroll', () => {
    expect(combinedBreak(0, 1)).toBe(1)
    expect(combinedBreak(0.2, 1)).toBe(1)
    expect(combinedBreak(INTRO_BREAK, 1)).toBe(1)
  })

  it('scrolling carries on from the intro instead of starting over', () => {
    expect(combinedBreak(INTRO_BREAK, 0.5)).toBeCloseTo(INTRO_BREAK + (1 - INTRO_BREAK) / 2)
    expect(combinedBreak(INTRO_BREAK, 0.5)).toBeGreaterThan(combinedBreak(0, 0.5))
  })

  it('never goes backwards as either one grows', () => {
    let last = -1
    for (let t = 0; t <= 1; t += 0.1) {
      const value = combinedBreak(INTRO_BREAK * t, t)
      expect(value).toBeGreaterThanOrEqual(last)
      last = value
    }
  })
})
