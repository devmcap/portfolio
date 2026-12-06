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
    repo: 'https://github.com/devmcap/habit_tracker',
    image: {
      src: '/projects/streaks-today.webp',
      width: 2080,
      height: 1680,
      alt: {
        en: "Streaks' Today view: two habit cards with their streaks, a strip of the last seven days and the task list.",
        es: 'La vista Hoy de Streaks: dos tarjetas de hábitos con su racha, una franja con los últimos siete días y la lista de tareas.',
      },
    },
  },
  {
    id: 'devmcap',
    title: 'devmcap',
    description: {
      en: 'This portfolio, built from scratch. A 3D cloud (React Three Fiber) that splits as you scroll, with small hand-written physics; dust and meteors drawn on Canvas 2D; light/dark theme and English/Spanish, all respecting reduced motion.',
      es: 'Este portfolio, hecho desde cero. Una nube 3D (React Three Fiber) que se abre al hacer scroll, con una pequeña física escrita a mano; polvo y meteoritos dibujados en Canvas 2D; tema claro/oscuro e inglés/español, todo respetando el movimiento reducido.',
    },
    year: 2026,
    stack: ['React', 'TypeScript', 'GSAP', 'Lenis', 'React Three Fiber', 'Vite'],
    repo: 'https://github.com/devmcap/portfolio',
    image: {
      src: '/projects/devmcap-hero.jpg',
      width: 1040,
      height: 770,
      alt: {
        en: 'The Hero of this site: a green 3D gas cloud over a dark, dusty background, hiding the name until you scroll.',
        es: 'El Hero de esta web: una nube de gas verde en 3D sobre un fondo oscuro con polvo, que oculta el nombre hasta que haces scroll.',
      },
    },
  },
]
