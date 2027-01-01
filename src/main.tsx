import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig, motion } from 'motion/react'
import {
  ArrowDown,
  Goal,
  Telescope,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import { Gateway } from './Gateway'
import { Projects } from './Projects'
import { email, github, linkedin, resume, skills } from './data'
import './style.css'
import './showcase.css'

const sections = ['Home', 'Projects', 'Experience', 'About', 'Contact']

function Socials() {
  return (
    <div className="socials">
      <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.26.79-.57v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.73 1.26 3.4.96.1-.75.4-1.26.74-1.55-2.58-.3-5.29-1.29-5.29-5.74 0-1.27.46-2.3 1.2-3.11-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.81 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08a4.48 4.48 0 0 1 1.2 3.11c0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.15v3.19c0 .31.21.68.8.57A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a href={linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3.1 7.2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM4.4 19.7h3.4V9.5H4.4Zm5.5 0h3.4v-5.1c0-1.4.6-2.5 1.94-2.5 1.36 0 1.67 1.1 1.67 2.5v5.1h3.35v-5.87c0-3.14-1.61-4.6-3.83-4.6a3.6 3.6 0 0 0-3.13 1.73V9.5H9.9Z"
          />
        </svg>
      </a>
      <a href={'mailto:' + email} aria-label="Email Ankan">
        <Mail strokeWidth={1.8} />
      </a>
    </div>
  )
}

function Header({ light, toggle }: { light: boolean; toggle: () => void }) {
  const [profile, setProfile] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  useEffect(() => {
    if (open) document.querySelector<HTMLElement>('#navigation a')?.focus()
  }, [open])
  useEffect(() => {
    function locate() {
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      const current = sections.filter(
        (s) =>
          document.getElementById(s.toLowerCase())!.getBoundingClientRect().top <=
          innerHeight * 0.32,
      )
      setActive(end ? 'Contact' : current.at(-1) || 'Home')
    }
    locate()
    window.addEventListener('scroll', locate)
    window.addEventListener('resize', locate)
    return () => {
      window.removeEventListener('scroll', locate)
      window.removeEventListener('resize', locate)
    }
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          document.getElementById('menu')?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="bar wrap">
        <button
          className="brand"
          aria-haspopup="dialog"
          onClick={() => {
            setOpen(false)
            setProfile(true)
          }}
        >
          <img src="/ankan.webp" alt="" width="36" height="36" />
          Ankan Banerjee
        </button>
        {profile && (
          <dialog
            className="profile"
            aria-labelledby="greeting"
            ref={(node) => {
              if (node && !node.open) node.showModal()
            }}
            onClose={() => setProfile(false)}
            onKeyDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              if (e.target === e.currentTarget) e.currentTarget.close()
            }}
          >
            <div className="inside">
              <div className="section-title">
                <img src="/ankan.webp" width="90" height="90" alt="Ankan Banerjee" />
                <button
                  className="icon"
                  aria-label="Close introduction"
                  onClick={(e) => e.currentTarget.closest('dialog')?.close()}
                >
                  <X />
                </button>
              </div>
              <h2 id="greeting">Hey, I’m Ankan!</h2>
              <p>
                I’m a computer science student in Kolkata. I build tools that help people use AI,
                from a gateway that routes requests across 12 providers to a search engine for PDFs.
              </p>
              <p>
                When I’m away from my editor, I’m usually watching football or digging into a
                question that caught my attention.
              </p>
              <Socials />
            </div>
          </dialog>
        )}
        <nav id="navigation" className={open ? 'open' : ''} aria-label="Main">
          {sections.map((item) => (
            <a
              key={item}
              href={'#' + item.toLowerCase()}
              aria-current={active === item ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {item}
              {active === item && (
                <motion.span layoutId="location" transition={{ duration: 0.25 }} />
              )}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="icon theme"
            aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' theme'}
            onClick={toggle}
          >
            {light ? <Moon size={19} /> : <Sun size={20} />}
          </button>
          <a href={resume} className="button resume" download>
            Résumé <Download size={15} />
          </a>
          <button
            id="menu"
            className="icon"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap intro">
        <div className="copy">
          <div className="status">
            <span />
            Available for work
          </div>
          <h1>Ankan Banerjee</h1>
          <p className="role">Software &amp; AI Engineer</p>
          <p className="bio">
            I build backend systems for AI applications, from routing LLM requests to automating
            payment recovery.
          </p>
          <div className="actions">
            <a href="#projects" className="button primary ts-button">
              View projects <ArrowDown size={17} />
            </a>
            <a href="#contact" className="button">
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="meta">
            <Socials />
            <span className="location">
              <MapPin size={16} />
              Kolkata, India
            </span>
          </div>
        </div>
        <Gateway />
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="block" id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        <div className="split">
          <div>
            <h3>AI Developer Intern</h3>
            <p>JD Jones &amp; Co. (P) Ltd.</p>
            <small>Apr – Jun 2026 · Kolkata, India</small>
          </div>
          <div className="work">
            <h4>Order automation</h4>
            <p>
              Working with a senior developer, I built modules for a prototype ERP system to
              validate purchase orders, create sales orders, and generate quotations. The team
              processed about 200 purchase orders a month, with a 30–40% faster order workflow.
            </p>
            <h4>Procurement outreach</h4>
            <p>
              I built the foundation of a Hermes agent that gathered leads from GeM and Palladium.
              Campaigns reached 50–60 officials across 25–30 companies each, with a reply or enquiry
              rate of about 12–13%.
            </p>
            <h4>Internal knowledge assistant</h4>
            <p>
              I developed a retrieval-based chat assistant that answers questions from company
              documents and saves new conversation content when it meets a relevance threshold.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <div id="about">
      <section className="block">
        <div className="wrap about">
          <img
            src="/portrait.webp"
            alt="Ankan Banerjee taking a mirror portrait"
            width="980"
            height="1305"
            loading="lazy"
          />
          <div>
            <h2>About me</h2>
            <p>
              I’m Ankan, a computer science student in Kolkata. I’m interested in what happens
              around a model when it becomes part of a working system.
            </p>
            <p>
              What should happen when a provider times out? Which actions can an agent take on its
              own? Those questions shape how I design APIs, background jobs, and safeguards.
            </p>
            <section className="education">
              <h3>Education</h3>
              <p>
                B.Tech in Computer Science
                <br />
                Techno International New Town, Kolkata
              </p>
              <small>Expected July 2027 · 8.06 CGPA through semester 6</small>
            </section>
          </div>
        </div>
      </section>
      <section className="block">
        <div className="wrap interests">
          <h2>Beyond code</h2>
          <div>
            <article>
              <Goal size={28} />
              <h3>Reading the game</h3>
              <p>
                I love watching football the way a professional analyst would. I follow the runs off
                the ball, look for what triggers a press, and rewind to see how a player found
                space.
              </p>
            </article>
            <article>
              <Telescope size={28} />
              <h3>Research rabbit holes</h3>
              <p>
                A random question can take over my evening. I’ll look up one detail, follow a
                reference, and end up reading about a subject I’d barely heard of that morning.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="block">
        <div className="wrap split skills">
          <h2>Technical skills</h2>
          <dl>
            {skills.map(([name, details]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{details}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email')!)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
    }
  }
  return (
    <section className="block contact" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>I’m open to software engineering and AI engineering roles.</p>
        <div className="email">
          <a id="email" href={'mailto:' + email}>
            {email}
          </a>
          <button className="icon" onClick={copy} aria-label="Copy email address">
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <span role="status">{copied ? 'Copied' : ''}</span>
        </div>
        <Socials />
      </div>
    </section>
  )
}

function App() {
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')
  function toggle() {
    const next = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', light ? '#000000' : '#ffffff')
    try {
      localStorage.setItem('theme', next)
    } catch {}
    setLight(!light)
  }
  return (
    <MotionConfig reducedMotion="user">
      <Header light={light} toggle={toggle} />
      <main>
        <Hero />
        <Projects />

        <Experience />
        <About />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Ankan Banerjee</span>
          <a href="#home">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
