import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { examples, steps } from '../data'

const line = (i: number) => ({ initial: { opacity: 0, x: -16 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.12 * i } })
const files = ['main.py', 'users.py', 'orders.py', 'auth.py', 'database.py', 'reports.py']
const checks = ['Tests', 'Behavior comparison', 'Property checks', 'Security audit']

function Scene({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="lines">
        {examples[0].before.split('\n').map((l, i) => (
          <motion.pre key={i} {...line(i)} className={i === 1 || i === 2 ? 'flaw' : undefined}>{l}</motion.pre>
        ))}
        <motion.span className="tag" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }}>SQL injection found</motion.span>
      </div>
    )
  if (step === 1)
    return <div className="lines">{examples[0].after.split('\n').map((l, i) => <motion.pre key={i} {...line(i * 1.6)}>{l}</motion.pre>)}</div>
  if (step === 2)
    return (
      <div className="files">
        {files.map((f, i) => (
          <motion.span key={f} initial={{ opacity: 0, x: (i % 2 ? 1 : -1) * 130, y: (i - 2.5) * 46, rotate: (i % 2 ? 1 : -1) * 14 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.07 * i }}>{f}</motion.span>
        ))}
      </div>
    )
  if (step === 3)
    return (
      <ul className="checks">
        {checks.map((c, i) => (
          <motion.li key={c} {...line(i)}>
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <motion.circle cx="17" cy="17" r="15" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25 + 0.25 * i }} />
              <motion.path d="M10.500 17.500L15 22L24 12.500" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 0.55 + 0.25 * i, duration: 0.35 }} />
            </svg>
            {c}
          </motion.li>
        ))}
      </ul>
    )
  return (
    <div className="ship">
      <motion.div {...line(0)}><b>Python project</b>New code, ready to run</motion.div>
      <motion.div {...line(2)}><b>Migration report</b>What changed and what to review</motion.div>
    </div>
  )
}

// The section stays in place while scrolling moves through the five steps.
export default function Story() {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(steps.length - 1, Math.floor(v * steps.length))))

  const go = (i: number) => {
    const el = ref.current!
    const room = el.offsetHeight - innerHeight
    scrollTo({ top: el.offsetTop + room * ((i + 0.5) / steps.length), behavior: 'smooth' })
  }

  return (
    <section className="story" id="work" ref={ref}>
      <div className="pin">
        <div className="wrap">
          <div className="told">
            <h2>Legacy Code <em>Modernization</em></h2>
            <p className="soft">My Master's final project: a hybrid multi agent AI system that converts PHP, COBOL and Fortran into modern Python, then checks that it behaves like the original.</p>
            <ol>
              {steps.map(([title, text], i) => (
                <li key={title} className={i === step ? 'on' : undefined}>
                  <button onClick={() => go(i)} aria-current={i === step ? 'step' : undefined}>{title}</button>
                  <AnimatePresence initial={false}>
                    {i === step && <motion.p key="t" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>{text}</motion.p>}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
          </div>
          <div className="scene corners">
            <AnimatePresence mode="wait">
              <motion.div key={step} className="inner" exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.2 }}><Scene step={step} /></motion.div>
            </AnimatePresence>
            <p>Illustration of the process</p>
          </div>
        </div>
        <motion.div className="bar" style={{ scaleX: scrollYProgress }} />
      </div>
    </section>
  )
}
