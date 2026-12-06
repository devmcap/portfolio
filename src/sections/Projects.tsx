import { useRef, useState } from 'react'
import { useReveal } from '../animations/useReveal'
import { NextBuild } from '../components/NextBuild'
import { ProjectMedia } from '../components/ProjectMedia'
import { projects } from '../data/projects'
import { ui } from '../data/ui'
import { useLanguage } from '../i18n/useLanguage'
import typography from '../styles/typography.module.css'
import styles from './Projects.module.css'

export function Projects() {
  const { lang } = useLanguage()
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  // The card under the pointer or holding focus: its demo video plays.
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section ref={root} id="projects" className={styles.projects}>
      <h2 data-reveal className={`${typography.label} ${styles.label}`}>
        {ui.projectsTitle[lang]}
      </h2>
      {projects.map((project) => (
        // The title link stretches over the whole card (see .titleLink::after),
        // so the card is one click target with a single link for screen readers.
        <article
          key={project.id}
          data-reveal
          className={`${styles.card} ${project.image ? styles.withImage : ''}`}
          onPointerEnter={() => setActiveId(project.id)}
          onPointerLeave={() => setActiveId(null)}
          onFocus={() => setActiveId(project.id)}
          onBlur={() => setActiveId(null)}
        >
          {project.image && (
            <ProjectMedia
              className={styles.image}
              image={project.image}
              video={project.video}
              alt={project.image.alt[lang]}
              active={activeId === project.id}
            />
          )}
          <div className={styles.text}>
            <span className={styles.year}>{project.year}</span>
            <h3 className={styles.title}>
              <a href={project.repo} className={styles.titleLink} target="_blank" rel="noreferrer">
                {project.title}
              </a>
            </h3>
            <p className={styles.description}>{project.description[lang]}</p>
            <p className={styles.stack}>{project.stack.join(' · ')}</p>
            <p className={styles.links}>
              {/* Not a second link: the whole card already goes to the repo. */}
              <span className={styles.repoHint} aria-hidden="true">
                {ui.viewRepo[lang]}
              </span>
              {project.demo && (
                <a href={project.demo} className={styles.demo} target="_blank" rel="noreferrer">
                  {ui.liveDemo[lang]}
                </a>
              )}
            </p>
          </div>
        </article>
      ))}
      <div data-reveal className={styles.next}>
        <NextBuild />
      </div>
    </section>
  )
}
