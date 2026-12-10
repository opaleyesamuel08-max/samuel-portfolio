import { useEffect, useRef, useState } from 'react'
import { profile, journey } from './data/profile'
import { skills } from './data/skills'
import { DemoForm } from './components/DemoForm'
import { Lab } from './components/Lab'
import { SectionTitle, Work } from './components/Work'
import './App.css'

const sections = [
  ['home', 'Home'], ['about', 'About'], ['work', 'Work'], ['skills', 'Skills'],
  ['lab', 'Frontend Lab'], ['education', 'Education'], ['contact', 'Contact'],
]
const pageOrder = ['home', 'work', 'about', 'skills', 'lab', 'education', 'contact']
const asset = (path) => import.meta.env.BASE_URL + path

function savedTheme() {
  try {
    return localStorage.getItem('os-portfolio-theme') === 'evening' ? 'evening' : 'light'
  } catch {
    return 'light'
  }
}

function Logo() {
  return <a href="#home" className="logo" aria-label={profile.name + ", home"}>SO<span>.</span></a>
}

function Header({ theme, setTheme }) {
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState('home')
  const menu = useRef(null)

  useEffect(() => {
    let frame = 0
    function update() {
      const threshold = Math.min(200, window.innerHeight * 0.32)
      const current = pageOrder.findLast((id) => document.getElementById(id).getBoundingClientRect().top <= threshold)
      setActive(current || 'home')
    }
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('load', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('load', onScroll)
    }
  }, [])

  useEffect(() => {
    if (expanded) document.querySelector('#main-nav a')?.focus()
  }, [expanded])

  function follow(event, id) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    setExpanded(false)
    document.getElementById(id).focus({ preventScroll: true })
  }

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false)
        menu.current.focus()
      }
    }}>
      <div className="wrap header-inner">
        <div className="brand"><Logo /><span>{profile.name}<small>Frontend developer</small></span></div>
        <nav id="main-nav" className={expanded ? 'nav open' : 'nav'} aria-label="Main navigation">
          {sections.map(([id, title]) => <a key={id} href={'#' + id} onClick={(event) => follow(event, id)} aria-current={active === id ? 'location' : undefined}>{title}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Evening theme" aria-pressed={theme === 'evening'} onClick={() => setTheme(theme === 'light' ? 'evening' : 'light')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {theme === 'light' ? <path d="M20 15.3A8.5 8.5 0 0 1 8.7 4 8.5 8.5 0 1 0 20 15.3Z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19" /></>}
            </svg>
          </button>
          <button ref={menu} className="icon-button menu" type="button" aria-controls="main-nav" aria-expanded={expanded} aria-label={expanded ? 'Close navigation' : 'Open navigation'} onClick={() => setExpanded(!expanded)}><span aria-hidden="true">{expanded ? '×' : '☰'}</span></button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" tabIndex={-1} className="wrap hero">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />Available for frontend opportunities</p>
        <h1>I turn ideas into <em>digital experiences.</em></h1>
        <p className="hero-intro">{profile.introduction}</p>
        <div className="button-row">
          <a className="button primary" href="#work">Explore My Work <span aria-hidden="true">↘</span></a>
          <a className="button outline" href="#contact">Contact Me</a>
          {profile.cv && <a className="button outline" href={asset(profile.cv)} download>Download CV</a>}
        </div>
        <a className="text-link hero-github" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <figure className="hero-figure">
        <img width="540" height="480" src={asset(profile.portrait || 'studio.svg')} alt={profile.portrait ? 'Portrait of ' + profile.name : ''} />
        <figcaption><span>{profile.portrait ? profile.name : 'The developer studio'}</span><span aria-hidden="true">✳</span></figcaption>
      </figure>
    </section>
  )
}

function About() {
  return (
    <section id="about" tabIndex={-1} className="section wrap about">
      <div>
        <SectionTitle number="02" label="About me" title="Beyond the Code." />
        <div className="about-copy">
          <p>I studied Public Administration at university before moving into software development. What connects the two for me is practical problem-solving. I like understanding how a process works, where people get stuck and what would make it easier to use.</p>
          <p>Frontend development gives me a way to work through those questions in code. I’m building responsive interfaces with React and JavaScript while continuing my software development training at New Horizons.</p>
        </div>
      </div>
      <aside className="about-card"><span aria-hidden="true">↗</span><h3>Where I’m headed</h3><p>I’m working toward becoming a full-stack developer so I can build useful digital products across both the interface and the systems that support it.</p></aside>
    </section>
  )
}

function Toolkit() {
  return (
    <section id="skills" tabIndex={-1} className="section wrap">
      <SectionTitle number="03" label="Technical skills" title="The toolkit." />
      <div className="skill-grid">
        {skills.map(({ title, note, items }) => (
          <article className="skill-card" key={title}>
            <h3>{title}</h3><p>{note}</p>
            <ul>{items.map(([name, icon]) => (
              <li key={name}>
                {icon === 'responsive' ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="4" width="15" height="11" rx="1" /><path d="M5 19h6m-3-4v4" /><rect x="15" y="10" width="7" height="11" rx="1" /></svg> : <img loading="lazy" width="18" height="18" alt="" src={asset('tech/' + icon + '.svg')} />}
                {name}
              </li>
            ))}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" tabIndex={-1} className="section wrap education">
      <SectionTitle number="05" label="Education" title="The learning journey." />
      <ol className="timeline">
        {journey.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
      </ol>
      <aside className="resume">
        <h3>Résumé</h3>
        <p>{profile.cv ? 'Download a PDF copy of my CV.' : 'A CV PDF has yet to be published.'}</p>
        {profile.cv && <a className="button primary" href={asset(profile.cv)} download>Download CV <span aria-hidden="true">↓</span></a>}
        <button type="button" className="button outline print-control" onClick={() => window.print()}>Print portfolio</button>
      </aside>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="section contact">
      <div className="wrap contact-grid">
        <div>
          <SectionTitle number="06" label="Get in touch" title="Let’s build something together.">I’m open to frontend internships, junior developer opportunities and collaborations on useful web products.</SectionTitle>
          <div className="contact-links">
            <a className="text-link" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
            {profile.email && <a className="text-link" href={'mailto:' + profile.email}>{profile.email}</a>}
            {profile.phone && <a className="text-link" href={'tel:' + profile.phone}>{profile.phone}</a>}
            {profile.linkedin && <a className="text-link" href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
        <DemoForm contact />
      </div>
    </section>
  )
}

export default function App() {
  const [theme, setTheme] = useState(savedTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'evening' ? '#252D40' : '#F5F2E9'
    try { localStorage.setItem('os-portfolio-theme', theme) } catch { /* Theme remains usable for this session. */ }
  }, [theme])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header theme={theme} setTheme={setTheme} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <About />
        <Toolkit />
        <Lab />
        <Education />
        <Contact />
      </main>
      <footer className="footer wrap"><Logo /><p>{profile.name} · Frontend developer</p><a className="text-link" href="#home">Back to top <span aria-hidden="true">↑</span></a></footer>
    </>
  )
}
