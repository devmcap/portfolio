import { ui } from '../data/ui'
import { useLanguage } from '../i18n/useLanguage'

/**
 * First tab stop: jumps keyboard users past the nav to the content. Styled in index.css.
 * Lenis handles the scroll for anchor links, so focus is moved here explicitly:
 * the next Tab then continues from the content, not from the top.
 */
export function SkipLink() {
  const { lang } = useLanguage()
  return (
    <a
      className="skip-link"
      href="#content"
      onClick={() => document.getElementById('content')?.focus({ preventScroll: true })}
    >
      {ui.skipToContent[lang]}
    </a>
  )
}
