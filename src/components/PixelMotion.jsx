import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE_PIXEL = [0.16, 1, 0.3, 1]

export const SPRING_POP = {
  type: 'spring',
  stiffness: 320,
  damping: 22,
  mass: 0.7,
}

// Per-element directional / pop / drop scroll reveal for crisp small-element choreography
export function PixelReveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  amount = 0.15,
}) {
  const prefersReducedMotion = useReducedMotion()

  const variants = {
    up: { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 } },
    down: { initial: { opacity: 0, y: -26 }, animate: { opacity: 1, y: 0 } },
    left: { initial: { opacity: 0, x: -32 }, animate: { opacity: 1, x: 0 } },
    right: { initial: { opacity: 0, x: 32 }, animate: { opacity: 1, x: 0 } },
    pop: { initial: { opacity: 0, scale: 0.88, y: 14 }, animate: { opacity: 1, scale: 1, y: 0 } },
    tiltLeft: {
      initial: { opacity: 0, y: 24, rotate: -2.2 },
      animate: { opacity: 1, y: 0, rotate: 0 },
    },
    tiltRight: {
      initial: { opacity: 0, y: 24, rotate: 2.2 },
      animate: { opacity: 1, y: 0, rotate: 0 },
    },
  }

  const chosen = variants[variant] || variants.up
  const isSpring = variant === 'pop' || variant === 'down'

  return (
    <motion.div
      initial={prefersReducedMotion ? false : chosen.initial}
      whileInView={chosen.animate}
      viewport={{ once: true, amount }}
      transition={
        prefersReducedMotion
          ? { duration: 0.01 }
          : isSpring
            ? { ...SPRING_POP, delay }
            : { duration: 0.52, delay, ease: EASE_PIXEL }
      }
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Stagger container & child item for rhythmic per-element cascades (chips, stats, slots, cartridges)
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.075,
  delayChildren = 0.05,
  amount = 0.14,
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : stagger,
            delayChildren: prefersReducedMotion ? 0 : delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', variant = 'pop' }) {
  const prefersReducedMotion = useReducedMotion()

  const map = {
    pop: {
      hidden: { opacity: 0, y: 18, scale: 0.9 },
      visible: { opacity: 1, y: 0, scale: 1, transition: SPRING_POP },
    },
    drop: {
      hidden: { opacity: 0, y: -24, scale: 0.94 },
      visible: { opacity: 1, y: 0, scale: 1, transition: SPRING_POP },
    },
    left: {
      hidden: { opacity: 0, x: -24 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.44, ease: EASE_PIXEL } },
    },
    right: {
      hidden: { opacity: 0, x: 24 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.44, ease: EASE_PIXEL } },
    },
    up: {
      hidden: { opacity: 0, y: 24 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.46, ease: EASE_PIXEL } },
    },
  }

  return (
    <motion.div
      variants={prefersReducedMotion ? undefined : map[variant] || map.pop}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Authentic 8-Bit Ordered Pixel-Dither Seamless Band Transition (Zero hard cut lines!)
// Renders progressive pixel checkerboard density bands from `from` color -> `to` color (or multi-stop sky).
export function PixelBlend({ stops, heightClass = 'h-16 sm:h-20' }) {
  // Build deterministic 64-col pixel dither SVG across each consecutive stop pair
  const cols = 64
  const rowsPerPair = 6
  const pairCount = Math.max(1, stops.length - 1)
  const totalRows = pairCount * rowsPerPair

  const rects = []
  for (let p = 0; p < pairCount; p++) {
    const topCol = stops[p]
    const botCol = stops[p + 1]
    const yBase = p * rowsPerPair

    // Background band fill for this transition slice
    rects.push(
      <rect
        key={`bg-${p}`}
        x="0"
        y={yBase}
        width={cols}
        height={rowsPerPair}
        fill={topCol}
      />
    )

    // Progressive ordered Bayer-style pixel rows blending topCol -> botCol
    for (let r = 0; r < rowsPerPair; r++) {
      const y = yBase + r
      for (let x = 0; x < cols; x++) {
        let paintBottom = false
        if (r === 0) paintBottom = x % 4 === 0
        else if (r === 1) paintBottom = (x + 2) % 4 === 0 || x % 8 === 1
        else if (r === 2) paintBottom = (x + r) % 2 === 0
        else if (r === 3) paintBottom = (x + r) % 2 === 0 || x % 4 === 1
        else if (r === 4) paintBottom = x % 4 !== 2
        else paintBottom = true

        if (paintBottom) {
          rects.push(<rect key={`d-${p}-${r}-${x}`} x={x} y={y} width="1" height="1" fill={botCol} />)
        }
      }
    }
  }

  return (
    <div className={`w-full overflow-hidden leading-none select-none pointer-events-none ${heightClass}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${cols} ${totalRows}`}
        preserveAspectRatio="none"
        className="w-full h-full block pixelated"
      >
        {rects}
      </svg>
    </div>
  )
}
