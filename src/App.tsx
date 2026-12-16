import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, MapPin, Plus } from 'lucide-react'
import { training, experience } from './profile'
import { career, capabilities, lab, estimatorNotes, revupNotes } from './workNotes'

const media = import.meta.env.BASE_URL + 'visuals/'

const businessEmail = 'samnan@everlabsglobal.com'
const resume = import.meta.env.BASE_URL + 'resume.pdf'
const links = { github: 'https://github.com/x0samnan', linkedin: 'https://www.linkedin.com/in/x0samnan/', agency: 'https://www.everlabsglobal.com/' }

function Ridge() {
  const points = (band: number) => Array.from({ length: 69 }, (_, i) => {
    const x = i * 10
    const peak = (center: number, spread: number, height: number) => height * Math.exp(-((x - center) ** 2) / (2 * spread ** 2))
    const height = 215 + band * 9 - peak(328 + band * 5, 72 + band, 155 - band * 3) - peak(477, 48 + band, 63) - peak(196, 60, 28)
    const texture = Math.sin(i * 1.7 + band * .24) * (4 + band * .14)
    return `${x},${height + texture}`
  }).join(' ')
  return (
    <div className="ridge" aria-hidden="true">
      <svg viewBox="0 0 680 416" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs><linearGradient id="ridge-stroke" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stopColor="#00f0ff" stopOpacity="0" /><stop offset=".28" stopColor="#00f0ff" stopOpacity=".26" /><stop offset=".61" stopColor="#00f0ff" stopOpacity=".76" /><stop offset="1" stopColor="#00f0ff" stopOpacity="0" /></linearGradient></defs>
        <g fill="none" stroke="url(#ridge-stroke)" strokeWidth="1">
          {Array.from({ length: 24 }, (_, i) => <polyline key={i} points={points(i)} />)}
        </g>
      </svg>
    </div>
  )
}

function BuildNotes({ label = 'Build notes', notes }: { label?: string; notes: readonly string[] }) {
  return (
    <details className="build-notes">
      <summary><span>{label}</span><Plus size={16} aria-hidden="true" /></summary>
      <ul>{notes.map(note => <li key={note}>{note}</li>)}</ul>
    </details>
  )
}

