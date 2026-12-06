import { DustBackground } from './components/DustBackground'
import { Footer } from './components/Footer'
import { Meteors } from './components/Meteors'
import { Nav } from './components/Nav'
import { SkipLink } from './components/SkipLink'
import { SmoothScroll } from './components/SmoothScroll'
import { LanguageProvider } from './i18n/LanguageProvider'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'

// Each section is one "chapter" of the scroll story, rendered in order.
export default function App() {
  return (
    <LanguageProvider>
      <SmoothScroll>
        <SkipLink />
        <DustBackground />
        <Meteors />
        <Nav />
        <main id="content" tabIndex={-1}>
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </LanguageProvider>
  )
}
