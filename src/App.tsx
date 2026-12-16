import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { training, experience } from './profile'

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

function App() {
  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <header id="home" className="top">
        <div className="frame bar">
          <a href="#home" className="wordmark" aria-label="Samnan Siddique home"><strong>SS</strong><span>Samnan Siddique</span></a>
          <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#resume">CV</a></nav>
          <a className="contact-nav" href="#contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="frame hero" aria-labelledby="title">
          <Ridge />
          <p className="eyebrow"><span aria-hidden="true"/> Software engineer and co-founder</p>
          <h1 id="title">Samnan<br />Siddique</h1>
          <div className="hero-side" id="about">
            <p className="location"><MapPin size={16} aria-hidden="true" /> Kathmandu, Nepal</p>
            <p>I’m a full-stack engineer and co-founder of Everlabs Global. I help B2B software teams get an existing product ready for its first customer pilot.</p>
            <div className="actions"><a className="btn primary" href="#work">Explore work <ArrowDown size={16} aria-hidden="true" /></a><a className="plain" href="#resume">View CV <ArrowUpRight size={15} aria-hidden="true" /></a></div>
          </div>
          <div className="hero-foot"><span>Personal portfolio</span><span>Engineering / product delivery</span></div>
        </section>

        <section id="work" className="work">
          <div className="frame">
            <div className="section-heading"><div><h2>Selected work</h2></div><p>What I’ve built, with something you can open or inspect for each project.</p></div>
            <article className="featured project">
              <div className="feature-copy">
                <p className="project-status"><span /> Live tool · Everlabs-owned</p>
                <h3>Project scope estimator</h3>
                <p className="body">Select a project type and integrations to see how they change a proposed delivery scope. The output is a starting point for a scoping conversation, not a quote or schedule commitment.</p>
                <p className="tech">React / TypeScript</p>
                <a className="project-link" href="https://www.everlabsglobal.com/#estimator">Open live estimator <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <div className="project-art scope-art" aria-hidden="true">
                <div className="estimator"><div className="art-top"><span>Example scope</span><span>Illustrative</span></div><div className="art-total"><strong>30</strong><span>days<br/>baseline project</span></div><div className="art-track"><span></span><span></span><span></span><span></span></div><div className="art-bottom"><span>Define</span><span>Design</span><span>Build</span><span>Handoff</span></div></div>
              </div>
            </article>

            <article className="source-project">
              <div><p className="project-status">Public source · Revup Agency</p><h3>Revup Agency website</h3><p className="body">An agency site from my time at Revup. The repository shows how the App Router pages and GSAP interactions are put together.</p><p className="tech">Next.js App Router / TypeScript / GSAP</p></div>
              <a className="project-link" href={links.github + '/x0samnan.github.io'}>Inspect source <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>

            <div className="lab">
              <div className="lab-header"><h3>Lab notes</h3><p className="body">Smaller builds and experiments. Source only, not production services.</p></div>
              <div className="lab-grid">
                <article><p className="tech">React / Tailwind CSS</p><h4>Weather forecast app</h4><p className="body">A small forecast interface for looking up a city and viewing its weather.</p><a className="project-link" href={links.github + '/WeatherAppReact'}>View repository <ArrowUpRight size={15} aria-hidden="true" /></a></article>
                <article><p className="tech">Python / scikit-learn</p><h4>Credit card fraud notebook</h4><p className="body">A logistic-regression exercise for transaction classification, not a live payment system.</p><a className="project-link" href={links.github + '/CC-Fraud-Detection'}>View notebook source <ArrowUpRight size={15} aria-hidden="true" /></a></article>
              </div>
              <p className="colophon">This portfolio is built with React, TypeScript and Vite. <a href={links.github + '/portfolio'}>View its source <ArrowUpRight size={14} aria-hidden="true" /></a></p>
            </div>
          </div>
        </section>

        <section id="experience" className="frame section">
          <div className="section-heading"><div><p className="eyebrow">Career history</p><h2>Experience.</h2></div><p>Engineering, operations, and hands-on delivery.</p></div>
          <div className="timeline">{experience.map(({ company, role, dates, summary }) => <article className="timeline-row" key={company}><p className="date">{dates}</p><div><h3>{company}</h3><p className="role">{role}</p><p className="body">{summary}</p></div></article>)}</div>
        </section>

        <section id="resume" className="cv section">
          <div className="frame cv-grid">
            <div><p className="eyebrow">Background</p><h2>Résumé.</h2><p className="body">Current roles, education and selected work in a printable PDF.</p><a className="btn primary" href={resume} download="Samnan-Siddique-CV.pdf">Download CV (PDF) <ArrowDownToLine size={16} aria-hidden="true" /></a></div>
            <div id="academics" className="academic"><h3>Education</h3>{training.map(({school,subject,dates}) => <article key={school}><p className="date">{dates}</p><h4>{school}</h4><p className="body">{subject}</p></article>)}</div>
          </div>
        </section>

        <footer id="contact" className="footer">
          <div className="frame section">
            <p className="eyebrow">Contact</p><h2>Let’s talk.</h2>
            <p className="body">Tell me what you’re building and where you’re stuck.</p>
            <div className="social"><a href={'mailto:' + businessEmail}><Mail size={16} aria-hidden="true" /> Email</a><a href={links.github}><Github size={16} aria-hidden="true" /> GitHub</a><a href={links.linkedin}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a><a href={links.agency}>Everlabs Global <ArrowUpRight size={16} aria-hidden="true" /></a></div>
            <div className="footer-line"><span>Samnan Siddique</span><a href="#home">Back to top ↑</a></div>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App
