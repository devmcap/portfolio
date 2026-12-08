import { describe, expect, it } from 'vitest'
import { profile } from './profile'
import { projects } from './projects'

describe('projects data', () => {
  it('has unique ids (used as React keys)', () => {
    const ids = projects.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has no empty titles', () => {
    expect(projects.every((p) => p.title.trim().length > 0)).toBe(true)
  })

  it('links every repo and demo over https', () => {
    expect(projects.every((p) => p.repo.startsWith('https://'))).toBe(true)
    expect(projects.every((p) => p.demo === undefined || p.demo.startsWith('https://'))).toBe(true)
  })

  // A retired GitHub username can be claimed by someone else, so repo links
  // must use the current handle instead of relying on GitHub's redirect.
  it('links GitHub repos under the current handle', () => {
    const gitHubRepos = projects.map((p) => p.repo).filter((url) => url.startsWith('https://github.com/'))
    expect(gitHubRepos.every((url) => url.startsWith(`https://github.com/${profile.handle}/`))).toBe(true)
  })

  it('lists the habit tracker first', () => {
    expect(projects[0]?.id).toBe('habit-tracker')
  })

  it.each(projects.filter((p) => p.image))('$id image points into public/projects/ with a real size', ({ image }) => {
    if (!image) return
    expect(image.src).toMatch(/^\/projects\/[\w-]+\.(webp|png|jpg)$/)
    expect(image.width).toBeGreaterThan(0)
    expect(image.height).toBeGreaterThan(0)
  })

  it.each(projects.filter((p) => p.video))('$id video is an MP4 in public/projects/ with a poster image', ({ video, image }) => {
    expect(video).toMatch(/^\/projects\/[\w-]+\.mp4$/)
    expect(image).toBeDefined()
  })
})
