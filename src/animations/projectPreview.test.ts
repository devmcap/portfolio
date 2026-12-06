import { describe, expect, it } from 'vitest'
import { previewMode, shouldPlay } from './projectPreview'

describe('previewMode', () => {
  it('is off under reduced motion, whatever the device', () => {
    expect(previewMode({ reducedMotion: true, canHover: true })).toBe('off')
    expect(previewMode({ reducedMotion: true, canHover: false })).toBe('off')
  })

  it('plays on hover with a mouse, and in view on touch screens', () => {
    expect(previewMode({ reducedMotion: false, canHover: true })).toBe('hover')
    expect(previewMode({ reducedMotion: false, canHover: false })).toBe('in-view')
  })
})

describe('shouldPlay', () => {
  it('follows hover/focus in hover mode, ignoring the viewport', () => {
    expect(shouldPlay('hover', { active: true, inView: false })).toBe(true)
    expect(shouldPlay('hover', { active: false, inView: true })).toBe(false)
  })

  it('follows the viewport in in-view mode', () => {
    expect(shouldPlay('in-view', { active: false, inView: true })).toBe(true)
    expect(shouldPlay('in-view', { active: true, inView: false })).toBe(false)
  })

  it('never plays when off', () => {
    expect(shouldPlay('off', { active: true, inView: true })).toBe(false)
  })
})
