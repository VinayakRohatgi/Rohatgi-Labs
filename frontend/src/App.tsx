import { useEffect, useState } from 'react'
import { fallbackPortfolio } from './data/fallback'
import type { Portfolio } from './types'

const skills = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C#', 'Kotlin'] },
  { group: 'Backend & frontend', items: ['FastAPI', 'Flask', 'React', 'Node.js', 'REST APIs', 'Pytest'] },
  { group: 'AI & machine learning', items: ['LLM integration', 'RAG pipelines', 'Computer vision', 'NLP', 'TensorFlow', 'OpenCV', 'EasyOCR', 'Scikit-learn'] },
  { group: 'Cloud & engineering', items: ['AWS EC2', 'Azure AI', 'Docker', 'Git', 'CI/CD', 'Linux', 'PostgreSQL', 'MongoDB', 'Firebase'] },
]

const experience = [
  { role: 'ML Team & Project Lead', company: 'Innovalte — Deakin University Capstone', date: 'AUG 2025 — FEB 2026', detail: 'Led ML development for WalkBuddy and coordinated a 25-person multidisciplinary team across ML, software, hardware and testing.' },
  { role: 'AI Chatbot Developer', company: 'Deakin University', date: '2024', detail: 'Independently designed, built and deployed a cloud-hosted chatbot using FastAPI, Firebase, Docker, AWS EC2 and RAG.' },
  { role: 'Client Consultant', company: 'Solar Power Hub', date: 'MAR 2024 — MAR 2026', detail: 'Translated client requirements into practical technical recommendations for residential and commercial customers.' },
  { role: 'Software Engineering Intern', company: 'Inframandi', date: 'AUG 2022 — JAN 2023', detail: 'Developed responsive applications using React and Node.js, integrated REST APIs and worked with SQL.' },
]

