import { links } from '../data'
import Threads from './Threads'

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap"><h1 aria-label="Malak Jlaika"><span>Malak</span><span>Jlaika</span></h1></div>
      <Threads />
      <div className="wrap">
        <div className="intro">
          <p className="lead">I am Malak Jlaika, a software engineer. I build AI systems and web applications that turn complicated work into something clear.</p>
          <div>
            <p className="soft">Master's in Software Engineering and Cloud Computing. Based in Morocco, open to full time remote roles worldwide.</p>
            <div className="acts">
              <a className="btn" href="#work">View projects</a>
              {links.cv && <a className="link" href={links.cv} target="_blank" rel="noopener">Download my CV</a>}
              <a className="link" href="#contact">Contact me</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
