import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'

// Scroll-linked sheet glide-in: keeps default visibility safe while sliding each pixel world cleanly into view
export default function SectionStage({ children, className = '' }) {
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

  const y = useTransform(smooth, [0, 1], [36, 0])
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.9, 0.98, 1])

  return (
    <div ref={ref} className={`w-full max-w-full overflow-x-clip relative ${className}`}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y, opacity }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
