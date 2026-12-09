import { useState } from 'react'
import { projects } from '../data/projects'

const devices = ['desktop', 'tablet', 'mobile']

function ProjectPreview({ project }) {
  const [device, setDevice] = useState('')
  const available = devices.filter((name) => project.screenshots?.[name])
  const selected = available.includes(device) ? device : available[0]

  return (
    <>
      {selected ? (
        <div className="project-preview">
          {available.length > 1 && (
            <div className="segmented" role="group" aria-label="Project screenshot size">
              {available.map((name) => <button key={name} type="button" aria-pressed={selected === name} onClick={() => setDevice(name)}>{name}</button>)}
            </div>
          )}
          <figure className={'device-frame ' + selected}>
            <img loading="lazy" decoding="async" src={import.meta.env.BASE_URL + project.screenshots[selected]} alt={project.name + ' ' + selected + ' screenshot'} />
          </figure>
          {project.screenshotCaption && <p className="preview-caption">{project.screenshotCaption}</p>}
        </div>
      ) : project.id === 'agroconnect' && (
        <figure className="project-art">
          <img loading="lazy" decoding="async" width="620" height="390" src={import.meta.env.BASE_URL + 'field.svg'} alt="" />
          <figcaption>Project illustration</figcaption>
        </figure>
      )}
      <div className="project-links">
        {project.live && <a className="button primary" href={project.live} target={project.liveNewTab ? '_blank' : undefined} rel={project.liveNewTab ? 'noopener noreferrer' : undefined} aria-label={project.liveNewTab ? 'View Live Project (opens in a new tab)' : undefined}>View Live Project <span aria-hidden="true">↗</span></a>}
        {project.source && <a className="button outline" href={project.source}>View Source Code <span aria-hidden="true">↗</span></a>}
        {project.caseStudy && <a className="text-link" href={'#case-' + project.id} onClick={() => { document.getElementById('case-' + project.id).open = true }}>Read Case Study <span aria-hidden="true">↓</span></a>}
      </div>
    </>
  )
}

export function SectionTitle({ number, label, title, children }) {
  return <div className="section-head"><p className="eyebrow"><span>{number}</span> / {label}</p><h2>{title}</h2>{children && <p className="section-intro">{children}</p>}</div>
}

export function Work() {
  return (
    <section id="work" tabIndex={-1} className="section wrap">
      <SectionTitle number="01" label="Portfolio" title="Selected work." />
      <div className="work-grid">
        {projects.map((project) => (
          <article className={'project ' + project.color} key={project.id}>
            <div className="project-copy">
              <p className="eyebrow">{project.number} / {project.category || project.status}</p>
              <h3>{project.name}</h3>
              {project.description && <p>{project.description}</p>}
              {project.id === 'agroconnect' && <p className="project-note">Frontend demonstration only. Registration and checkout simulate the experience without real authentication or payment processing.</p>}
              {project.technologies && <ul className="chips" aria-label="Technologies">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
            {(project.live || project.source || project.caseStudy || Object.keys(project.screenshots || {}).length > 0) && <ProjectPreview project={project} />}
            {project.features && (
              <details className="project-details">
                <summary>Explore project features</summary>
                <ul className="feature-list">{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
              </details>
            )}
            {project.caseStudy && (
              <details id={'case-' + project.id} className="project-details">
                <summary>{project.name} case study</summary>
                <div className="case-grid">
                  {project.caseStudy.map(([title, copy]) => <div key={title}><h4>{title}</h4><p>{copy}</p></div>)}
                </div>
              </details>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
