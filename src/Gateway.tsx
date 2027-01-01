import { useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'
import { useInView, useReducedMotion, motion } from 'motion/react'
import { KeyRound, Pause, Play, Terminal, Cpu, Waypoints } from 'lucide-react'

const incoming = 'M84 181 H216'
const primary = 'M344 168 H367 C421 168 376 80 436 80 H473'
const alternate = 'M344 194 H367 C421 194 376 282 436 282 H473'

export function Gateway() {
  const [limited, setLimited] = useState(false)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(!!reduce)
  const graphic = useRef<SVGSVGElement>(null)
  const visible = useInView(graphic)
  useEffect(() => {
    if (reduce) setPaused(true)
  }, [reduce])
  useEffect(() => {
    const paths = graphic.current!.querySelectorAll('.packet')
    if (paused || !visible) return
    const wave = animate(paths, {
      strokeDashoffset: [1, -0.16],
      duration: 1450,
      delay: (_: unknown, i = 0) => i * 1060,
      loop: true,
      loopDelay: 650,
      ease: 'inOutSine',
    })
    return () => {
      wave.revert()
    }
  }, [limited, paused, visible])
  return (
    <div className="gateway">
      <svg
        ref={graphic}
        viewBox="0 0 560 364"
        role="img"
        aria-label={
          limited
            ? 'Onekey switches from a rate-limited NVIDIA NIM endpoint to OpenRouter'
            : 'Onekey routes an application request to NVIDIA NIM. OpenRouter is on standby.'
        }
      >
        <defs>
          <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".95" fill="var(--muted)" opacity=".35" />
          </pattern>
          <radialGradient id="fade">
            <stop offset="40%" stopColor="white" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="veil">
            <rect width="560" height="364" fill="url(#fade)" />
          </mask>
          <linearGradient id="rim" x2=".65" y2="1">
            {['#f5f5f5', '#525252', '#ccc', '#2a2a2a', '#999'].map((c, i) => (
              <stop key={i} offset={i / 4} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id="die" x2=".4" y2="1">
            <stop stopColor="#343434" />
            <stop offset="1" stopColor="#0a0a0a" />
          </linearGradient>
        </defs>
        <g mask="url(#veil)">
          <rect width="560" height="364" fill="url(#dots)" />
          {Array.from({ length: 4 }, (_, i) => (
            <g
              key={i}
              transform={'rotate(' + i * 90 + ' 280 181)'}
              stroke="var(--muted)"
              opacity=".37"
              fill="none"
            >
              {[-1, 1].map((dir) => (
                <g key={dir} transform={'translate(280 181) scale(' + dir + ' 1)'}>
                  {[0, 1, 2, 3, 4].map((n) => (
                    <g key={n}>
                      <path
                        d={
                          'M' +
                          (18 + n * 9) +
                          ' -74 v-' +
                          (47 - n * 6) +
                          ' l' +
                          (25 + n * 3) +
                          ' -' +
                          (25 + n * 3) +
                          ' v-42'
                        }
                      />
                      <circle cx={18 + n * 9} cy={-121 + n * 6} r="2.2" fill="var(--bg)" />
                    </g>
                  ))}
                </g>
              ))}
            </g>
          ))}
        </g>
        {[incoming, primary, alternate].map((d, i) => {
          const active = i !== 2 || limited
          return (
            <g key={d} fill="none" strokeLinecap="round">
              <path d={d} stroke="var(--bg)" strokeWidth="8" />
              <path
                d={d}
                stroke={
                  !active ? 'var(--muted)' : i === 1 && limited ? 'var(--error)' : 'var(--accent)'
                }
                strokeDasharray={active ? 'none' : '3 6'}
                opacity={active ? 0.65 : 0.45}
                strokeWidth="1.7"
              />
              {active && (
                <path
                  className="packet"
                  d={d}
                  pathLength="1"
                  strokeDasharray=".15 1.1"
                  strokeDashoffset="1"
                  stroke="var(--text)"
                  strokeWidth="3"
                />
              )}
            </g>
          )
        })}
        <g transform="translate(280 181)">
          {Array.from({ length: 4 }, (_, side) => (
            <g key={side} transform={'rotate(' + side * 90 + ')'}>
              {Array.from({ length: 13 }, (_, i) => (
                <rect
                  key={i}
                  x={i * 9 - 56}
                  y="-76"
                  width="4"
                  height="17"
                  rx="1"
                  fill="url(#rim)"
                />
              ))}
            </g>
          ))}
          <rect
            x="-65"
            y="-65"
            width="130"
            height="130"
            rx="17"
            fill="#080808"
            stroke="url(#rim)"
            strokeWidth="2"
          />
          <rect
            x="-58"
            y="-58"
            width="116"
            height="116"
            rx="13"
            fill="url(#die)"
            stroke="url(#rim)"
          />
          <circle cx="-47" cy="-47" r="2.4" fill="#777" />
          <KeyRound x="-21" y="-34" size={42} strokeWidth={1.65} color="white" />
          <text y="36" fontSize="19" fontWeight="550" fill="white" textAnchor="middle">
            Onekey
          </text>
        </g>
        {(
          [
            [54, 181, Terminal, 'Client', 'Request'],
            [485, 80, Cpu, 'NVIDIA NIM', limited ? '429 · Limit' : '200 · OK'],
            [485, 282, Waypoints, 'OpenRouter', limited ? '200 · OK' : 'Standby'],
          ] as const
        ).map(([x, y, Icon, name, status]) => (
          <g key={name} transform={'translate(' + x + ' ' + y + ')'}>
            <rect
              x="-30"
              y="-30"
              width="60"
              height="60"
              rx="14"
              fill="var(--surface)"
              stroke="var(--muted)"
              strokeOpacity=".65"
            />
            <Icon x="-14" y="-14" size="28" color="var(--text)" strokeWidth="1.6" />
            <text
              textAnchor="middle"
              y={y === 282 ? -60 : 56}
              fill="var(--text)"
              fontSize="17"
              fontWeight="520"
            >
              {name}
            </text>
            <text
              textAnchor="middle"
              y={y === 282 ? -40 : 77}
              fill={
                status.includes('429')
                  ? 'var(--error)'
                  : status.includes('200')
                    ? 'var(--accent)'
                    : 'var(--muted)'
              }
              fontSize="15"
            >
              {status}
            </text>
          </g>
        ))}
      </svg>
      <div className="gateway-tools">
        <button
          className="switch"
          role="switch"
          aria-checked={limited}
          onClick={() => setLimited(!limited)}
        >
          <span>
            <motion.i animate={{ x: limited ? 17 : 0 }} transition={{ duration: 0.16 }} />
          </span>
          Simulate a rate limit
        </button>
        <button
          className="icon"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
      <div className="trace" aria-live="polite">
        {limited
          ? 'NIM returns 429. Onekey retries through OpenRouter.'
          : 'Onekey routes the request to NVIDIA NIM.'}
      </div>
    </div>
  )
}
