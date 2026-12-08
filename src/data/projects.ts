import type { Localized } from '../i18n/lang'

export interface ProjectImage {
  /** Path under `public/`, e.g. `/projects/x.webp`. */
  src: string
  /** Intrinsic size in pixels: reserves the space before the image loads (no layout shift). */
  width: number
  height: number
  alt: Localized<string>
}

export interface Project {
  id: string
  title: string
  description: Localized<string>
  year: number
  stack: readonly string[]
  repo: string
  image?: ProjectImage
  /** Short muted demo loop (MP4) under `public/`, played over the image on hover. */
  video?: string
  /** Live URL, when there is one. */
  demo?: string
}

export const projects: readonly Project[] = [
  {
    id: 'habit-tracker',
    title: 'Streaks',
    description: {
      en: 'A habit and task tracker: one Today view, streaks computed from each completion, and points by difficulty with a perfect-day bonus. FastAPI backend with cookie sessions and Google, Apple and Facebook sign-in; a React client translated into eight languages, with a hand-drawn SVG chart of cumulative points per habit.',
      es: 'Un gestor de hábitos y tareas: una vista de Hoy, rachas calculadas a partir de cada día completado y puntos según la dificultad, con bonus por día perfecto. Backend en FastAPI con sesiones por cookie e inicio de sesión con Google, Apple y Facebook; cliente en React traducido a ocho idiomas, con un gráfico SVG hecho a mano de los puntos acumulados por hábito.',
    },
    year: 2026,
    stack: ['React', 'TypeScript', 'Vite', 'React Router', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'pytest'],
    repo: 'https://github.com/miguelmbuilds/habit_tracker',
    image: {
      src: '/projects/streaks-poster.jpg',
      width: 1024,
      height: 840,
      alt: {
        en: "Streaks' Today view: today's progress, two habit cards with their streaks, the last seven days of activity and the task list.",
        es: 'La vista Hoy de Streaks: el progreso del día, dos tarjetas de hábitos con su racha, la actividad de los últimos siete días y la lista de tareas.',
      },
    },
    video: '/projects/streaks-demo.mp4',
  },
  {
    id: 'miguelmbuilds',
    title: 'miguelmbuilds',
    description: {
      en: 'This portfolio, built from scratch. A 3D cloud (React Three Fiber) that splits as you scroll, with small hand-written physics; dust and meteors drawn on Canvas 2D; light/dark theme and English/Spanish, all respecting reduced motion.',
      es: 'Este portfolio, hecho desde cero. Una nube 3D (React Three Fiber) que se abre al hacer scroll, con una pequeña física escrita a mano; polvo y meteoritos dibujados en Canvas 2D; tema claro/oscuro e inglés/español, todo respetando el movimiento reducido.',
    },
    year: 2026,
    stack: ['React', 'TypeScript', 'GSAP', 'Lenis', 'React Three Fiber', 'Vite'],
    repo: 'https://github.com/miguelmbuilds/portfolio',
    image: {
      src: '/projects/miguelmbuilds-poster.jpg',
      width: 1024,
      height: 840,
      alt: {
        en: 'The Hero of this site: a green 3D gas cloud over a dark, dusty background, hiding the name until you scroll.',
        es: 'El Hero de esta web: una nube de gas verde en 3D sobre un fondo oscuro con polvo, que oculta el nombre hasta que haces scroll.',
      },
    },
    video: '/projects/miguelmbuilds-demo.mp4',
  },
]
