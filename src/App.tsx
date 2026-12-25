import { MotionConfig } from 'motion/react'
import Header from './components/Header'
import Hero from './components/Hero'
import Featured from './components/Featured'
import Projects from './components/Projects'
import { Contact, Education, Experience, Skills } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.3, 0, 0.1, 1] }}>
      <a className="skip" href="#work">Skip to projects</a>
      <Header />
      <main id="top">
        <Hero />
        <Featured />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>
        <div className="wrap"><span>Malak Jlaika, 2026</span><a href="#top">Back to top</a></div>
      </footer>
    </MotionConfig>
  )
}
