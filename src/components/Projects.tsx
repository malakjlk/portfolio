import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { filters, links, projects, type Filter, type Project } from '../data'
import Reveal from './Reveal'

const spring = { stiffness: 220, damping: 20 }

function Card({ p }: { p: Project }) {
  const rotateX = useSpring(useMotionValue(0), spring)
  const rotateY = useSpring(useMotionValue(0), spring)

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const b = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - b.x) / b.width
    const y = (e.clientY - b.y) / b.height
    rotateX.set((0.5 - y) * 9)
    rotateY.set((x - 0.5) * 9)
    e.currentTarget.style.setProperty('--x', `${x * 100}%`)
    e.currentTarget.style.setProperty('--y', `${y * 100}%`)
  }

  return (
    <motion.li layout className={p.big ? 'big' : undefined} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.92 }}>
      <motion.article style={{ rotateX, rotateY, transformPerspective: 900 }} onPointerMove={tilt} onPointerLeave={() => { rotateX.set(0); rotateY.set(0) }}>
        <h3>{p.name}</h3>
        {p.place && <p className="at">{p.place}</p>}
        <p>{p.text}</p>
        <p className="t">{p.tech.split(', ').map((t) => <span key={t}>{t}</span>)}</p>
        {p.url && <a className="link" href={p.url} target="_blank" rel="noopener">View the code</a>}
      </motion.article>
    </motion.li>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = projects.filter((p) => filter === 'All' || p.groups.includes(filter))

  return (
    <section>
      <div className="wrap">
        <Reveal className="shead">
          <h2>More <em>projects</em></h2>
          <a className="link" href={links.github} target="_blank" rel="noopener">See my GitHub</a>
        </Reveal>
        <div className="tabs" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f === filter && <motion.span className="tab" layoutId="filter" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{f}</span>
            </button>
          ))}
        </div>
        <ul className={filter === 'All' ? 'cards' : 'cards even'}>
          <AnimatePresence mode="popLayout">{shown.map((p) => <Card key={p.name} p={p} />)}</AnimatePresence>
        </ul>
      </div>
    </section>
  )
}
