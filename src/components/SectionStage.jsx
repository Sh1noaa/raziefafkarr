import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'

// Smooth scroll-linked section entrance choreography across every pixel world
export default function SectionStage({ children, className = '' }) {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 26%'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.45,
  })

  const y = useTransform(smooth, [0, 1], [46, 0])
  const scale = useTransform(smooth, [0, 1], [0.985, 1])
  const opacity = useTransform(smooth, [0, 0.4, 1], [0.88, 0.97, 1])

  return (
    <div ref={ref} className={`w-full max-w-full overflow-x-clip relative ${className}`}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y, scale, opacity }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
