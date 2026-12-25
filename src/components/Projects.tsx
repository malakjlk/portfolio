import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { filters, links, projects, type Filter } from '../data'

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = projects.filter((p) => filter === 'All' || p.groups.includes(filter))

  return (
    <section aria-labelledby="more">
      <div className="wrap">
        <div className="shead">
          <h2 id="more">More projects</h2>
          <a className="link" href={links.github} target="_blank" rel="noopener">See my GitHub</a>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <ul className={filter === 'All' ? 'cards' : 'cards even'}>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.li key={p.name} layout="position" className={p.big ? 'big' : undefined} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3>{p.name}</h3>
                {p.place && <p className="at">{p.place}</p>}
                <p>{p.text}</p>
                <p className="t">{p.tech}</p>
                {p.url && <a className="link" href={p.url} target="_blank" rel="noopener">View the code</a>}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  )
}
