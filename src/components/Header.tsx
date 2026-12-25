import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { sections } from '../data'
import ThemeButton from './ThemeButton'

export default function Header() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
          else setActive((id) => (id === e.target.id ? '' : id))
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header>
      <div className="wrap">
        <a className="mono" href="#top" aria-label="Malak Jlaika, back to top">MJ</a>
        <nav aria-label="Main">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={s.id === 'education' ? 'w' : undefined} aria-current={active === s.id ? 'true' : undefined}>
              {active === s.id && <motion.span className="pill" layoutId="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{s.label}</span>
            </a>
          ))}
          <ThemeButton />
        </nav>
      </div>
    </header>
  )
}
