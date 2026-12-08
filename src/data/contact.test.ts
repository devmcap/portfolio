import { describe, expect, it } from 'vitest'
import { contactCta, contactLinks, displayUrl } from './contact'
import { profile } from './profile'

describe('displayUrl', () => {
  it('strips protocol, www and trailing slash', () => {
    expect(displayUrl('https://www.linkedin.com/in/someone/')).toBe('linkedin.com/in/someone')
  })

  it('leaves a bare https url without www intact apart from the protocol', () => {
    expect(displayUrl('https://github.com/someone')).toBe('github.com/someone')
  })
})

describe('contact links', () => {
  it('link over https', () => {
    expect(contactLinks.every((l) => l.href.startsWith('https://'))).toBe(true)
  })

  it('points GitHub to the current handle', () => {
    const gitHub = contactLinks.find((l) => l.label === 'GitHub')
    expect(gitHub?.href).toBe(`https://github.com/${profile.handle}`)
  })
})

describe('contact call to action', () => {
  it('points to the same LinkedIn profile as the link list', () => {
    const linkedIn = contactLinks.find((l) => l.label === 'LinkedIn')
    expect(contactCta.href).toBe(linkedIn?.href)
  })
})
