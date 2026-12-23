import { projects } from '../data/projects'
import { homePath, projectPath } from '../routes'
import type { Project } from '../data/projects'
import { caseStudies } from '../data/caseStudies'
import { ProjectVisual } from './ProjectGallery'
import './CaseStudyPage.css'

export default function CaseStudyPage({ project }: { project: Project }) {
  const study = caseStudies[project.id]
  const next = projects[(projects.findIndex(item => item.id === project.id) + 1) % projects.length]

  return (
    <main id="main" className="wrap case-study" tabIndex={-1}>
      <a className="case-back" href={homePath("#work")}><span aria-hidden="true">←</span> Selected work</a>
      <header className="case-hero">
        <div className="case-intro">
          <p className="eyebrow">{project.category} · {study.period}</p>
          <h1 className="case-title">{project.name}<span>.</span></h1>
          <p className="case-summary">{project.description}</p>
          <div className="case-hero-links">
            {project.links.map(link => (
              <a className="primary-link" href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
            ))}
            <a className="plain-link" href={project.href} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <ProjectVisual id={project.id} eager />
      </header>

      <section className="case-section" aria-labelledby="overview-heading">
        <h2 id="overview-heading">Overview<span>.</span></h2>
        <div className="case-body case-overview">
          <div><h3>The problem</h3><p>{study.problem}</p></div>
          <div><h3>The solution</h3><p>{study.solution}</p></div>
          <div className="case-stack">
            <h3>Technologies</h3>
            <ul className="project-technologies">
              {study.stack.map(technology => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="case-section" aria-labelledby="architecture-heading">
        <h2 id="architecture-heading">How it works<span>.</span></h2>
        <div className="case-body case-flows">
          {study.flows.map(flow => (
            <div key={flow.title}>
              <h3>{flow.title}</h3>
              <ol className="case-flow">
                {flow.steps.map(step => (
                  <li key={step.title}>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="case-section" aria-labelledby="decisions-heading">
        <h2 id="decisions-heading">Engineering decisions<span>.</span></h2>
        <div className="case-body case-decisions">
          {study.decisions.map(decision => <article key={decision.title}><h3>{decision.title}</h3><p>{decision.description}</p></article>)}
        </div>
      </section>

      <section className="case-section" aria-labelledby="outcome-heading">
        <h2 id="outcome-heading">Outcome<span>.</span></h2>
        <div className="case-body case-outcome">
          {'metrics' in project && (
            <dl className="project-metrics" aria-label="Product metrics as of December 2026">
              {project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
            </dl>
          )}
          <p>{study.outcome}</p>
          <div className="case-limitations">
            <h3>Current limitations</h3>
            <p>{study.limitations}</p>
          </div>
          <a className="project-link" href={project.href} target="_blank" rel="noreferrer">Inspect source and documentation <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer className="case-next">
        <a className="case-back" href={homePath("#work")}><span aria-hidden="true">←</span> All projects</a>
        <a className="case-next-link" href={projectPath(next.id)}>
          <span className="eyebrow">Next project</span>
          <span>{next.name} <span aria-hidden="true">→</span></span>
        </a>
      </footer>
    </main>
  )
}

export function MissingProject() {
  return (
    <main id="main" className="wrap case-study missing-project" tabIndex={-1}>
      <p className="eyebrow">Page not found</p>
      <h1 className="case-title">Back to work<span>.</span></h1>
      <a className="primary-link" href={homePath("#work")}>Browse projects <span aria-hidden="true">→</span></a>
    </main>
  )
}
