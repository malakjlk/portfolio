import { useRef, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import { education, experience, languages, links, skills, softSkills } from '../data'
import Magnet from './Magnet'
import Reveal from './Reveal'
import Silk from './Silk'

export function Experience() {
  const ref = useRef<HTMLUListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <section id="experience" className="alt">
      <div className="wrap">
        <Reveal><h2>Experience</h2></Reveal>
        <ul className="rows" ref={ref}>
          <motion.span className="rail" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          {experience.map((x) => (
            <li key={x.company}>
              <Reveal className="row">
                <div className="d">{x.date}</div>
                <div><h3>{x.company}</h3><p className="p">{x.role}</p><p className="soft">{x.text}</p></div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Skills() {
  const [mouse] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches)

  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="shead"><h2>Skills</h2>{mouse && <p className="soft">Grab one and pull it.</p>}</Reveal>
        <dl className="sk">
          {skills.map(([name, list], g) => (
            <Reveal key={name} delay={(g % 2) * 0.08}>
              <dt>{name}</dt>
              <dd>
                {list.split(/, (?![^(]*\))/).map((s) => (
                  <motion.span key={s} drag={mouse} dragSnapToOrigin dragElastic={0.5} whileHover={{ y: -3 }} whileDrag={{ scale: 1.12, zIndex: 3 }}>{s[0].toUpperCase() + s.slice(1)}</motion.span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
        <Reveal><p className="soft2">{softSkills}</p></Reveal>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="alt">
      <div className="wrap two">
        <div>
          <Reveal><h2>Education</h2></Reveal>
          <ul>{education.map(([date, title, school]) => <li key={title}><Reveal><div className="d">{date}</div><h3>{title}</h3><p className="soft">{school}</p></Reveal></li>)}</ul>
        </div>
        <div>
          <Reveal><h2>Languages</h2></Reveal>
          <ul>{languages.map(([name, level]) => <li key={name}><Reveal><h3>{name}</h3><p className="soft">{level}</p></Reveal></li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(links.email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }

  return (
    <section className="end" id="contact">
      <Silk />
      <Reveal className="wrap">
        <h2>Let's work <em>together</em></h2>
        <p>I am looking for a full time role in software engineering, AI or full stack development, in Morocco or remote for an international team.</p>
        <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="acts">
          <Magnet><button className="btn full" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy my email'}</button></Magnet>
          <Magnet><a className="btn" href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a></Magnet>
          <Magnet><a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a></Magnet>
        </div>
      </Reveal>
    </section>
  )
}
