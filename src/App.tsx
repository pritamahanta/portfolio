import HeroVisual from './components/HeroVisual'
import ProjectGallery from './components/ProjectGallery'
import Background from './components/Background'
import { useSectionReveal } from './hooks/useSectionReveal'

export default function App() {
  const main = useSectionReveal()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a href="#main" className="wordmark" aria-label="Pritam Mahanta home">pm<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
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

        <ProjectGallery />

        <Background />

        <footer id="contact" className="section contact-section" data-reveal>
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Let's connect<span>.</span></h2>
          </div>
          <div className="contact-links">
            <a href="mailto:pritamahanta@gmail.com">Email <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/pritamahanta" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/pritamahanta/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </footer>
      </main>
      <div className="footer-note wrap">© {new Date().getFullYear()} Pritam Mahanta</div>
    </>
  )
}
