import { useEffect, useRef, useState } from 'react'
import HeroVisual from './components/HeroVisual'
import ProjectGallery from './components/ProjectGallery'
import Background from './components/Background'
import CaseStudyPage, { MissingProject } from './components/CaseStudyPage'
import { projects } from './data/projects'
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
            <a className="plain-link resume-link" href="/resume/Pritam_Mahanta_Resume.pdf" download="Pritam_Mahanta_Resume.pdf" aria-label="Download resume (PDF)">Resume <span aria-hidden="true">↓</span></a>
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

export default function App({ initialHash = '' }: { initialHash?: string }) {
  const [hash, setHash] = useState(initialHash)
  const previousCase = useRef(hash.startsWith('#/projects/'))
  const isCase = hash.startsWith('#/projects/')
  const project = isCase ? projects.find(item => hash === `#/projects/${item.id}`) : undefined

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    document.title = isCase
      ? `${project?.name ?? 'Project not found'} — Pritam Mahanta`
      : 'Pritam Mahanta — Software Engineer'

    const description = isCase
      ? project?.description ?? 'Browse selected software engineering projects by Pritam Mahanta.'
      : 'Pritam Mahanta — software engineer working across backend systems, applied AI, and developer tools.'
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)

    const justLeftCase = previousCase.current && !isCase
    previousCase.current = isCase
    if (isCase || justLeftCase) {
      const main = document.getElementById('main')
      main?.focus({ preventScroll: true })
      if (isCase) window.scrollTo({ top: 0, behavior: 'instant' })
      else {
        // Native hash navigation runs before the homepage mounts when leaving a case study.
        const target = document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView({ behavior: 'instant' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
  }, [hash, isCase, project])

  return (
    <>
      <a className="skip-link" href="#main" onClick={event => {
        // In case studies #main would otherwise route back to the homepage.
        if (isCase) {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }
      }}>Skip to content</a>
      <header className="site-header wrap">
        <a href="#main" className="wordmark" aria-label="pm. — Pritam Mahanta home">pm<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      {isCase ? (project ? <CaseStudyPage key={project.id} project={project} /> : <MissingProject />) : <HomePage />}
      <footer className="footer-note wrap">© 2026 Pritam Mahanta</footer>
    </>
  )
}
