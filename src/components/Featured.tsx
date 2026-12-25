import { useState } from 'react'
import { motion } from 'motion/react'
import { examples, steps } from '../data'

export default function Featured() {
  const [index, setIndex] = useState(0)
  const example = examples[index]

  return (
    <section className="feat" id="work">
      <div className="wrap">
        <div className="fhead">
          <h2>Legacy Code Modernization</h2>
          <p className="soft">My Master's final project. A hybrid multi agent AI system that converts legacy PHP, COBOL and Fortran programs into modern Python, then checks that the new code behaves like the original.</p>
        </div>

        <div className="pick" role="group" aria-label="Choose a legacy language">
          {examples.map((x, i) => (
            <button key={x.language} aria-pressed={i === index} onClick={() => setIndex(i)}>{x.language}</button>
          ))}
        </div>
        <div className="codes" aria-live="polite">
          <figure>
            <figcaption>Legacy {example.language}</figcaption>
            <motion.pre key={example.language} tabIndex={0} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{example.before}</motion.pre>
          </figure>
          <figure>
            <figcaption>Modern Python</figcaption>
            <motion.pre key={example.language} tabIndex={0} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>{example.after}</motion.pre>
          </figure>
        </div>
        <p className="note">{example.note} Short example written for this page.</p>

        <ol className="steps">
          {steps.map(([title, text]) => <li key={title}><h3>{title}</h3>{text}</li>)}
        </ol>

        <div className="built">
          <div><h3>Built with</h3><p className="soft">Python, CrewAI, FastAPI, React, Redis, Docker, CodeBERT, FAISS, Tree-sitter, Hypothesis, Z3, Bandit</p></div>
          <div><h3>Research</h3><p className="soft">Defended in December 2026. A paper based on this work has been submitted to an international conference.</p></div>
        </div>
      </div>
    </section>
  )
}
