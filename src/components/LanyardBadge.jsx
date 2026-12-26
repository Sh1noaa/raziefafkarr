import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Verlet multi-node rope constants (strap ends right inside clasp ring so detachment is mathematically impossible)
const NODE_COUNT = 7
const SEG_LEN = 17
const TOTAL_LEN = (NODE_COUNT - 1) * SEG_LEN
const MAX_STRETCH_LEN = TOTAL_LEN * 1.45
const CARD_W = 132
const CARD_H = 188
const CLASP_PIN_Y = 15

const FLIP_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
}

const ANCHOR_RIGHT_OFFSET = 86

function getAnchorX() {
  if (typeof window === 'undefined') return 1354
  return window.innerWidth - ANCHOR_RIGHT_OFFSET
}

function buildStrapPath(nodes) {
  let d = `M ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`
  for (let i = 1; i < nodes.length - 1; i++) {
    const mx = ((nodes[i].x + nodes[i + 1].x) * 0.5).toFixed(1)
    const my = ((nodes[i].y + nodes[i + 1].y) * 0.5).toFixed(1)
    d += ` Q ${nodes[i].x.toFixed(1)} ${nodes[i].y.toFixed(1)} ${mx} ${my}`
  }
  const last = nodes[nodes.length - 1]
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`
  return d
}

export default function LanyardBadge() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isRetracted, setIsRetracted] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const strapOuterRef = useRef(null)
  const strapInnerRef = useRef(null)
  const strapShadowRef = useRef(null)
  const cardWrapRef = useRef(null)

  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    moved: false,
    targetX: 0,
    targetY: 0,
    prevTargetX: 0,
    prevTargetY: 0,
    offsetX: 0,
    offsetY: 0,
  })

  const nodesRef = useRef(null)
  const angleRef = useRef({ value: 0, velocity: 0 })

  useEffect(() => {
    if (typeof window === 'undefined' || isRetracted) return undefined

    const anchorX = getAnchorX()
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: anchorX + (prefersReducedMotion ? 0 : i * 2.2),
      y: i * SEG_LEN,
      oldX: anchorX + (prefersReducedMotion ? 0 : i * 2.2),
      oldY: i * SEG_LEN - (prefersReducedMotion ? 0 : 12),
    }))
    nodesRef.current = nodes
    angleRef.current = { value: prefersReducedMotion ? 0 : -8, velocity: 0 }

    const renderFrame = () => {
      const n = nodesRef.current
      if (!n) return
      const pathD = buildStrapPath(n)
      if (strapShadowRef.current) strapShadowRef.current.setAttribute('d', pathD)
      if (strapOuterRef.current) strapOuterRef.current.setAttribute('d', pathD)
      if (strapInnerRef.current) strapInnerRef.current.setAttribute('d', pathD)

      const tip = n[NODE_COUNT - 1]
      if (cardWrapRef.current) {
        const tx = tip.x - CARD_W / 2
        const ty = tip.y - CLASP_PIN_Y
        cardWrapRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${angleRef.current.value.toFixed(2)}deg)`
      }
    }

    // Static clean hanging position under prefers-reduced-motion
    if (prefersReducedMotion) {
      renderFrame()
      const onResizeReduced = () => {
        const ax = getAnchorX()
        nodes.forEach((pt, idx) => {
          pt.x = ax
          pt.oldX = ax
          pt.y = idx * SEG_LEN
          pt.oldY = idx * SEG_LEN
        })
        renderFrame()
      }
      window.addEventListener('resize', onResizeReduced)
      return () => window.removeEventListener('resize', onResizeReduced)
    }

    let rafId = 0
    let lastScrollY = window.scrollY || 0
    let scrollBurstX = 0
    let scrollBurstY = 0
    let tick = 0

    const onScroll = () => {
      const curr = window.scrollY || 0
      const delta = Math.max(-75, Math.min(75, curr - lastScrollY))
      lastScrollY = curr
      // Ragdoll inertia: scrolling down lifts/sways the badge upward, scrolling up pulls it down
      scrollBurstY -= delta * 0.22
      scrollBurstX += delta * 0.085 * (Math.sin(tick * 0.14) >= 0 ? 1 : -0.75)
    }

    const onResize = () => {
      const ax = getAnchorX()
      nodes[0].x = ax
      nodes[0].oldX = ax
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    const step = () => {
      tick += 1
      const ax = getAnchorX()
      const drag = dragStateRef.current

      // 1. Pin node 0 strictly to top-right navbar edge
      nodes[0].x = ax
      nodes[0].y = 0
      nodes[0].oldX = ax
      nodes[0].oldY = 0

      // 2. Verlet integration for chain nodes 1..N-1
      const damping = 0.968
      for (let i = 1; i < NODE_COUNT; i++) {
        const p = nodes[i]
        const weight = i === NODE_COUNT - 1 ? 1.35 : 0.72
        const vx = Math.max(-28, Math.min(28, (p.x - p.oldX) * damping))
        const vy = Math.max(-28, Math.min(28, (p.y - p.oldY) * damping))
        p.oldX = p.x
        p.oldY = p.y

        const scrollFactor = i / (NODE_COUNT - 1)
        p.x += vx + scrollBurstX * scrollFactor * 0.18
        p.y += vy + 0.68 * weight + scrollBurstY * scrollFactor * 0.22
      }

      // Decay scroll impulse smoothly
      scrollBurstX *= 0.76
      scrollBurstY *= 0.76

      // 3. Apply clamped drag target on tip node (clasp point) so strap & card stay locked
      const tip = nodes[NODE_COUNT - 1]
      if (drag.active) {
        let tx = drag.targetX - drag.offsetX
        let ty = Math.max(24, drag.targetY - drag.offsetY)

        // Clamp total reach from top-right anchor so the strap never looks torn or broken
        const dx0 = tx - ax
        const dy0 = ty - 0
        const dist0 = Math.hypot(dx0, dy0)
        if (dist0 > MAX_STRETCH_LEN) {
          const ratio = MAX_STRETCH_LEN / dist0
          tx = ax + dx0 * ratio
          ty = dy0 * ratio
        }

        // Preserve release velocity for real ragdoll fling
        tip.oldX = tip.x + (tip.x - tx) * 0.35
        tip.oldY = tip.y + (tip.y - ty) * 0.35
        tip.x = tx
        tip.y = ty
      }

      // 4. Solve rope distance constraints (10 iterations -> zero detachment!)
      const activeSegLen = drag.active
        ? Math.max(SEG_LEN, Math.hypot(tip.x - ax, tip.y) / (NODE_COUNT - 1))
        : SEG_LEN
      const maxX = window.innerWidth - CARD_W / 2 - 10
      const minX = CARD_W / 2 + 10

      for (let iter = 0; iter < 10; iter++) {
        nodes[0].x = ax
        nodes[0].y = 0
        if (drag.active) {
          const dx0 = drag.targetX - drag.offsetX - ax
          const dy0 = Math.max(24, drag.targetY - drag.offsetY)
          const d0 = Math.hypot(dx0, dy0)
          if (d0 > MAX_STRETCH_LEN) {
            const r = MAX_STRETCH_LEN / d0
            tip.x = ax + dx0 * r
            tip.y = dy0 * r
          } else {
            tip.x = ax + dx0
            tip.y = dy0
          }
        } else {
          // Soft viewport boundary so ragdoll never swings off-screen on fast scrolls
          if (tip.x > maxX) tip.x = maxX
          if (tip.x < minX) tip.x = minX
        }

        for (let i = 0; i < NODE_COUNT - 1; i++) {
          const a = nodes[i]
          const b = nodes[i + 1]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy) || 0.0001
          const diff = (dist - activeSegLen) / dist

          const aFixed = i === 0
          const bFixed = drag.active && i + 1 === NODE_COUNT - 1

          if (aFixed && bFixed) continue
          if (aFixed) {
            b.x -= dx * diff
            b.y -= dy * diff
          } else if (bFixed) {
            a.x += dx * diff
            a.y += dy * diff
          } else {
            a.x += dx * diff * 0.5
            a.y += dy * diff * 0.5
            b.x -= dx * diff * 0.5
            b.y -= dy * diff * 0.5
          }
        }
      }

      // 5. Card angular ragdoll swing derived from final rope segment tangent + horizontal momentum
      const prev = nodes[NODE_COUNT - 2]
      const segDx = tip.x - prev.x
      const segDy = Math.max(4, tip.y - prev.y)
      const ropeAngleDeg = (-Math.atan2(segDx, segDy) * 180) / Math.PI
      const lateralSpeed = tip.x - tip.oldX
      const targetAngle = Math.max(-42, Math.min(42, ropeAngleDeg * 0.72 - lateralSpeed * 1.15))

      const ang = angleRef.current
      ang.velocity = (ang.velocity + (targetAngle - ang.value) * 0.14) * 0.84
      ang.value += ang.velocity

      renderFrame()
      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [prefersReducedMotion, isRetracted])

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const n = nodesRef.current
    if (!n) return
    const tip = n[NODE_COUNT - 1]
    e.currentTarget.setPointerCapture(e.pointerId)

    dragStateRef.current = {
      active: !prefersReducedMotion,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      targetX: e.clientX,
      targetY: e.clientY,
      prevTargetX: e.clientX,
      prevTargetY: e.clientY,
      offsetX: e.clientX - tip.x,
      offsetY: e.clientY - tip.y,
    }
    if (!prefersReducedMotion) setIsDragging(true)
  }

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current
    if (drag.pointerId !== e.pointerId) return
    const dist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY)
    if (dist > 10) drag.moved = true
    drag.prevTargetX = drag.targetX
    drag.prevTargetY = drag.targetY
    drag.targetX = e.clientX
    drag.targetY = e.clientY
  }

  const handlePointerUp = (e) => {
    const drag = dragStateRef.current
    if (drag.pointerId !== e.pointerId) return
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // Ignore if pointer capture already ended
    }

    const wasClick = !drag.moved
    const flingVx = (e.clientX - drag.prevTargetX) * 0.55
    const flingVy = (e.clientY - drag.prevTargetY) * 0.55

    if (nodesRef.current && !wasClick) {
      const tip = nodesRef.current[NODE_COUNT - 1]
      tip.oldX = tip.x - Math.max(-24, Math.min(24, flingVx))
      tip.oldY = tip.y - Math.max(-24, Math.min(24, flingVy))
    }

    drag.active = false
    drag.pointerId = null
    setIsDragging(false)

    if (wasClick) {
      setIsFlipped((prev) => !prev)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setIsFlipped((prev) => !prev)
    }
  }

  return (
    <div
      className="hidden lg:block fixed inset-0 z-50 pointer-events-none select-none print:hidden"
      aria-label="Lanyard kartu identitas Razief Afkar Rusli"
    >
      {/* Top-Right Navbar Anchor Clip + Retract/Drop Toggle (centered directly over strap anchorX) */}
      <button
        type="button"
        onClick={() => setIsRetracted((prev) => !prev)}
        title={isRetracted ? 'Turunkan lanyard kartu ID' : 'Sembunyikan lanyard'}
        aria-expanded={!isRetracted}
        aria-label={isRetracted ? 'Turunkan lanyard kartu ID' : 'Tarik ke atas lanyard kartu ID'}
        style={{ right: `${ANCHOR_RIGHT_OFFSET}px`, transform: 'translateX(50%)' }}
        className="pointer-events-auto fixed top-0 z-[60] h-6 px-3 rounded-b-lg bg-[#1E293B] text-white/90 hover:bg-[#0F172A] text-[9.5px] font-mono tracking-wider uppercase shadow-sm flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
        <span>{isRetracted ? 'ID Pass' : 'Razief'}</span>
      </button>

      {!isRetracted && (
        <>
          {/* Live Verlet Rope SVG Strap (strictly continuous from navbar top-right to clasp pin!) */}
          <svg
            aria-hidden="true"
            className="fixed inset-0 w-full h-full pointer-events-none overflow-visible"
          >
            <path
              ref={strapShadowRef}
              fill="none"
              stroke="rgba(15, 23, 42, 0.16)"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(2, 4)"
            />
            <path
              ref={strapOuterRef}
              fill="none"
              stroke="#1E293B"
              strokeWidth="19"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={strapInnerRef}
              fill="none"
              stroke="rgba(226, 232, 240, 0.24)"
              strokeWidth="2"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </svg>

          {/* Clasp + 3D Flippable Badge locked rigidly at exact tip coordinate (claspX, claspY) */}
          <div
            ref={cardWrapRef}
            style={{
              width: `${CARD_W}px`,
              transformOrigin: `50% ${CLASP_PIN_Y}px`,
              willChange: 'transform',
            }}
            className="fixed top-0 left-0 pointer-events-none flex flex-col items-center"
          >
            {/* Metallic Carabiner Swivel Clasp overlapping exact rope tip */}
            <svg
              width="30"
              height="34"
              viewBox="0 0 36 42"
              fill="none"
              className="relative z-20 -mb-2.5 drop-shadow-md pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="navLanyardChrome" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="45%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
              </defs>
              <rect x="9" y="0" width="18" height="9" rx="3" fill="#1E293B" />
              <circle cx="18" cy="14" r="5" stroke="url(#navLanyardChrome)" strokeWidth="2.8" />
              <path
                d="M14 20 C12 24, 12 31, 16 34 C19 36, 23 34, 24 29 C25 24, 22 20, 18 19"
                stroke="url(#navLanyardChrome)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect x="13" y="34" width="10" height="4" rx="2" fill="#475569" />
            </svg>

            {/* Draggable & 3D Flippable Card Surface */}
            <div style={{ perspective: 1000 }} className="relative z-10 pointer-events-auto">
              <motion.button
                type="button"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? 'Lanyard ID Razief Afkar Rusli sisi belakang. Klik untuk balik ke depan atau tarik untuk mengayun.'
                    : 'Lanyard ID Razief Afkar Rusli. Tarik untuk mengayun atau klik untuk membalik kartu.'
                }
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={prefersReducedMotion ? { duration: 0.14 } : FLIP_SPRING}
                style={{
                  width: `${CARD_W}px`,
                  height: `${CARD_H}px`,
                  transformStyle: 'preserve-3d',
                  touchAction: 'none',
                }}
                className={`relative rounded-[18px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                {/* FRONT FACE */}
                <div
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  className="absolute inset-0 rounded-[18px] bg-gradient-to-br from-[#DCE8F2] via-[#E8EFF5] to-[#CBDCEB] border border-white/90 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] p-3 flex flex-col justify-between overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 -left-8 w-28 h-44 bg-white/35 rotate-[24deg] blur-lg"
                  />

                  <div className="relative z-10 flex justify-center" aria-hidden="true">
                    <span className="w-8 h-1.5 rounded-full bg-[#111111]/15 border border-black/10" />
                  </div>

                  <div className="relative z-10 flex items-start justify-between gap-1 mt-0.5">
                    <div>
                      <span className="block font-['Inter'] text-xs font-extrabold tracking-[-0.02em] text-[#0F172A] leading-none uppercase">
                        RAZIEF
                      </span>
                      <span className="block font-['Inter'] text-xs font-light tracking-[-0.01em] text-[#1E293B] leading-tight uppercase">
                        AFKAR
                      </span>
                    </div>
                    <span className="font-mono text-[8px] font-semibold text-slate-700 bg-white/80 border border-slate-300/70 px-1.5 py-0.5 rounded-full">
                      2026
                    </span>
                  </div>

                  <div className="relative z-10 my-1.5 w-full aspect-square rounded-lg overflow-hidden bg-neutral-900 border border-white/75 shadow-xs">
                    <picture>
                      <source srcSet="/profile-batik.webp" type="image/webp" />
                      <img
                        src="/profile-batik.jpg"
                        alt="Potret Razief Afkar Rusli pada lanyard"
                        width={220}
                        height={220}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="w-full h-full object-cover object-top grayscale contrast-110 pointer-events-none"
                      />
                    </picture>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-1">
                    <div>
                      <span className="block font-mono text-[7px] font-semibold tracking-wider text-slate-700 mb-0.5">
                        ID 260930
                      </span>
                      <svg width="64" height="12" viewBox="0 0 88 18" fill="#0F172A" aria-hidden="true">
                        <rect x="0" y="0" width="2" height="18" />
                        <rect x="5" y="0" width="3" height="18" />
                        <rect x="11" y="0" width="1.5" height="18" />
                        <rect x="16" y="0" width="2.5" height="18" />
                        <rect x="22" y="0" width="3.5" height="18" />
                        <rect x="29" y="0" width="1.5" height="18" />
                        <rect x="34" y="0" width="2" height="18" />
                        <rect x="40" y="0" width="3" height="18" />
                        <rect x="47" y="0" width="1.5" height="18" />
                        <rect x="52" y="0" width="2.5" height="18" />
                        <rect x="59" y="0" width="1.5" height="18" />
                        <rect x="64" y="0" width="3" height="18" />
                        <rect x="71" y="0" width="2" height="18" />
                        <rect x="77" y="0" width="1.5" height="18" />
                        <rect x="82" y="0" width="3" height="18" />
                      </svg>
                    </div>
                    <span className="font-mono text-[7px] font-bold text-slate-700 uppercase leading-tight text-right">
                      DEV
                      <br />
                      DEPT.
                    </span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-[18px] bg-[#141A24] border border-white/15 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.36)] p-3 text-white flex flex-col justify-between overflow-hidden"
                >
                  <div className="flex justify-center" aria-hidden="true">
                    <span className="w-8 h-1.5 rounded-full bg-white/15" />
                  </div>

                  <div>
                    <span className="font-mono text-[8px] uppercase tracking-wider text-sky-300 block">
                      Developer Pass
                    </span>
                    <span className="font-['Playfair_Display'] text-sm font-bold text-white block leading-snug mt-0.5">
                      Razief Afkar Rusli
                    </span>
                  </div>

                  <dl className="space-y-1.5 text-[9.5px] border-y border-white/12 py-2">
                    <div className="flex justify-between gap-1">
                      <dt className="text-neutral-400 font-mono text-[8px]">PKL</dt>
                      <dd className="text-white font-medium">Diskominfo</dd>
                    </div>
                    <div className="flex justify-between gap-1">
                      <dt className="text-neutral-400 font-mono text-[8px]">TOEFL</dt>
                      <dd className="text-emerald-300 font-mono font-bold tabular-nums">557</dd>
                    </div>
                    <div className="flex justify-between gap-1">
                      <dt className="text-neutral-400 font-mono text-[8px]">GIT</dt>
                      <dd className="text-white font-mono">Sh1noaa</dd>
                    </div>
                  </dl>

                  <span className="font-mono text-[8px] text-sky-300 text-center block">
                    Tarik · Klik balik
                  </span>
                </div>
              </motion.button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