function App() {
  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <header id="home" className="top">
        <div className="frame bar">
          <a href="#home" className="wordmark" aria-label="Samnan Siddique home"><strong>SS</strong><span>Samnan Siddique</span></a>
          <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#resume">CV</a></nav>
          <a className="contact-nav" href="#contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="frame hero" aria-labelledby="title">
          <Ridge />
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true"/> Software engineer / Agency co-founder</p>
            <h1 id="title">Samnan<br />Siddique</h1>
            <p className="hero-intro">I build web products and help B2B founders get an existing app ready for its first customer pilot.</p>
            <div className="actions"><a className="btn primary" href="#work">Explore my work <ArrowDown size={16} aria-hidden="true" /></a><a className="plain" href="#resume">View CV <ArrowUpRight size={15} aria-hidden="true" /></a></div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame"><img src={media + 'samnan-portrait.webp'} alt="Illustrated portrait of Samnan Siddique" width={600} height={600} fetchPriority="high" /></div>
            <figcaption><span>Illustrated portrait</span><span>01 / Samnan</span></figcaption>
          </figure>
          <div className="hero-foot"><span className="location"><MapPin size={14} aria-hidden="true" /> Kathmandu, Nepal</span><span>Co-founder &amp; MD, Everlabs Global</span></div>
        </section>

        <section id="work" className="work">
          <div className="frame">
            <div className="section-heading"><div><h2>Selected work</h2></div><p>Explore a live product, inspect the source, or open the build notes to see how it works.</p></div>
            <article className="featured project">
              <div className="feature-copy">
                <p className="project-status"><span /> Live tool · Everlabs-owned</p>
                <h3>Project scope estimator</h3>
                <p className="body">Select a project type and integrations to see how they change a proposed delivery scope. The output is a starting point for a scoping conversation, not a quote or schedule commitment.</p>
                <p className="tech">React / TypeScript</p>
                <a className="project-link" href="https://www.everlabsglobal.com/#estimator">Open live estimator <ArrowUpRight size={16} aria-hidden="true" /></a>
                <BuildNotes notes={estimatorNotes} />
              </div>
              <div className="project-art scope-art" aria-hidden="true">
                <div className="estimator"><div className="art-top"><span>Example scope</span><span>Illustrative</span></div><div className="art-total"><strong>30</strong><span>days<br/>baseline project</span></div><div className="art-track"><span></span><span></span><span></span><span></span></div><div className="art-bottom"><span>Define</span><span>Design</span><span>Build</span><span>Handoff</span></div></div>
              </div>
            </article>

            <article className="source-project">
              <div><p className="project-status">Public source · Revup Agency</p><h3>Revup Agency website</h3><p className="body">A public agency-site project from my time co-founding Revup. The repository shows the route structure and the GSAP interactions.</p><p className="tech">Next.js App Router / TypeScript / GSAP</p><BuildNotes notes={revupNotes} /></div>
              <a className="project-link" href={links.github + '/x0samnan.github.io'}>Inspect source <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>

            <div className="lab">
              <div className="lab-header"><h3>Lab notes</h3><p className="body">Smaller builds and experiments. Source only, not production services.</p></div>
              <div className="lab-grid">
                {lab.map(project => <article key={project.title}>
                  <p className="tech">{project.stack}</p><h4>{project.title}</h4><p className="body">{project.description}</p>
                  <a className="project-link" href={links.github + project.repo}>{project.action} <ArrowUpRight size={15} aria-hidden="true" /></a>
                  <BuildNotes label="Technical notes" notes={project.notes} />
                </article>)}
              </div>
              <p className="colophon">This portfolio is built with React, TypeScript and Vite. <a href={links.github + '/portfolio'}>View its source <ArrowUpRight size={14} aria-hidden="true" /></a></p>
            </div>
          </div>
        </section>

        <section id="about" className="frame section about">
          <div className="section-heading"><div><p className="eyebrow">About</p><h2>Engineering<br className="about-break" /> with an operator’s eye.</h2></div><p>I’ve worked on both sides of delivery: writing application code and keeping a team’s work clear enough to hand over.</p></div>
          <div className="about-content">
            <div className="about-copy">
              <p>I’m based in Kathmandu. At Everlabs Global, I work with software founders at the point where one incomplete workflow is holding up a customer pilot.</p>
              <p>I start with what the customer needs to do, the result they should see and the exception we need to handle. From there, I aim for a staging demo the team can try and a code handoff they can maintain.</p>
              <p className="languages"><strong>Languages</strong> <span>English, Nepali, Hindi</span></p>
            </div>
            <div className="capabilities" aria-label="Technical skills">
              {capabilities.map(skill => <article key={skill.name}><h3>{skill.name}</h3><p>{skill.stack}</p><span>{skill.context}</span></article>)}
            </div>
          </div>
        </section>

        <section id="experience" className="section experience">
          <div className="frame">
          <div className="section-heading"><div><p className="eyebrow">Career history</p><h2>Experience.</h2></div><p>From building web apps and REST APIs to running client delivery.</p></div>
          <div className="timeline">{experience.map(({ company, role, dates, summary }, index) => (
            <article className="timeline-row" key={company}>
              <p className="date">{dates}</p>
              <div>
                <h3>{company}</h3><p className="role">{role}</p><p className="body">{summary}</p>
                <ul className="role-notes">{career[index]?.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>
          ))}</div>
          </div>
        </section>

        <section id="resume" className="cv section">
          <div className="frame cv-grid">
            <div><p className="eyebrow">Background</p><h2>Résumé.</h2><p className="body">Current roles, education and selected work in a printable PDF.</p><a className="btn primary" href={resume} download="Samnan-Siddique-CV.pdf">Download CV (PDF) <ArrowDownToLine size={16} aria-hidden="true" /></a></div>
            <div id="academics" className="academic"><h3>Education</h3>{training.map(({school,subject,dates}) => <article key={school}><p className="date">{dates}</p><h4>{school}</h4><p className="body">{subject}</p></article>)}</div>
          </div>
        </section>

        <footer id="contact" className="footer">
          <div className="frame section">
            <div className="contact-layout">
              <div>
                <p className="eyebrow">Contact</p><h2>Let’s talk.</h2>
                <p className="body">Tell me what you’re building and where you’re stuck.</p>
                <div className="social"><a href={'mailto:' + businessEmail}><Mail size={16} aria-hidden="true" /> Email</a><a href={links.github}><Github size={16} aria-hidden="true" /> GitHub</a><a href={links.linkedin}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a><a href={links.agency}>Everlabs Global <ArrowUpRight size={16} aria-hidden="true" /></a></div>
              </div>
              <img className="contact-portrait" src={media + 'samnan-wink.webp'} alt="" width={192} height={192} loading="lazy" decoding="async" />
            </div>
            <div className="footer-line"><span>Samnan Siddique</span><a href="#home">Back to top ↑</a></div>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App
