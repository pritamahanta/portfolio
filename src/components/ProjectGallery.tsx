import { projects } from '../data/projects'
import { assetPath, projectPath } from '../routes'
import type { Project } from '../data/projects'
import './ProjectGallery.css'

export function ProjectVisual({ id, eager = false }: { id: Project['id']; eager?: boolean }) {
  if (id === 'cfpm') {
    return (
      <figure className="project-visual cfpm-visual">
        <img
          src={assetPath("projects/cfpm-timings.webp")}
          width={1280}
          height={800}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
          alt="CF Performance Mirror's published Timings preview, showing solve times, attempts and failure rates on a Codeforces profile."
        />
        <figcaption className="visual-caption">Extension preview · Timings</figcaption>
      </figure>
    )
  }

  if (id === 'codetrail') {
    return (
      <figure className="project-visual codetrail-visual">
        <div className="flow-illustration" role="img" aria-label="CodeTrail investigation flow: the question enters an iterative agent loop, which calls retrieval tools over the indexed repository snapshot and returns an answer with commit citations.">
          <div className="flow-panel">
            <div className="flow-toolbar"><span className="flow-dot" /><span>Investigation flow</span><span>CodeTrail</span></div>
            <div className="flow-content" aria-hidden="true">
              <div className="flow-node flow-input">Question</div>
              <div className="flow-arrow flow-input-arrow">↓</div>
              <div className="flow-agent-row">
                <div className="flow-node flow-agent"><small>LLM</small>Agent loop</div>
                <div className="flow-link">⇄</div>
                <div className="flow-node flow-tools"><small>TOOLS</small>Retrieval</div>
              </div>
              <div className="flow-branches">
                <div><span className="flow-arrow">↓</span><div className="flow-node flow-output">Cited answer</div></div>
                <div><span className="flow-arrow">↕</span><div className="flow-node flow-snapshot">Indexed snapshot</div></div>
              </div>
            </div>
          </div>
        </div>
        <figcaption className="visual-caption">Architecture illustration</figcaption>
      </figure>
    )
  }

  return (
    <figure className="project-visual pash-visual">
      <div className="terminal-window" aria-label="Illustrative example of echo and a pipeline in Pash">
        <div className="terminal-title" aria-hidden="true">
          <span className="terminal-lights"><i /><i /><i /></span>
          <span>pash — example session</span>
        </div>
        <pre className="terminal-code"><code><span className="terminal-comment"># A shell built from scratch in C</span>{'\n\n'}<span className="terminal-prompt">$ </span>echo Hello World{'\n'}<span className="terminal-output">Hello World</span>{'\n\n'}<span className="terminal-prompt">$ </span>echo hello | wc -w{'\n'}<span className="terminal-output">1</span>{'\n\n'}<span className="terminal-prompt">$ </span><span className="terminal-cursor"> </span></code></pre>
      </div>
      <figcaption className="visual-caption">Shell command example</figcaption>
    </figure>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card ${project.id === 'cfpm' ? 'project-featured' : ''}`} data-reveal>
      <ProjectVisual id={project.id} />
      <div className="project-card-info">
        <p className="eyebrow">{project.category}</p>
        <h3><a className="project-title-link" href={projectPath(project.id)}>{project.name}</a></h3>
        <p className="project-description">{project.description}</p>
        {'metrics' in project && (
          <div className="project-metrics-block">
          <dl className="project-metrics" aria-label="Metrics from December 2026">
            {project.metrics.map(metric => (
              <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
            ))}
          </dl>
          <p className="metrics-date">As of December 2026</p>
          </div>
        )}
        <p className="project-detail">{project.detail}</p>
        <ul className="project-technologies" aria-label="Technologies">
          {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-links" aria-label={`${project.name} links`}>
          <a className="project-link case-link" href={projectPath(project.id)} aria-label={`Read ${project.name} case study`}>Case study <span aria-hidden="true">→</span></a>
          {project.links.map(link => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="project-link">
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
          <a href={project.href} target="_blank" rel="noreferrer" className="project-link source-link">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export default function ProjectGallery() {
  return (
    <section id="work" className="work-section section" aria-labelledby="work-heading">
      <div className="section-heading">
        <h2 id="work-heading">Selected work<span>.</span></h2>
        <p>2025 — 2026</p>
      </div>
      <div className="project-gallery">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}
