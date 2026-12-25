import Converter from './Converter'
import Reveal from './Reveal'

export default function BeforeAfter() {
  return (
    <section className="ba">
      <div className="wrap">
        <Reveal>
          <h2>Old code in. <em>Python out.</em></h2>
          <p className="soft">My Master's final project reads programs written decades ago and rewrites them in modern Python. Here is what that looks like on three short examples written for this page.</p>
          <a className="link" href="#work">See how it works</a>
        </Reveal>
        <Reveal delay={0.12}><Converter /></Reveal>
      </div>
    </section>
  )
}
