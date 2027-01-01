import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Blocks,
  Bot,
  BrainCircuit,
  ChartNoAxesCombined,
  ChevronRight,
  CircleDollarSign,
  Database,
  FileSearch,
  FileText,
  GitBranch,
  KeyRound,
  Layers3,
  LayoutGrid,
  List,
  Network,
  Route,
  ScanLine,
  Server,
  ShieldCheck,
  Trophy,
  Webhook,
  Workflow,
  X,
} from 'lucide-react'
import { projects, type Project } from './data'

const icons = {
  revive: [Webhook, Bot, Activity, ShieldCheck, CircleDollarSign],
  onekey: [KeyRound, Server, Route, Bot, BrainCircuit],
  autolab: [Database, GitBranch, Blocks, Workflow, ChartNoAxesCombined],
  rag: [FileText, ScanLine, FileSearch, Database, Bot],
  pressure: [ScanLine, Network, Trophy, Layers3, ChartNoAxesCombined],
}

export function RoutingExample() {
  const [limited, setLimited] = useState(false)
  const stages = [
    [Server, 'Client', 'API request'],
    [Route, 'Onekey', 'Select model'],
    [BrainCircuit, 'Provider A', limited ? '429 · Rate limit' : '200 · OK'],
    ...(limited ? [[Bot, 'Provider B', '200 · OK'] as const] : []),
    [FileText, 'Client', 'Response'],
  ] as const
  return (
    <section className="block routing">
      <div className="wrap">
        <div className="section-title">
          <h2>Inside Onekey</h2>
          <button
            className="switch"
            role="switch"
            aria-checked={limited}
            onClick={() => setLimited(!limited)}
          >
            Simulate a rate limit
            <span>
              <motion.i animate={{ x: limited ? 17 : 0 }} transition={{ duration: 0.18 }} />
            </span>
          </button>
        </div>
        <p aria-live="polite">
          {limited
            ? 'Provider A returns HTTP 429. Onekey retries with Provider B, and the client receives a response using the same API key.'
            : 'In this example, Onekey chooses a model based on the requested effort level. Provider A answers on the first attempt.'}
        </p>
        <ol className="route" aria-label="Example request path">
          {stages.map(([Icon, label, result], index) => (
            <motion.li
              key={label === 'Client' ? result : label}
              layout="position"
              transition={{ duration: 0.28 }}
            >
              <motion.div
                className="node"
                key={result}
                initial={{ opacity: 0, rotateX: -55 }}
                whileInView={{ opacity: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.32, delay: index * 0.055 }}
              >
                <Icon strokeWidth={1.6} size={21} />
                <div>
                  <strong>{label}</strong>
                  <small>{result}</small>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Diagram({ project }: { project: Project }) {
  const symbols = icons[project.id as keyof typeof icons]
  const Main = symbols[2]
  return (
    <div className={'diagram ' + project.id} aria-hidden="true">
      <svg viewBox="0 0 540 200" fill="none" className="connections">
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(540 0) scale(-1 1)' : ''}>
            <g stroke="currentColor" strokeWidth=".9">
              <path d="M-50 100H185 M-50 52H93Q111 52 122 69L132 84Q143 100 160 100M-50 148H93Q111 148 122 131L132 116Q143 100 160 100" />
              <path
                opacity=".5"
                d="M-50 25H120Q133 25 142 42L153 62Q162 80 180 80H200M-50 175H120Q133 175 142 158L153 138Q162 120 180 120H200"
              />
            </g>
            {[52, 148].map((y, i) => {
              const Icon = symbols[side * 3 + i]
              return (
                <g key={y}>
                  <rect
                    x="52"
                    y={y - 18}
                    width="36"
                    height="36"
                    rx="8"
                    fill="var(--surface)"
                    stroke="currentColor"
                  />
                  <Icon x="61" y={y - 9} size="18" color="var(--muted)" strokeWidth="1.45" />
                </g>
              )
            })}
            <circle cx="129" cy="80" r="2.1" fill="var(--text)" />
            <circle cx="30" cy="148" r="2" fill="var(--muted)" />
          </g>
        ))}
      </svg>
      <div className="diagram-title">
        <Main size={32} strokeWidth={2.2} />
        {project.name}
      </div>
    </div>
  )
}

function ProjectDetail({ project, close }: { project: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      onClose={close}
      aria-labelledby="detail-name"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
    >
      <div className="inside">
        <div className="detail-top">
          <h2 id="detail-name">{project.name}</h2>
          <button className="icon" onClick={() => ref.current?.close()} aria-label="Close project">
            <X size={21} />
          </button>
        </div>
        <p>{project.summary}</p>
        <div className="tags">
          {project.stack.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        <h3>System architecture</h3>
        <ol className="pipeline">
          {project.steps.map(([title, body], i) => (
            <li key={title}>
              {i !== 0 && <ArrowDown size={16} />}
              <strong>{title}</strong>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <h3>{project.id === 'autolab' ? 'Testing drift detection' : 'Design decision'}</h3>
        <p>{project.decision}</p>
        <a className="button primary" target="_blank" rel="noreferrer" href={project.url}>
          {project.id === 'rag' ? 'View on GitHub' : 'Open project'} <ArrowUpRight size={16} />
        </a>
      </div>
    </dialog>
  )
}

export function Projects() {
  const [list, setList] = useState(false)
  const [selected, setSelected] = useState<Project | null>(null)
  const reduced = useReducedMotion()
  return (
    <section className="block projects" id="projects">
      <div className="wrap">
        <div className="section-title">
          <h2>Selected projects</h2>
          <div className="toggle" role="group" aria-label="Project layout">
            <button
              className="icon"
              aria-pressed={!list}
              aria-label="Grid view"
              onClick={() => setList(false)}
            >
              <LayoutGrid size={17} />
            </button>
            <button
              className="icon"
              aria-pressed={list}
              aria-label="List view"
              onClick={() => setList(true)}
            >
              <List size={19} />
            </button>
          </div>
        </div>
        <div className={list ? 'project-list' : 'project-grid'}>
          {projects.map((project) => (
            <motion.article
              key={project.id}
              layout="position"
              transition={{ duration: 0.28 }}
              className="project"
              whileHover={list || reduced ? undefined : { y: -3, rotateX: 1.5 }}
            >
              {!list && <Diagram project={project} />}
              <div className="description">
                <div className="project-head">
                  <h3>
                    <button
                      onClick={() => setSelected(project)}
                      aria-label={'View ' + project.name + ' architecture'}
                    >
                      {list ? project.name : project.category}
                    </button>
                  </h3>
                  <a
                    className="icon external"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={'Open ' + project.name + ' in a new tab'}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
                <p>{list ? project.category : project.summary}</p>
                <div className="tags">
                  {project.stack.slice(0, 4).map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <span className="detail-link">
                  View architecture <ChevronRight size={15} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      {selected && <ProjectDetail project={selected} close={() => setSelected(null)} />}
    </section>
  )
}
