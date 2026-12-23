import HeroVisual from './components/HeroVisual'
import ProjectGallery from './components/ProjectGallery'
import Background from './components/Background'
import CaseStudyPage, { MissingProject } from './components/CaseStudyPage'
import { projects } from './data/projects'
import { assetPath, homePath } from './routes'
import type { Route } from './routes'
import { useSectionReveal } from './hooks/useSectionReveal'

function HomePage() {
  const main = useSectionReveal()

  return (
    <main id="main" className="wrap home-main" ref={main} tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow">Software engineer · India</p>
          <h1 id="hero-heading">Pritam<br />Mahanta<span>.</span></h1>
          <p className="intro">I build developer tools, backend systems, and intelligent software.</p>
          <div className="hero-actions">
            <a className="primary-link" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
            <a className="plain-link resume-link" href={assetPath('resume/Pritam_Mahanta_Resume.pdf')} download="Pritam_Mahanta_Resume.pdf" aria-label="Download resume (PDF)">Resume <span aria-hidden="true">↓</span></a>
            <a className="plain-link" href="https://github.com/pritamahanta" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <HeroVisual />
      </section>

      <ProjectGallery />
      <Background />

      <section id="contact" className="section contact-section" aria-labelledby="contact-heading" data-reveal>
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-heading">Let's connect<span>.</span></h2>
        </div>
        <div className="contact-links">
          <a href="mailto:pritamahanta@gmail.com">Email <span aria-hidden="true">↗</span></a>
          <a href="https://github.com/pritamahanta" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/pritamahanta/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  )
}

export default function App({ route = 'home' }: { route?: Route }) {
  const project = projects.find(item => item.id === route)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a href={homePath()} className="wordmark" aria-label="pm. — Pritam Mahanta home">pm<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href={homePath("#work")}>Work</a>
          <a href={homePath("#experience")}>Experience</a>
          <a href={homePath("#about")}>About</a>
          <a href={homePath("#contact")}>Contact</a>
        </nav>
      </header>
      {project ? <CaseStudyPage project={project} /> : route === 'home' ? <HomePage /> : <MissingProject />}
      <footer className="footer-note wrap">© 2026 Pritam Mahanta</footer>
    </>
  )
}
