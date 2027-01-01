import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronRight, LayoutGrid, List, X } from 'lucide-react'
import { projects, type Project } from './data'
import { Architecture } from './Architecture'
import { Gallery } from './Gallery'
import { DriftDemo, RetrievalDemo } from './Simulations'

function ProjectDetail({
  project,
  close,
  demo,
}: {
  project: Project
  close: () => void
  demo: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [simulate, setSimulate] = useState(demo)
  const hasDemo = project.id === 'autolab' || project.id === 'rag'
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      className="details"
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
        {hasDemo ? (
          <div className="choices" role="group" aria-label="Explore project">
            <button aria-pressed={!simulate} onClick={() => setSimulate(false)}>
              Architecture
            </button>
            <button aria-pressed={simulate} onClick={() => setSimulate(true)}>
              Simulation
            </button>
          </div>
        ) : (
          <h3>System architecture</h3>
        )}
        {!simulate ? (
          <Architecture project={project} />
        ) : project.id === 'autolab' ? (
          <DriftDemo />
        ) : (
          <RetrievalDemo />
        )}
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
  const [selected, setSelected] = useState<{ project: Project; demo: boolean } | null>(null)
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
              whileHover={list || reduced ? undefined : { y: -4 }}
            >
              {!list && <Gallery project={project} />}
              <div className="description">
                <div className="project-head">
                  <h3>
                    <button
                      onClick={() => setSelected({ project, demo: false })}
                      aria-label={'View ' + project.name + ' architecture'}
                    >
                      {project.name}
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
                  {!list && ['autolab', 'rag'].includes(project.id) && (
                    <button
                      className="simulate-link"
                      onClick={() => setSelected({ project, demo: true })}
                    >
                      {project.id === 'rag' ? 'Try retrieval' : 'Simulate drift'}{' '}
                      <ChevronRight size={15} />
                    </button>
                  )}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      {selected && <ProjectDetail {...selected} close={() => setSelected(null)} />}
    </section>
  )
}
