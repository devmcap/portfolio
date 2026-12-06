import { describe, expect, it } from 'vitest'
import { atIntensity, backgroundIntensity, CALM_DUST, CALM_METEORS } from './backgroundIntensity'

describe('backgroundIntensity', () => {
  const vh = 800

  it('is full at the top of the Hero', () => {
    expect(backgroundIntensity(0, vh)).toBe(1)
    expect(backgroundIntensity(vh * 0.4, vh)).toBe(1)
  })

  it('is calm once you scroll past the Hero', () => {
    expect(backgroundIntensity(vh * 1.2, vh)).toBe(0)
    expect(backgroundIntensity(vh * 5, vh)).toBe(0)
  })

  it('fades smoothly and never goes back up while scrolling down', () => {
    let previous = 1
    for (let y = 0; y <= vh * 1.5; y += 10) {
      const value = backgroundIntensity(y, vh)
      expect(value).toBeLessThanOrEqual(previous)
      expect(value).toBeGreaterThanOrEqual(0)
      previous = value
    }
    const middle = backgroundIntensity(vh * 0.85, vh)
    expect(middle).toBeGreaterThan(0)
    expect(middle).toBeLessThan(1)
  })

  it('handles overscroll and a zero-height viewport', () => {
    expect(backgroundIntensity(-50, vh)).toBe(1)
    expect(backgroundIntensity(100, 0)).toBe(1)
  })
})

describe('atIntensity', () => {
  it('mixes the calm value with full strength', () => {
    expect(atIntensity(CALM_DUST, 1)).toBe(1)
    expect(atIntensity(CALM_DUST, 0)).toBe(CALM_DUST)
    expect(atIntensity(0.5, 0.5)).toBe(0.75)
  })

  it('leaves dust visible but almost no meteors when calm', () => {
    expect(CALM_DUST).toBeGreaterThan(0)
    expect(CALM_DUST).toBeLessThan(0.6)
    expect(CALM_METEORS).toBeLessThan(0.2)
  })
})
