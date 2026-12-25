import { useEffect, useRef } from 'react'
import { animate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const COUNT = 26
const COLORS = ['#d4be93', '#8f7653', '#bdb2a0', '#6b5a42']
const REST = 0.62

// One thread: tangled before the "order" point, straight after it.
function threadPath(i: number, w: number, h: number, order: number) {
  const phase = i * 2.399
  const reach = 0.55 + 0.45 * Math.sin(i * 5.1)
  const end = h * (0.2 + (0.6 * i) / (COUNT - 1))
  let d = ''
  for (let k = 0; k <= 150; k++) {
    const t = k / 150
    const u = Math.min(1, Math.max(0, (t - order + 0.5) / 0.5))
    const s = u * u * (3 - 2 * u)
    const c = 1 - s
    const x = t * w * 1.04 - w * 0.02 + c * w * 0.075 * reach * Math.sin(t * 25 + phase)
    const y = s * end + c * (h * 0.5 + h * 0.27 * Math.sin(t * 13 * reach + phase) + h * 0.17 * Math.cos(t * 29 + phase * 1.7))
    d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return d
}

// The threads untangle when the page opens, then follow the pointer slowly.
export default function Threads() {
  const svg = useRef<SVGSVGElement>(null)
  const still = useReducedMotion()
  const target = useMotionValue(still ? REST : 1.5)
  const order = useSpring(target, { stiffness: 38, damping: 18 })

  useEffect(() => {
    const el = svg.current!
    const paths = [...el.querySelectorAll('path')]
    const draw = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (w) paths.forEach((p, i) => p.setAttribute('d', threadPath(i, w, h, order.get())))
    }
    draw()
    const stop = order.on('change', draw)
    const resize = new ResizeObserver(draw)
    resize.observe(el)
    const intro = still ? null : animate(target, REST, { duration: 1.8, ease: 'easeInOut' })
    return () => {
      stop()
      resize.disconnect()
      intro?.stop()
    }
  }, [order, still, target])

  const follow = (e: React.PointerEvent) => {
    if (still || e.pointerType !== 'mouse') return
    target.set(0.4 + 0.55 * (e.clientX / window.innerWidth))
  }

  return (
    <svg ref={svg} className="threads" role="img" aria-label="Tangled threads on the left becoming straight, ordered lines on the right" onPointerMove={follow} onPointerLeave={() => target.set(REST)}>
      {Array.from({ length: COUNT }, (_, i) => (
        <path key={i} stroke={COLORS[i % 4]} strokeOpacity={i % 4 ? 0.75 : 1} />
      ))}
    </svg>
  )
}
