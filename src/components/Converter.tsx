import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { examples } from '../data'

// A line sweeps over the legacy code and leaves Python behind it.
// It plays alone, or follows the pointer.
export default function Converter() {
  const still = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const p = useMotionValue(0)
  const before = useTransform(p, (v) => `inset(${v * 100}% 0 0 0)`)
  const after = useTransform(p, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`)
  const top = useTransform(p, (v) => `${v * 100}%`)
  const example = examples[index]

  useEffect(() => {
    if (held) return
    if (still) { p.set(0.5); return }
    p.set(0)
    const sweep = animate(p, 1, { delay: 1.6, duration: 2.4, ease: 'easeInOut' })
    const next = setTimeout(() => setIndex((i) => (i + 1) % examples.length), 7000)
    return () => { sweep.stop(); clearTimeout(next) }
  }, [index, held, still, p])

  const follow = (e: React.PointerEvent) => {
    const b = box.current!.getBoundingClientRect()
    setHeld(true)
    p.set(Math.min(1, Math.max(0, (e.clientY - b.top) / b.height)))
  }

  return (
    <div className="converter">
      <div className="tabs" role="group" aria-label="Choose a legacy language">
        {examples.map((x, i) => (
          <button key={x.language} aria-pressed={i === index} onClick={() => { setIndex(i); setHeld(false) }}>
            {i === index && <motion.span className="tab" layoutId="tab" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span>{x.language}</span>
          </button>
        ))}
        <span className="to">to Python</span>
      </div>
      <div className="code corners" ref={box} onPointerMove={follow} onPointerLeave={() => setHeld(false)}>
        <motion.pre className="old" style={{ clipPath: before }}>{example.before}</motion.pre>
        <motion.pre className="new" style={{ clipPath: after }}>{example.after}</motion.pre>
        <motion.div className="scan" style={{ top }} aria-hidden="true" />
      </div>
      <p>{example.note} Move over the code to convert it yourself.</p>
    </div>
  )
}
