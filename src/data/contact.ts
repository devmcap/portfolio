import type { Localized } from '../i18n/lang'

export interface ContactLink {
  label: string
  href: string
}

export const contactHeadline: Localized<string> = {
  en: "Have something in mind? Let's talk.",
  es: '¿Tienes algo en mente? Hablemos.',
}

export const contactLinks: readonly ContactLink[] = [
  { label: 'GitHub', href: 'https://github.com/miguelmbuilds' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mmlcap' },
]

/** The one thing to do after reading the headline. Reuses the LinkedIn link above. */
export const contactCta: { label: Localized<string>; href: string } = {
  label: { en: 'Message me on LinkedIn', es: 'Escríbeme por LinkedIn' },
  href: 'https://www.linkedin.com/in/mmlcap',
}

export const contactAvailability: Localized<string> = {
  en: 'Open to backend roles and freelance projects.',
  es: 'Disponible para puestos de backend y proyectos freelance.',
}

/** "https://www.github.com/user/" → "github.com/user" */
export function displayUrl(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
