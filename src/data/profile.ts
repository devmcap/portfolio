import type { Localized } from '../i18n/lang'

export interface Profile {
  name: string
  handle: string
  role: string
  /** One line under the name: what I do and what sets it apart. */
  tagline: Localized<string>
}

export const profile: Profile = {
  name: 'Miguel Molina',
  handle: 'miguelmbuilds',
  role: 'Backend Developer · Python', // kept in English in both languages
  tagline: {
    en: 'I build backend systems in Python and work with AI agents across the full stack.',
    es: 'Construyo sistemas backend en Python y trabajo con agentes de IA en todo el stack.',
  },
}
