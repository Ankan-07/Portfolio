import { useState } from 'react'
import { motion } from 'motion/react'

export function DriftDemo() {
  const [shift, setShift] = useState(6)
  const baseline = [10, 16, 10, 4]
  const observed = [10 - shift, 16 - shift, 10 + shift, 4 + shift]
  const psi = baseline.reduce(
    (sum, n, i) => sum + ((observed[i] - n) / 40) * Math.log(observed[i] / n),
    0,
  )
  const bins = ['0–6', '7–12', '13–24', '25+']
  return (
    <section className="demo">
      <h3>When does an input start to drift?</h3>
      <p>
        In this example, a churn model sees 40 customers. Move the slider to give more of them
        longer subscriptions.
      </p>
      <div className="histogram">
        {bins.map((label, i) => (
          <div key={label}>
            <div className="bars">
              <span style={{ height: baseline[i] * 6 }} />
              <motion.i animate={{ height: observed[i] * 6 }} transition={{ duration: 0.15 }} />
            </div>
            <div>{label}</div>
          </div>
        ))}
      </div>
      <div className="legend">
        Months subscribed <span>Training mix</span>
        <span>New requests</span>
      </div>
      <label>
        Customers shifted <strong>{shift * 2} / 40</strong>
        <input
          type="range"
          min="0"
          max="9"
          value={shift}
          onChange={(e) => setShift(Number(e.target.value))}
        />
      </label>
      <output aria-live="polite">
        PSI {psi.toFixed(3)} · {psi >= 0.25 ? 'Drift warning' : 'Below warning threshold'}
      </output>
      <p>
        The Population Stability Index compares the share of customers in each group. This demo
        flags a score of 0.25 or higher. An alert means the input mix changed. You’d need actual
        churn outcomes to check prediction quality.
      </p>
    </section>
  )
}

const pages = [
  {
    page: 2,
    kind: 'Table',
    question: 'Who won more duels?',
    passage: 'Duels won · Home 38 · Away 31',
    answer: 'The home side won seven more duels.',
  },
  {
    page: 4,
    kind: 'Pitch map',
    question: 'Where did the team attack?',
    passage: 'Right flank · First half 32% · Second half 54%',
    answer:
      'Play shifted to the right after half-time. The share of progressive carries on that flank rose by 22 percentage points.',
  },
  {
    page: 6,
    kind: 'Match notes',
    question: 'What changed after the substitution?',
    passage: '72nd minute · A second striker joined the press.',
    answer: 'The team switched to a two-player press up front.',
  },
]

export function RetrievalDemo() {
  const [selected, setSelected] = useState(1)
  const result = pages[selected]
  return (
    <section className="demo">
      <h3>Ask a sample match report</h3>
      <p>
        Choose a question to trace a simulated retrieval through a PDF. Each answer uses a different
        source.
      </p>
      <div className="choices">
        {pages.map(({ question }, i) => (
          <button key={question} aria-pressed={selected === i} onClick={() => setSelected(i)}>
            {question}
          </button>
        ))}
      </div>
      <motion.div
        key={selected}
        initial={{ opacity: 0.45, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        aria-live="polite"
      >
        <small>
          match-report.pdf · p. {result.page} · {result.kind}
        </small>
        <blockquote>{result.passage}</blockquote>
        <p>{result.answer}</p>
      </motion.div>
    </section>
  )
}
