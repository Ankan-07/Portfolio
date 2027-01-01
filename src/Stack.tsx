import { useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'
import { useReducedMotion, useSpring } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { createScene } from './scene'

export function Stack({ light }: { light: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(!!reduced)
  const [visible, setVisible] = useState(true)
  const rotation = useSpring(0, { stiffness: 90, damping: 18 })
  const elevation = useSpring(0.49, { stiffness: 90, damping: 18 })
  const clock = useRef({ time: 0 })
  const draw = useRef<ReturnType<typeof createScene> | null>(null)

  useEffect(() => {
    if (reduced) setPaused(true)
  }, [reduced])

  useEffect(() => {
    const surface = canvas.current!
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(surface)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const surface = canvas.current!
    draw.current = createScene(surface, light)
    let frame = 0
    function render() {
      frame = 0
      draw.current?.(clock.current.time, rotation.get(), elevation.get())
    }
    function requestRender() {
      if (!frame) frame = requestAnimationFrame(render)
    }
    const resize = new ResizeObserver(() => {
      const w = Math.round(surface.clientWidth * 2)
      surface.width = w
      surface.height = Math.round((w * 7) / 8)
      render()
    })
    resize.observe(surface)
    const offX = rotation.on('change', requestRender)
    const offY = elevation.on('change', requestRender)
    render()
    return () => {
      resize.disconnect()
      offX()
      offY()
      cancelAnimationFrame(frame)
    }
  }, [light, rotation, elevation])

  useEffect(() => {
    if (paused || !visible) return
    const current = clock.current
    const elapsed = current.time * 8200
    const animation = animate(current, {
      time: [0, 1],
      duration: 8200,
      loop: true,
      ease: 'linear',
      frameRate: 40,
      onUpdate: () => draw.current?.(current.time, rotation.get(), elevation.get()),
      autoplay: false,
    })
    animation.seek(elapsed)
    animation.play()
    return () => {
      animation.cancel()
    }
  }, [paused, visible, rotation, elevation])

  return (
    <div className="stack">
      <canvas
        ref={canvas}
        width="640"
        height="560"
        role="img"
        aria-label="Three floating server layers with a processor and flowing data paths"
        onPointerMove={(event) => {
          if (reduced || event.pointerType === 'touch') return
          const rect = event.currentTarget.getBoundingClientRect()
          rotation.set(((event.clientX - rect.left) / rect.width - 0.5) * 0.7)
          elevation.set(0.49 + ((event.clientY - rect.top) / rect.height - 0.5) * 0.23)
        }}
        onPointerLeave={() => {
          rotation.set(0)
          elevation.set(0.49)
        }}
      />
      <button
        type="button"
        className="pause icon"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play animation' : 'Pause animation'}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  )
}
