/**
 * How a project card's demo video starts:
 * - 'hover': on devices with a mouse, while the card is hovered or focused.
 * - 'in-view': on touch screens (no hover), while the card is mostly on screen.
 * - 'off': under reduced motion: only the poster, the video is never downloaded.
 */
export type PreviewMode = 'off' | 'hover' | 'in-view'

export function previewMode({
  reducedMotion,
  canHover,
}: {
  reducedMotion: boolean
  canHover: boolean
}): PreviewMode {
  if (reducedMotion) return 'off'
  return canHover ? 'hover' : 'in-view'
}

/** Whether the video should be playing right now. */
export function shouldPlay(
  mode: PreviewMode,
  { active, inView }: { active: boolean; inView: boolean },
): boolean {
  if (mode === 'hover') return active
  if (mode === 'in-view') return inView
  return false
}
