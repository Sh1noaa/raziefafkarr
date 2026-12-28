import React, { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion'

// 16-bit Pixel Mini Razief Riding a Winged Pixel Sky-Dragon/Bird (Inspired by Vanshika MP4)
function PixelSkyRider({ wingUp, isClimbing }) {
  return (
    <svg
      width="74"
      height="60"
      viewBox="0 0 36 29"
      className="pixelated drop-shadow-[2px_3px_0px_rgba(15,23,42,0.38)] select-none"
      aria-hidden="true"
    >
      {/* Back Wing (flaps between frames) */}
      {wingUp ? (
        <g>
          <rect x="11" y="2" width="6" height="4" fill="#0F172A" />
          <rect x="12" y="3" width="4" height="3" fill="#38BDF8" />
          <rect x="13" y="4" width="3" height="2" fill="#BAE6FD" />
        </g>
      ) : (
        <g>
          <rect x="10" y="10" width="5" height="4" fill="#0F172A" />
          <rect x="11" y="11" width="3" height="2" fill="#0284C7" />
        </g>
      )}

      {/* Fluttering Red Pixel Scarf Behind Rider */}
      <rect x="8" y="10" width="5" height="2" fill="#E0532C" />
      <rect x="5" y={wingUp ? '9' : '11'} width="4" height="2" fill="#F97316" />

      {/* Mini Razief Rider Sitting on Saddle */}
      {/* Hair */}
      <rect x="14" y="3" width="6" height="2" fill="#111827" />
      <rect x="13" y="4" width="7" height="2" fill="#1E293B" />
      {/* Face */}
      <rect x="14" y="6" width="6" height="4" fill="#FDE4C8" />
      <rect x="18" y="7" width="1" height="1" fill="#111827" />
      {/* Cobalt Hoodie & Seat */}
      <rect x="13" y="10" width="7" height="5" fill="#1D4ED8" />
      <rect x="15" y="11" width="3" height="2" fill="#FEF08A" />
      {/* Red Saddle Cushion */}
      <rect x="12" y="14" width="9" height="3" fill="#E0532C" />

      {/* Winged Emerald-Sky Pixel Bird/Dragon Mount */}
      {/* Tail feathers */}
      <rect x="2" y="16" width="6" height="3" fill="#15803D" />
      <rect x="1" y="15" width="3" height="2" fill="#4ADE80" />
      <rect x="0" y={wingUp ? '14' : '17'} width="3" height="2" fill="#FDE047" />

      {/* Body */}
      <rect x="7" y="15" width="16" height="7" fill="#0F172A" />
      <rect x="8" y="16" width="14" height="5" fill="#22C55E" />
      <rect x="9" y="19" width="12" height="2" fill="#FEF08A" />

      {/* Neck & Friendly Head (Facing Right) */}
      <rect x="22" y="12" width="7" height="7" fill="#0F172A" />
      <rect x="23" y="13" width="5" height="5" fill="#22C55E" />
      <rect x="26" y="14" width="1" height="1" fill="#0F172A" />
      <rect x="25" y="14" width="1" height="1" fill="#FFFFFF" />
      {/* Little crest */}
      <rect x="23" y="11" width="3" height="2" fill="#FDE047" />
      {/* Beak / Snout */}
      <rect x="28" y="15" width="4" height="3" fill="#F59E0B" />
      <rect x="31" y="16" width="2" height="1" fill="#D97706" />

      {/* Front Animated Wing */}
      {wingUp ? (
        <g>
          <rect x="10" y="9" width="8" height="7" fill="#0F172A" />
          <rect x="11" y="10" width="6" height="5" fill="#38BDF8" />
          <rect x="12" y="10" width="4" height="2" fill="#E0F2FE" />
        </g>
      ) : (
        <g>
          <rect x="10" y="18" width="9" height="7" fill="#0F172A" />
          <rect x="11" y="19" width="7" height="5" fill="#0284C7" />
          <rect x="12" y="21" width="5" height="2" fill="#7DD3FC" />
        </g>
      )}

      {/* Tiny tucked feet */}
      <rect x="13" y="22" width="2" height="2" fill="#F59E0B" />
      <rect x="18" y="22" width="2" height="2" fill="#F59E0B" />

      {/* Tiny sparkle burst when climbing upward */}
      {isClimbing && (
        <g>
          <rect x="33" y="8" width="2" height="2" fill="#FDE047" />
          <rect x="4" y="22" width="2" height="2" fill="#7DD3FC" />
        </g>
      )}
    </svg>
  )
}

// Cute Companion Pixel Sky Bird (Flies in trailing formation with Rider!)
function PixelCompanionBird({ wingUp, bodyColor = '#38BDF8', wingColor = '#0284C7', bellyColor = '#FEF08A' }) {
  return (
    <svg
      width="32"
      height="24"
      viewBox="0 0 16 12"
      className="pixelated drop-shadow-[1px_2px_0px_rgba(15,23,42,0.3)] select-none"
      aria-hidden="true"
    >
      {/* Tail */}
      <rect x="1" y="5" width="3" height="2" fill={wingColor} />
      {/* Body */}
      <rect x="4" y="4" width="8" height="5" fill="#0F172A" />
      <rect x="5" y="5" width="6" height="3" fill={bodyColor} />
      <rect x="6" y="7" width="4" height="1" fill={bellyColor} />
      {/* Eye & Beak */}
      <rect x="10" y="5" width="1" height="1" fill="#0F172A" />
      <rect x="12" y="6" width="3" height="2" fill="#F59E0B" />
      {/* Flapping Wing */}
      {wingUp ? (
        <>
          <rect x="6" y="1" width="4" height="4" fill="#0F172A" />
          <rect x="7" y="2" width="2" height="3" fill={wingColor} />
        </>
      ) : (
        <>
          <rect x="6" y="8" width="4" height="3" fill="#0F172A" />
          <rect x="7" y="8" width="2" height="2" fill={wingColor} />
        </>
      )}
    </svg>
  )
}

export default function ScrollCompanion() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress, scrollY } = useScroll()

  const [wingFrame, setWingFrame] = useState(0)
  const [scrollDir, setScrollDir] = useState('down')
  const [facingRight, setFacingRight] = useState(true)
  const [isScrolling, setIsScrolling] = useState(false)

  const lastScrollYRef = useRef(0)
  const lastXPercentRef = useRef(82)
  const stopTimerRef = useRef(null)

  // Smooth spring-tracked progress for graceful gliding (main rider + staggered trailing birds!)
  const riderProgress = useSpring(scrollYProgress, { stiffness: 75, damping: 18, mass: 0.65 })
  const bird1Progress = useSpring(scrollYProgress, { stiffness: 56, damping: 16, mass: 0.85 })
  const bird2Progress = useSpring(scrollYProgress, { stiffness: 44, damping: 15, mass: 1.05 })

  // Graceful S-curve across viewport edges (never lingers dead-center over reading copy!)
  const riderX = useTransform(
    riderProgress,
    [0, 0.14, 0.3, 0.52, 0.72, 0.88, 1],
    ['80vw', '10vw', '4vw', '84vw', '6vw', '82vw', '78vw']
  )
  const riderY = useTransform(
    riderProgress,
    [0, 0.18, 0.38, 0.58, 0.78, 1],
    ['18vh', '28vh', '46vh', '32vh', '54vh', '68vh']
  )

  const bird1X = useTransform(
    bird1Progress,
    [0, 0.14, 0.3, 0.52, 0.72, 0.88, 1],
    ['88vw', '18vw', '10vw', '90vw', '13vw', '89vw', '85vw']
  )
  const bird1Y = useTransform(
    bird1Progress,
    [0, 0.18, 0.38, 0.58, 0.78, 1],
    ['13vh', '22vh', '40vh', '25vh', '48vh', '62vh']
  )

  const bird2X = useTransform(
    bird2Progress,
    [0, 0.14, 0.3, 0.52, 0.72, 0.88, 1],
    ['74vw', '4vw', '13vw', '78vw', '2vw', '75vw', '71vw']
  )
  const bird2Y = useTransform(
    bird2Progress,
    [0, 0.18, 0.38, 0.58, 0.78, 1],
    ['24vh', '35vh', '53vh', '39vh', '61vh', '73vh']
  )

  // Detect bi-directional scroll (down vs up) & horizontal flight heading!
  useEffect(() => {
    if (prefersReducedMotion) return undefined

    const unsubY = scrollY.on('change', (curr) => {
      const prev = lastScrollYRef.current
      const delta = curr - prev
      lastScrollYRef.current = curr
      if (Math.abs(delta) > 1.5) {
        setScrollDir(delta > 0 ? 'down' : 'up')
        setIsScrolling(true)
        if (stopTimerRef.current) clearTimeout(stopTimerRef.current)
        stopTimerRef.current = setTimeout(() => setIsScrolling(false), 260)
      }
    })

    const unsubX = riderX.on('change', (val) => {
      const num = parseFloat(val)
      if (!Number.isNaN(num)) {
        const dx = num - lastXPercentRef.current
        if (Math.abs(dx) > 0.18) {
          setFacingRight(dx >= 0)
          lastXPercentRef.current = num
        }
      }
    })

    return () => {
      unsubY()
      unsubX()
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current)
    }
  }, [prefersReducedMotion, scrollY, riderX])

  // Flapping pixel wings: brisk while scrolling up/down, gentle glide at rest
  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const intervalMs = isScrolling ? 130 : 340
    const id = setInterval(() => {
      setWingFrame((prev) => (prev === 0 ? 1 : 0))
    }, intervalMs)
    return () => clearInterval(id)
  }, [prefersReducedMotion, isScrolling])

  if (prefersReducedMotion) return null

  const isClimbing = isScrolling && scrollDir === 'up'
  const tiltDeg = isScrolling ? (scrollDir === 'up' ? -13 : 9) : 0

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden select-none print:hidden"
    >
      {/* Companion Bird 1 (Sunny Gold Skybird) */}
      <motion.div
        style={{ x: bird1X, y: bird1Y }}
        className="fixed top-0 left-0 will-change-transform hidden sm:block"
      >
        <div
          style={{
            transform: `scaleX(${facingRight ? 1 : -1}) rotate(${tiltDeg * 0.85}deg)`,
            transition: 'transform 0.22s ease-out',
          }}
          className="animate-pixel-bob"
        >
          <PixelCompanionBird
            wingUp={wingFrame === 1}
            bodyColor="#FDE047"
            wingColor="#F59E0B"
            bellyColor="#FFFBEB"
          />
        </div>
      </motion.div>

      {/* Main Character: Pixel Mini Razief Riding Winged Sky-Dragon/Bird */}
      <motion.div
        style={{ x: riderX, y: riderY }}
        className="fixed top-0 left-0 will-change-transform scale-75 sm:scale-95 lg:scale-100 origin-top-left"
      >
        <div
          style={{
            transform: `scaleX(${facingRight ? 1 : -1}) rotate(${tiltDeg}deg)`,
            transition: 'transform 0.24s ease-out',
          }}
          className={isScrolling ? '' : 'animate-pixel-bob'}
        >
          <PixelSkyRider wingUp={wingFrame === 0} isClimbing={isClimbing} />
        </div>
      </motion.div>

      {/* Companion Bird 2 (Sky Blue Pixel Swallow) */}
      <motion.div
        style={{ x: bird2X, y: bird2Y }}
        className="fixed top-0 left-0 will-change-transform hidden md:block"
      >
        <div
          style={{
            transform: `scaleX(${facingRight ? 1 : -1}) rotate(${tiltDeg * 1.1}deg)`,
            transition: 'transform 0.28s ease-out',
          }}
        >
          <PixelCompanionBird
            wingUp={wingFrame === 0}
            bodyColor="#38BDF8"
            wingColor="#1D4ED8"
            bellyColor="#E0F2FE"
          />
        </div>
      </motion.div>
    </div>
  )
}
