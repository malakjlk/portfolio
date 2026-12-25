import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { links, stack } from '../data'
import Magnet from './Magnet'
import Silk from './Silk'

const rise = (delay: number) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.9 } })

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  // The light on the gold letters follows the pointer.
  const shine = (e: React.PointerEvent<HTMLElement>) =>
    e.currentTarget.style.setProperty('--shine', `${100 - (e.clientX / innerWidth) * 100}%`)

  return (
    <>
      <div className="hero" ref={ref} onPointerMove={shine}>
        <Silk />
        <motion.div className="title" style={{ y, opacity }}>
          <motion.h1 initial={{ opacity: 0, letterSpacing: '0.32em' }} animate={{ opacity: 1, letterSpacing: '0.05em' }} transition={{ duration: 1.9, ease: [0.16, 0.8, 0.2, 1] }}>
            <span>Malak</span> <span>Jlaika</span>
          </motion.h1>
          <motion.p className="role" {...rise(0.7)}>
            <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 1 }} />
            Software Engineer
            <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 1 }} />
          </motion.p>
          <motion.p className="lead" {...rise(0.95)}>AI systems and web applications that turn complicated work into something clear.</motion.p>
          <motion.div className="acts" {...rise(1.2)}>
            <Magnet><a className="btn full" href="#work">View projects</a></Magnet>
            {links.cv && <Magnet><a className="btn" href={links.cv} target="_blank" rel="noopener">Download my CV</a></Magnet>}
            <Magnet><a className="btn" href="#contact">Contact me</a></Magnet>
          </motion.div>
          <motion.p className="place" {...rise(1.4)}>Based in Morocco, open to full time remote roles worldwide</motion.p>
        </motion.div>
      </div>
      <div className="belt" aria-hidden="true">
        <div>{[...stack, ...stack].map((x, i) => <span key={i}>{x}</span>)}</div>
      </div>
    </>
  )
}