const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export default function App() {
  const [portfolio, setPortfolio] = useState<Portfolio>(fallbackPortfolio)
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    fetch(`${apiBase}/api/portfolio`)
      .then((r) => { if (!r.ok) throw new Error('API unavailable'); return r.json() })
      .then((data: Portfolio) => { setPortfolio(data); setApiStatus('online') })
      .catch(() => setApiStatus('offline'))
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">R.</span><span>ROHATGI<span className="brand-light">LABS</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#work" onClick={closeMenu}>Work <sup>03</sup></a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#stack" onClick={closeMenu}>Stack</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO ENGINEERING & FREELANCE OPPORTUNITIES <span className="eyebrow-line" /></div>
            <h1>Building ideas<br />into <span className="accent-word">intelligent</span><br /><span className="outline-word">experiences.</span></h1>
            <p className="hero-intro">I'm <strong>Vinayak Rohatgi</strong> — a software engineer working at the intersection of applied AI, full-stack development and real-world problem solving.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span>↘</span></a><a className="text-link" href="#contact">Have a project in mind? <span>↗</span></a></div>
          </div>
          <div className="hero-art" aria-label="Abstract orbital graphic">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="orbit-core"><span>AI</span><i>✳</i></div>
            <span className="orbit-label label-top">THINK / BUILD</span><span className="orbit-label label-bottom">HUMAN-CENTRED TECH</span>
            <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
          </div>
          <div className="hero-foot"><span>01 / INTRODUCTION</span><span>{portfolio.location.toUpperCase()}</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="ticker" aria-label="Areas of focus"><div className="ticker-track">{['APPLIED AI', 'FULL-STACK DEVELOPMENT', 'COMPUTER VISION', 'CLOUD ENGINEERING', 'APPLIED AI', 'FULL-STACK DEVELOPMENT'].map((x, i) => <span key={i}>{x}<b>✳</b></span>)}</div></section>

        <section className="section-wrap intro-section" id="about">
          <div className="section-kicker">02 / THE APPROACH</div>
          <div className="intro-grid"><h2>Curiosity meets<br /><span className="serif-accent">engineering.</span></h2><div className="intro-text"><p>{portfolio.summary} I enjoy taking ideas from an early concept through architecture, implementation and deployment.</p><p>My approach is practical: understand the problem, choose the right tools, measure the trade-offs and build something people can actually use.</p><a className="underlined-link" href="mailto:vin.rohatgi@gmail.com">Let's make something useful <span>↗</span></a></div></div>
          <div className="stat-row"><div><strong>25</strong><span>TEAM MEMBERS<br />COORDINATED</span></div><div><strong>03</strong><span>FEATURED<br />PROJECTS</span></div><div><strong>AI +</strong><span>FULL-STACK<br />FOCUS</span></div><div><strong>AU</strong><span>BASED IN<br />MELBOURNE</span></div></div>
        </section>

        <section className="work-section" id="work"><div className="section-wrap">
          <div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Proof of <span className="serif-accent">practice.</span></h2></div><p>A few projects exploring how software and AI can solve meaningful problems.</p></div>
          <div className="project-list">{portfolio.projects.map((project, i) => <article className="project-card" key={project.slug}>
            <div className={`project-visual visual-${i + 1}`}><span className="visual-index">0{i + 1}</span>{i === 0 ? <div className="visual-walk"><span className="radar-ring" /><span className="radar-ring ring-two" /><span className="radar-point">✳</span><span className="visual-caption">ENVIRONMENT / UNDERSTANDING</span></div> : i === 1 ? <div className="chat-visual"><div className="chat-line line-a" /><div className="chat-line line-b" /><div className="chat-line line-c" /><span>context → answer</span></div> : <div className="hand-visual">✳<span>VISION / LANGUAGE</span></div>}</div>
            <div className="project-info"><div className="project-meta"><span>{project.category}</span><span>{project.period}</span></div><h3>{project.name}</h3><p>{project.summary}</p><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-bottom"><span>{project.status}</span><span className="arrow-circle">↗</span></div></div>
          </article>)}</div>
          <p className="section-note">Detailed case studies, architecture diagrams and live demos are part of the next release.</p>
        </div></section>

        <section className="section-wrap stack-section" id="stack"><div className="section-kicker">04 / TOOLS OF THE TRADE</div><div className="section-heading"><h2>My technical <span className="serif-accent">language.</span></h2><p>Tools are choices. The problem comes first.</p></div><div className="skills-grid">{skills.map((group, i) => <div className="skill-group" key={group.group}><div className="skill-number">0{i + 1}</div><h3>{group.group}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></section>

        <section className="experience-section" id="experience"><div className="section-wrap"><div className="section-kicker">05 / THE JOURNEY</div><div className="section-heading"><h2>Experience in <span className="serif-accent">motion.</span></h2><p>Learning, collaborating and delivering across disciplines.</p></div><div className="timeline">{experience.map((item, i) => <article className="timeline-item" key={item.role}><span className="timeline-index">0{i + 1}</span><div><div className="timeline-date">{item.date}</div><h3>{item.role}</h3><div className="timeline-company">{item.company}</div><p>{item.detail}</p></div></article>)}</div></div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker">06 / YOUR MOVE</div><h2>Have a good<br />problem? <span className="serif-accent">Let's solve it.</span></h2><p>Open to software engineering opportunities and thoughtful freelance collaborations across AI and full-stack development.</p><a className="button button-light" href="mailto:vin.rohatgi@gmail.com?subject=Let's%20work%20together">Start a conversation <span>↗</span></a><div className="contact-links"><a href="mailto:vin.rohatgi@gmail.com">EMAIL ↗</a><a href="https://github.com/VinayakRohatgi" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/vinayak-rohatgi-94156b158" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div></div></section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">R.</span><span>ROHATGI<span className="brand-light">LABS</span></span></a><span>DESIGNED TO THINK. BUILT TO WORK.</span><span>© {new Date().getFullYear()} VINAYAK ROHATGI</span><span className={`api-indicator ${apiStatus}`}><i /> API {apiStatus === 'checking' ? 'CHECKING' : apiStatus.toUpperCase()}</span></footer>
    </div>
  )
}
