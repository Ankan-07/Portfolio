import { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import type { Project } from './data'

type Shot = [file: string, title: string]
const captures: Record<string, Shot[]> = {
  onekey: [
    ['onekey.png', 'Gateway usage and provider health'],
    ['providers.jpg', 'Provider connections · Local preview'],
    ['preferences.jpg', 'Routing preferences · Local preview'],
    ['playground.jpg', 'Request playground · Local preview'],
  ],
  revive: [['revive.jpg', 'Recovery dashboard · Simulation Lab with sample cases']],
  autolab: [
    ['results.jpg', 'Training results · Sample churn data'],
    ['auto.jpg', 'Model dashboard · Sample data'],
    ['upload.jpg', 'Dataset upload'],
  ],
  pressure: [['pressure.jpg', 'Local leaderboard · Exported tournament ratings']],
  rag: [['rag.jpg', 'Streamlit chat · Sample match report and answer']],
}

export function Gallery({ project }: { project: Project }) {
  const shots = captures[project.id]
  const [index, setIndex] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const [file, caption] = shots[index]
  function advance(by: number) {
    setIndex((i) => (i + by + shots.length) % shots.length)
  }
  function controls() {
    return (
      <div className="gallery-tools">
        <span aria-live="polite">{caption}</span>
        {shots.length > 1 && (
          <div>
            <button className="icon" aria-label="Previous screenshot" onClick={() => advance(-1)}>
              <ChevronLeft size={18} />
            </button>
            <span>
              {index + 1} / {shots.length}
            </span>
            <button className="icon" aria-label="Next screenshot" onClick={() => advance(1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    )
  }
  const src = '/shots/' + file
  return (
    <div
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') advance(-1)
        if (e.key === 'ArrowRight') advance(1)
      }}
    >
      <button
        className="screen"
        aria-label={'Enlarge ' + project.name + ' screenshot'}
        onClick={() => viewer.current?.showModal()}
      >
        <img src={src} alt={project.name + ' · ' + caption} loading="lazy" />
        <span>
          <Expand size={17} />
        </span>
      </button>
      {controls()}
      <dialog
        ref={viewer}
        className="viewer"
        aria-label={project.name + ' screenshots'}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current?.close()
        }}
      >
        <div>
          <div className="section-title">
            <strong>{project.name}</strong>
            <button
              className="icon"
              aria-label="Close screenshot"
              onClick={() => viewer.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="full-shot">
            <img src={src} alt={caption} loading="lazy" />
          </div>
          {controls()}
        </div>
      </dialog>
    </div>
  )
}
