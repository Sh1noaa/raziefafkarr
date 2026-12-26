import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'

// Scroll-linked editorial sheet slide-in: keeps default visibility safe while gliding each section into place
export default function SectionStage({ children, className = '', tone = 'default' }) {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 22%'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  })

  const y = useTransform(smooth, [0, 1], [44, 0])
  const scale = useTransform(smooth, [0, 1], [0.98, 1])
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.88, 0.97, 1])

  const surfaceClass =
    tone === 'warm'
      ? 'bg-[#F4F3EF] border-t border-black/[0.07]'
      : 'bg-[#F9F9F9] border-t border-black/[0.05]'

  return (
    <div ref={ref} className={`w-full max-w-full overflow-x-clip relative ${surfaceClass} ${className}`}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y, scale, opacity }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
