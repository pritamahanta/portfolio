import { achievements, experience, featuredAchievement, programmingProfiles } from '../data/profile'
import './Background.css'

export default function Background() {
  return (
    <>
      <section id="experience" className="section experience-section" aria-labelledby="experience-heading">
        <div className="section-heading">
          <h2 id="experience-heading">Experience<span>.</span></h2>
        </div>
        <article className="experience-entry" data-reveal>
          <div className="experience-identity">
            <p className="eyebrow">{experience.period}</p>
            <h3>{experience.company}</h3>
            <p className="experience-location">{experience.location}</p>
          </div>
          <div className="experience-body">
            <h4>{experience.role}</h4>
            <p>{experience.description}</p>
            <dl className="experience-metrics" aria-label="Reported internship impact">
              {experience.metrics.map(metric => (
                <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
              ))}
            </dl>
            <p>{experience.impact}</p>
          </div>
        </article>
      </section>

      <section id="achievements" className="section achievement-section" aria-labelledby="achievements-heading">
        <div className="section-heading">
          <h2 id="achievements-heading">Achievements<span>.</span></h2>
          <p>Competitive programming</p>
        </div>
        <div className="achievement-layout">
          <article className="achievement-featured" data-reveal>
            <p className="eyebrow">{featuredAchievement.year} · Onsite regional</p>
            <p className="achievement-large-rank">{featuredAchievement.rank}</p>
            <div>
              <h3>{featuredAchievement.name}</h3>
              <p className="achievement-description">{featuredAchievement.description}</p>
            </div>
          </article>
          <div className="achievement-list">
            {achievements.map(achievement => (
              <article className="achievement-entry" data-reveal key={achievement.name}>
                <p className="achievement-rank">{achievement.rank}</p>
                <div>
                  <h3>{achievement.name}</h3>
                  <p>{achievement.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="profile-section" data-reveal>
          <div className="profile-heading">
            <h3>Programming profiles</h3>
            <p>Rank tiers as of Dec 2026</p>
          </div>
          <ul className="profile-links">
            {programmingProfiles.map(profile => (
              <li key={profile.name}>
                <a href={profile.href} target="_blank" rel="noreferrer" aria-label={`${profile.name} — ${profile.rank} (opens in a new tab)`}>
                  <span className="profile-name">{profile.name}</span>
                  <span className="profile-rank">{profile.rank}</span>
                  <span className="profile-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="section about-section" aria-labelledby="about-heading">
        <h2 id="about-heading">About<span>.</span></h2>
        <div className="about-body">
          <p className="about-lead" data-reveal>
            I’m a final-year Information Technology student interested in building useful software and understanding how systems work under the hood.
          </p>
          <div className="about-facts">
            <article className="about-fact" data-reveal>
              <p className="eyebrow">Education</p>
              <h3>Jalpaiguri Government Engineering College</h3>
              <p>B.Tech in Information Technology · Expected May 2027</p>
              <p className="about-emphasis">CGPA: 8.50/10</p>
            </article>
            <article className="about-fact" data-reveal>
              <p className="eyebrow">Community</p>
              <h3>JICPC · Event Lead</h3>
              <p>Led problem-setting, logistics and technical execution for an ICPC-style contest with 30+ teams at Sristi Tech Fest.</p>
            </article>
            <article className="about-fact about-interests" data-reveal>
              <p className="eyebrow">Away from the screen</p>
              <p>Outside engineering, I enjoy fashion, music and coffee.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
