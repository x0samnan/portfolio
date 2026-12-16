import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { training, experience } from './profile'

const businessEmail = 'samnan@everlabsglobal.com'
const resume = import.meta.env.BASE_URL + 'resume.pdf'
const links = { github: 'https://github.com/x0samnan', linkedin: 'https://www.linkedin.com/in/x0samnan/', agency: 'https://www.everlabsglobal.com/' }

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
          <p className="eyebrow"><span aria-hidden="true"/> SOFTWARE ENGINEER / CO-FOUNDER</p>
          <h1 id="title">Samnan<br />Siddique<span>.</span></h1>
          <div className="hero-side" id="about">
            <p className="location"><MapPin size={16} aria-hidden="true" /> Kathmandu, Nepal</p>
            <p>I’m a full-stack engineer and co-founder of Everlabs Global. I help B2B software teams get an existing product ready for its first customer pilot.</p>
            <div className="actions"><a className="btn primary" href="#work">Explore work <ArrowDown size={16} aria-hidden="true" /></a><a className="plain" href="#resume">View CV <ArrowUpRight size={15} aria-hidden="true" /></a></div>
          </div>
          <div className="hero-foot"><span>PERSONAL PORTFOLIO</span><span>ENGINEERING · PRODUCT DELIVERY</span></div>
        </section>

        <section id="work" className="work">
          <div className="frame">
            <div className="section-heading"><div><p className="eyebrow">01 / PROJECTS</p><h2>Selected work.</h2></div><p>Two public examples: a planning tool and an exploratory machine-learning project.</p></div>
            <div className="projects">
              <article className="project">
                <div className="project-art scope-art" aria-hidden="true">
                  <div className="estimator"><div className="art-top"><span>PROJECT ESTIMATOR</span><span>01</span></div><div className="art-total"><strong>34</strong><span>DAYS<br/>EXAMPLE SCOPE</span></div><div className="art-track"><span></span><span></span><span></span><span></span></div><div className="art-bottom"><span>30 DAYS BASE</span><span>+4 DAYS FOR INTEGRATIONS</span></div></div>
                </div>
                <p className="eyebrow project-label">01 / EVERLABS GLOBAL · WEB TOOL</p>
                <h3>Project scope estimator</h3><p className="body">A configurator that shows how selected integrations affect an estimated project scope. The figures are illustrative, not a delivery commitment.</p>
                <a className="project-link" href="https://www.everlabsglobal.com/#estimator">Open the estimator <ArrowUpRight size={16} aria-hidden="true" /></a>
              </article>
              <article className="project">
                <div className="project-art research-art" aria-hidden="true">
                  <div className="data-card"><div className="art-top"><span>TRANSACTION CLASSIFICATION</span><span>02</span></div><div className="art-grid">{Array.from({length: 48}, (_, i) => <i key={i} className={[4, 22, 32, 39].includes(i) ? 'signal' : ''}/>)}</div><div className="art-bottom"><span>CONCEPT ILLUSTRATION</span><span>NOT MODEL OUTPUT</span></div></div>
                </div>
                <p className="eyebrow project-label">02 / PERSONAL PROJECT · MACHINE LEARNING</p>
                <h3>Credit card fraud detection</h3><p className="body">A Python learning notebook using logistic regression to classify transactions. It is not a live payment system.</p>
                <a className="project-link" href={links.github + '/CC-Fraud-Detection'}>View source code <ArrowUpRight size={16} aria-hidden="true" /></a>
              </article>
            </div>
          </div>
        </section>

        <section id="experience" className="frame section">
          <div className="section-heading"><div><p className="eyebrow">02 / CAREER</p><h2>Experience.</h2></div><p>Engineering, operations, and hands-on delivery.</p></div>
          <div className="timeline">{experience.map(({ company, role, dates, summary }) => <article className="timeline-row" key={company}><p className="date">{dates}</p><div><h3>{company}</h3><p className="role">{role}</p><p className="body">{summary}</p></div></article>)}</div>
        </section>

        <section id="resume" className="cv section">
          <div className="frame cv-grid">
            <div><p className="eyebrow">03 / BACKGROUND</p><h2>Résumé.</h2><p className="body">Current roles, education and selected work in a printable PDF.</p><a className="btn primary" href={resume} download="Samnan-Siddique-CV.pdf">Download CV (PDF) <ArrowDownToLine size={16} aria-hidden="true" /></a></div>
            <div id="academics" className="academic"><h3>Education</h3>{training.map(({school,subject,dates}) => <article key={school}><p className="date">{dates}</p><h4>{school}</h4><p className="body">{subject}</p></article>)}</div>
          </div>
        </section>

        <footer id="contact" className="footer">
          <div className="frame section">
            <p className="eyebrow">04 / CONTACT</p><h2>Let’s talk.</h2>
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
