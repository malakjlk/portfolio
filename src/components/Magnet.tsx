import type { ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const spring = { stiffness: 260, damping: 16 }

// Pulls its child slightly toward the pointer.
export default function Magnet({ children }: { children: ReactNode }) {
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)
  return (
    <motion.span
      className="magnet"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const b = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - b.x - b.width / 2) * 0.28)
        y.set((e.clientY - b.y - b.height / 2) * 0.4)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.span>
  )
}
