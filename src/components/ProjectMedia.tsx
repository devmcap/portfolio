import { useEffect, useRef, useState } from 'react'
import { previewMode, shouldPlay, type PreviewMode } from '../animations/projectPreview'
import type { ProjectImage } from '../data/projects'
import styles from './ProjectMedia.module.css'

// How much of the card must be on screen to play on touch screens.
const IN_VIEW_THRESHOLD = 0.6

function currentMode(): PreviewMode {
  return previewMode({
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    canHover: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  })
}

/**
 * A project's poster image, with its demo video layered on top.
 * The video is not downloaded until it first has to play (preload="none" and
 * no src until then), so the page loads no heavier than with the image alone.
 * `active` comes from the card: hovered or focused.
 */
export function ProjectMedia({
  image,
  video,
  alt,
  active,
  className,
}: {
  image: ProjectImage
  video?: string
  alt: string
  active: boolean
  className?: string
}) {
  const [mode] = useState(currentMode)
  const [inView, setInView] = useState(false)
  // Set once, the first time it should play; from then on the src stays.
  const [loaded, setLoaded] = useState(false)
  const [visible, setVisible] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const hasVideo = video !== undefined && mode !== 'off'
  const play = hasVideo && shouldPlay(mode, { active, inView })

  // Touch screens: play while the card is mostly on screen.
  useEffect(() => {
    if (!hasVideo || mode !== 'in-view' || !root.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: IN_VIEW_THRESHOLD,
    })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [hasVideo, mode])

  // Adjusting state while rendering (not in an effect): React re-renders straight away.
  if (play && !loaded) setLoaded(true)

  useEffect(() => {
    const element = videoRef.current
    if (!element || !loaded) return
    if (play) {
      // Rejected if the browser blocks it: the poster simply stays.
      element.play().catch(() => setVisible(false))
    } else {
      element.pause() // fires "pause", which hides the video again
      // Next time it starts from the beginning, like a fresh demo.
      element.currentTime = 0
    }
  }, [play, loaded])

  return (
    <div ref={root} className={`${styles.media} ${className ?? ''}`} data-playing={visible || undefined}>
      <img
        className={styles.poster}
        src={image.src}
        width={image.width}
        height={image.height}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
      {hasVideo && (
        <video
          ref={videoRef}
          className={styles.video}
          src={loaded ? video : undefined}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setVisible(true)}
          onPause={() => setVisible(false)}
        />
      )}
    </div>
  )
}
