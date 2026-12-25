import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import Header from './components/Header'
import Hero from './components/Hero'
import Story from './components/Story'
import Projects from './components/Projects'
import BeforeAfter from './components/BeforeAfter'
import { Contact, Education, Experience, Skills } from './components/Sections'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
      <a className="skip" href="#work">Skip to projects</a>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Header />
      <main id="top">
        <Hero />
        <BeforeAfter />
        <Story />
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
