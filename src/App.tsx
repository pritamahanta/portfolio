import HeroVisual from './components/HeroVisual'
import { projects } from './data/projects'
import { useSectionReveal } from './hooks/useSectionReveal'

function ProjectLink({ href }: { href: string }) {
  return (
    <a className="project-link" href={href} target="_blank" rel="noreferrer">
      Source code <span aria-hidden="true">↗</span>
    </a>
  )
}

export default function App() {
  const main = useSectionReveal()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a href="#main" className="wordmark" aria-label="Pritam Mahanta home">pm<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main id="main" className="wrap" ref={main}>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow">Software engineer · India</p>
            <h1 id="hero-heading">Pritam<br />Mahanta<span>.</span></h1>
            <p className="intro">I build developer tools, backend systems, and intelligent software.</p>
            <div className="hero-actions">
              <a className="primary-link" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
              <a className="plain-link" href="https://github.com/pritamahanta" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <HeroVisual />
        </section>

        <section id="work" className="work-section section" aria-labelledby="work-heading">
          <div className="section-heading">
            <h2 id="work-heading">Selected work<span>.</span></h2>
            <p>2025 — 2026</p>
          </div>
          <div className="project-list">
            {projects.map(project => (
              <article className="project" key={project.name} data-reveal>
                <p className="eyebrow">{project.category}</p>
                <div className="project-body">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <p className="project-detail">{project.detail}</p>
                </div>
                <div className="project-meta">
                  <p>{project.technologies}</p>
                  <ProjectLink href={project.href} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section about-section" aria-labelledby="about-heading" data-reveal>
          <h2 id="about-heading">About<span>.</span></h2>
          <div className="about-copy">
            <p>I’m an Information Technology student at Jalpaiguri Government Engineering College, graduating in 2027. My interests span software engineering, applied AI, and systems programming.</p>
            <p>Previously an MTS intern at GeeksforGeeks. Outside engineering, I enjoy competitive programming, fashion, music and coffee.</p>
          </div>
        </section>

        <footer id="contact" className="section contact-section" data-reveal>
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Let's connect<span>.</span></h2>
          </div>
          <div className="contact-links">
            <a href="mailto:pritamahanta@gmail.com">Email <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/pritamahanta" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://codeforces.com/profile/perseus999" target="_blank" rel="noreferrer">Codeforces <span aria-hidden="true">↗</span></a>
          </div>
        </footer>
      </main>
      <div className="footer-note wrap">© {new Date().getFullYear()} Pritam Mahanta</div>
    </>
  )
}
