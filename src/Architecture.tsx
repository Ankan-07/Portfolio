import { useId, useState } from 'react'
import { motion } from 'motion/react'
import {
  Activity,
  Bot,
  BrainCircuit,
  ChartColumn,
  Clock,
  Database,
  FileText,
  Globe,
  KeyRound,
  Layers,
  ListFilter,
  Network,
  Scan,
  Server,
  ShieldCheck,
  Table,
  Webhook,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { Project } from './data'

type Node = [column: number, row: number, label: string, icon: LucideIcon, step: number]
type Graph = { nodes: Node[]; links: [number, number][] }

const graphs: Record<string, Graph> = {
  revive: {
    nodes: [
      [0, 0, 'Webhook', Webhook, 0],
      [1, 0, 'FastAPI', Server, 0],
      [2, 0, 'Hourly scan', Clock, 1],
      [1, 1, 'Redis / ARQ', Layers, 1],
      [1, 2, 'LangGraph', Workflow, 2],
      [0, 2, 'LLM proposal', Bot, 2],
      [1, 3, 'Policy gate', ShieldCheck, 3],
      [2, 3, 'PostgreSQL', Database, 3],
      [2, 2, 'LangSmith', Activity, 3],
    ],
    links: [
      [0, 1],
      [1, 3],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [4, 6],
      [6, 7],
      [4, 8],
    ],
  },
  onekey: {
    nodes: [
      [0, 0, 'OpenAI API', Globe, 0],
      [2, 0, 'Anthropic API', Globe, 0],
      [1, 1, 'FastAPI', Server, 0],
      [0, 1, 'Key store', KeyRound, 0],
      [1, 2, 'Effort router', ListFilter, 1],
      [2, 2, 'Usage logs', Database, 3],
      [0, 3, 'Provider A', BrainCircuit, 2],
      [2, 3, 'Provider B', BrainCircuit, 2],
    ],
    links: [
      [0, 2],
      [1, 2],
      [3, 2],
      [2, 4],
      [4, 5],
      [4, 6],
      [4, 7],
      [6, 7],
    ],
  },
  autolab: {
    nodes: [
      [0, 0, 'CSV upload', Table, 0],
      [1, 0, 'LangGraph', Workflow, 0],
      [2, 0, 'Features', ListFilter, 0],
      [2, 1, 'Model search', BrainCircuit, 1],
      [1, 1, 'Validation', ShieldCheck, 1],
      [0, 1, 'S3 artifacts', Database, 2],
      [0, 2, 'FastAPI', Server, 2],
      [1, 2, 'Predictions', ChartColumn, 2],
      [2, 2, 'PSI check', Activity, 3],
      [2, 3, 'Celery Beat', Clock, 3],
      [1, 3, 'Drift alert', Activity, 3],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [9, 8],
      [8, 10],
    ],
  },
  rag: {
    nodes: [
      [1, 0, 'PDF parser', FileText, 0],
      [0, 1, 'Text', FileText, 0],
      [1, 1, 'Tables', Table, 0],
      [2, 1, 'Images', Scan, 0],
      [1, 2, 'Gemma 3', BrainCircuit, 1],
      [0, 2, 'Embeddings', Network, 1],
      [0, 3, 'ChromaDB', Database, 2],
      [1, 3, 'Top K', ListFilter, 2],
      [2, 3, 'Answer', Bot, 3],
      [2, 2, 'Originals', Layers, 3],
    ],
    links: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [2, 4],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [3, 9],
      [9, 8],
    ],
  },
  pressure: {
    nodes: [
      [0, 0, 'StatsBomb', Scan, 0],
      [1, 0, '15 features', Layers, 0],
      [2, 0, '3 time steps', Clock, 1],
      [2, 1, 'Transformer', BrainCircuit, 1],
      [1, 1, 'Platt scaling', ListFilter, 2],
      [0, 1, 'Expected', ChartColumn, 2],
      [0, 2, 'Actual', Activity, 2],
      [1, 2, 'PAP score', ChartColumn, 2],
      [2, 2, 'Rankings', Table, 3],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 7],
      [6, 7],
      [7, 8],
    ],
  },
}

export function Architecture({ project }: { project: Project }) {
  const [step, select] = useState(0)
  const { nodes, links } = graphs[project.id]
  const id = useId()
  const height = 110 * Math.max(...nodes.map((n) => n[1])) + 92
  const related = (index: number) => nodes[index][4] === step
  return (
    <div className="architecture">
      <svg
        viewBox={'0 0 506 ' + height}
        aria-label={project.name + ' architecture. Select a component to explore its role.'}
        role="group"
      >
        <defs>
          <marker
            id={id}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0 L8 4 L0 8 Z" fill="context-stroke" />
          </marker>
        </defs>
        {links.map(([from, to]) => {
          const [x, y] = nodes[from],
            [u, v] = nodes[to]
          const dx = Math.sign(u - x),
            dy = Math.sign(v - y)
          const start = x * 174 + 79,
            end = u * 174 + 79,
            top = y * 110 + 46,
            bottom = v * 110 + 46
          const path =
            dy === 0
              ? 'M' + (start + dx * 69) + ' ' + top + ' H' + (end - dx * 72)
              : 'M' +
                start +
                ' ' +
                (top + dy * 32) +
                ' V' +
                (top + dy * 55) +
                ' H' +
                end +
                ' V' +
                (bottom - dy * 35)
          return (
            <path
              key={from + '-' + to}
              d={path}
              stroke={related(to) ? 'var(--accent)' : 'var(--muted)'}
              strokeWidth="2"
              fill="none"
              markerEnd={'url(#' + id + ')'}
            />
          )
        })}
        {nodes.map(([x, y, title, Icon, index], i) => (
          <g
            key={title}
            role="button"
            aria-label={title}
            aria-pressed={related(i)}
            tabIndex={0}
            transform={'translate(' + (x * 174 + 79) + ' ' + (y * 110 + 46) + ')'}
            onClick={() => select(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                select(index)
              }
            }}
          >
            <rect x="-69" y="-32" width="138" height="64" rx="10" />
            <Icon x="-11" y="-23" size="22" strokeWidth="1.7" />
            <text textAnchor="middle" y="20" fill="currentColor" fontWeight="500" fontSize="16">
              {title}
            </text>
          </g>
        ))}
      </svg>
      <ol>
        {project.steps.map(([title, body], i) => (
          <li key={title}>
            <button onClick={() => select(i)} aria-expanded={i === step}>
              {title}
            </button>
            {i === step && (
              <motion.p initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}>
                {body}
              </motion.p>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
