import About from '../components/About'
import Contact from '../components/Contact'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Resume from '../components/Resume'
import Services from '../components/Services'
import Skills from '../components/Skills'
import { usePageTitle } from '../lib/usePageTitle'

export default function Home() {
  usePageTitle('Chikondi Chambamba | Systems Analyst & Electronics and Computer Engineer')
  return (
    <>
      <Hero />
      <About />
      <Resume />
      <Services />
      <Skills />
      <Projects />
      <Contact />
    </>
  )
}
