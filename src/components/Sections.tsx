import { education, experience, languages, links, skills, softSkills } from '../data'

export function Experience() {
  return (
    <section className="xp" id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        <ul className="rows">
          {experience.map((x) => (
            <li key={x.company}>
              <div className="d">{x.date}</div>
              <div><h3>{x.company}</h3><p className="p">{x.role}</p><p className="soft">{x.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <dl className="sk">
          {skills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}
        </dl>
        <p className="soft2"><span style={{ color: 'var(--gold)' }}>Soft skills:</span> {softSkills}</p>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="ed" id="education">
      <div className="wrap two">
        <div>
          <h2>Education</h2>
          <ul>{education.map(([date, title, school]) => <li key={title}><div className="d">{date}</div><h3>{title}</h3><p className="soft">{school}</p></li>)}</ul>
        </div>
        <div>
          <h2>Languages</h2>
          <ul>{languages.map(([name, level]) => <li key={name}><h3>{name}</h3><p className="soft">{level}</p></li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="end" id="contact">
      <div className="wrap">
        <h2>Let's build something that lasts.</h2>
        <p>I am looking for a full time role in software engineering, AI or full stack development, in Morocco or remote for an international team.</p>
        <div className="ways">
          {links.email && <a href={`mailto:${links.email}`}>{links.email}</a>}
          <a href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </section>
  )
}
