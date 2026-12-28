import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Calm weighted Verlet rope physics: zero detachment, horizontal illustrated/pixel-sticker badge (Ref Image 1)
const NODE_COUNT = 7
const SEG_LEN = 14
const TOTAL_LEN = (NODE_COUNT - 1) * SEG_LEN
const MAX_STRETCH_LEN = TOTAL_LEN * 1.18
const CARD_W = 148
const CARD_H = 110
const CLASP_PIN_Y = 14
const ANCHOR_RIGHT_OFFSET = 84

const FLIP_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
}

function getAnchorX() {
  if (typeof window === 'undefined') return 1346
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
  const prefersReducedMotion = useReducedMotion()

  const strapShadowRef = useRef(null)
  const strapBorderRef = useRef(null)
  const strapFillRef = useRef(null)
  const pin1Ref = useRef(null)
  const pin2Ref = useRef(null)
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
    if (typeof window === 'undefined') return undefined

    const anchorX = getAnchorX()
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: anchorX + (prefersReducedMotion ? 0 : i * 0.6),
      y: i * SEG_LEN,
      oldX: anchorX + (prefersReducedMotion ? 0 : i * 0.6),
      oldY: i * SEG_LEN - (prefersReducedMotion ? 0 : 3),
    }))
    nodesRef.current = nodes
    angleRef.current = { value: prefersReducedMotion ? 0 : -2, velocity: 0 }

    const renderFrame = () => {
      const n = nodesRef.current
      if (!n) return
      const pathD = buildStrapPath(n)
      if (strapShadowRef.current) strapShadowRef.current.setAttribute('d', pathD)
      if (strapBorderRef.current) strapBorderRef.current.setAttribute('d', pathD)
      if (strapFillRef.current) strapFillRef.current.setAttribute('d', pathD)

      // Position two tiny enamel pins along strap nodes 2 and 4 (homage to Ref Image 1)
      if (pin1Ref.current) {
        const p1 = n[2]
        const dx = n[3].x - n[1].x
        const dy = Math.max(4, n[3].y - n[1].y)
        const deg = (-Math.atan2(dx, dy) * 180) / Math.PI
        pin1Ref.current.style.transform = `translate3d(${(p1.x - 11).toFixed(1)}px, ${(p1.y - 10).toFixed(1)}px, 0) rotate(${(deg - 6).toFixed(1)}deg)`
      }
      if (pin2Ref.current) {
        const p2 = n[4]
        const dx = n[5].x - n[3].x
        const dy = Math.max(4, n[5].y - n[3].y)
        const deg = (-Math.atan2(dx, dy) * 180) / Math.PI
        pin2Ref.current.style.transform = `translate3d(${(p2.x - 10).toFixed(1)}px, ${(p2.y - 10).toFixed(1)}px, 0) rotate(${(deg + 8).toFixed(1)}deg)`
      }

      const tip = n[NODE_COUNT - 1]
      if (cardWrapRef.current) {
        const tx = tip.x - CARD_W / 2
        const ty = tip.y - CLASP_PIN_Y
        cardWrapRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${angleRef.current.value.toFixed(2)}deg)`
      }
    }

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
      const delta = Math.max(-34, Math.min(34, curr - lastScrollY))
      lastScrollY = curr
      scrollBurstY -= delta * 0.075
      scrollBurstX += delta * 0.02 * (Math.sin(tick * 0.1) >= 0 ? 1 : -0.8)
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

      nodes[0].x = ax
      nodes[0].y = 0
      nodes[0].oldX = ax
      nodes[0].oldY = 0

      const damping = 0.905
      for (let i = 1; i < NODE_COUNT; i++) {
        const p = nodes[i]
        const weight = i === NODE_COUNT - 1 ? 1.45 : 0.78
        const vx = Math.max(-13, Math.min(13, (p.x - p.oldX) * damping))
        const vy = Math.max(-13, Math.min(13, (p.y - p.oldY) * damping))
        p.oldX = p.x
        p.oldY = p.y

        const scrollFactor = i / (NODE_COUNT - 1)
        p.x += vx + scrollBurstX * scrollFactor * 0.14
        p.y += vy + 0.78 * weight + scrollBurstY * scrollFactor * 0.15
      }

      scrollBurstX *= 0.65
      scrollBurstY *= 0.65

      const tip = nodes[NODE_COUNT - 1]
      if (drag.active) {
        let tx = drag.targetX - drag.offsetX
        let ty = Math.max(26, drag.targetY - drag.offsetY)

        const dx0 = tx - ax
        const dy0 = ty
        const dist0 = Math.hypot(dx0, dy0)
        if (dist0 > MAX_STRETCH_LEN) {
          const ratio = MAX_STRETCH_LEN / dist0
          tx = ax + dx0 * ratio
          ty = dy0 * ratio
        }

        tip.oldX = tip.x + (tip.x - tx) * 0.25
        tip.oldY = tip.y + (tip.y - ty) * 0.25
        tip.x = tx
        tip.y = ty
      }

      const activeSegLen = drag.active
        ? Math.max(SEG_LEN, Math.hypot(tip.x - ax, tip.y) / (NODE_COUNT - 1))
        : SEG_LEN
      const maxX = window.innerWidth - CARD_W / 2 - 12
      const minX = CARD_W / 2 + 12

      for (let iter = 0; iter < 10; iter++) {
        nodes[0].x = ax
        nodes[0].y = 0
        if (drag.active) {
          const dx0 = drag.targetX - drag.offsetX - ax
          const dy0 = Math.max(26, drag.targetY - drag.offsetY)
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

      const prev = nodes[NODE_COUNT - 2]
      const segDx = tip.x - prev.x
      const segDy = Math.max(6, tip.y - prev.y)
      const ropeAngleDeg = (-Math.atan2(segDx, segDy) * 180) / Math.PI
      const lateralSpeed = tip.x - tip.oldX
      const targetAngle = Math.max(-16, Math.min(16, ropeAngleDeg * 0.52 - lateralSpeed * 0.4))

      const ang = angleRef.current
      ang.velocity = (ang.velocity + (targetAngle - ang.value) * 0.12) * 0.74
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
  }, [prefersReducedMotion])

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
    const flingVx = (e.clientX - drag.prevTargetX) * 0.22
    const flingVy = (e.clientY - drag.prevTargetY) * 0.22

    if (nodesRef.current && !wasClick) {
      const tip = nodesRef.current[NODE_COUNT - 1]
      tip.oldX = tip.x - Math.max(-7, Math.min(7, flingVx))
      tip.oldY = tip.y - Math.max(-7, Math.min(7, flingVy))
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
      {/* Minimal Top Edge Strap Anchor Slot (zero text above strap) */}
      <div
        aria-hidden="true"
        style={{ right: `${ANCHOR_RIGHT_OFFSET}px`, transform: 'translateX(50%)' }}
        className="fixed top-0 z-[60] w-7 h-1.5 rounded-b-sm bg-[#2C3E4A] pointer-events-none"
      />

      {/* Continuous Verlet Rope SVG Strap (Warm linen beige strap matching Ref Image 1) */}
      <svg
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none overflow-visible"
      >
        <path
          ref={strapShadowRef}
          fill="none"
          stroke="rgba(17, 24, 39, 0.14)"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />
        <path
          ref={strapBorderRef}
          fill="none"
          stroke="#2C3E4A"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={strapFillRef}
          fill="none"
          stroke="#E9DEC9"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Enamel Pin 1 pinned on strap ("RPL" shield badge) */}
      <div
        ref={pin1Ref}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[52] pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div className="px-1.5 py-0.5 bg-[#1D4ED8] border-2 border-[#2C3E4A] text-[7px] font-pixel text-white leading-none shadow-xs">
          RPL
        </div>
      </div>

      {/* Enamel Pin 2 pinned on strap (mini pixel computer badge) */}
      <div
        ref={pin2Ref}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[52] pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div className="w-5 h-5 bg-[#FEF3C7] border-2 border-[#2C3E4A] flex items-center justify-center shadow-xs">
          <svg width="12" height="12" viewBox="0 0 8 8" className="pixelated">
            <rect x="1" y="1" width="6" height="4" fill="#1D4ED8" />
            <rect x="2" y="2" width="4" height="2" fill="#93C5FD" />
            <rect x="3" y="5" width="2" height="1" fill="#2C3E4A" />
            <rect x="2" y="6" width="4" height="1" fill="#2C3E4A" />
          </svg>
        </div>
      </div>

      {/* Clasp + Horizontal Illustrated/Pixel Sticker ID Badge (Ref Image 1) */}
      <div
        ref={cardWrapRef}
        style={{
          width: `${CARD_W}px`,
          transformOrigin: `50% ${CLASP_PIN_Y}px`,
          willChange: 'transform',
        }}
        className="fixed top-0 left-0 pointer-events-none flex flex-col items-center"
      >
        {/* Chunky Illustrated Ring Clasp */}
        <svg
          width="30"
          height="28"
          viewBox="0 0 36 34"
          fill="none"
          className="relative z-20 -mb-2 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M11 4 C11 1, 25 1, 25 4 L25 11 C25 16, 11 16, 11 11 Z"
            fill="#5B3A42"
            stroke="#2C3E4A"
            strokeWidth="2.4"
          />
          <circle cx="18" cy="11" r="4" fill="#FAF9F5" stroke="#2C3E4A" strokeWidth="2" />
          <rect x="14.5" y="14" width="7" height="16" rx="3.5" fill="#E3B7A8" stroke="#2C3E4A" strokeWidth="2.2" />
        </svg>

        {/* Draggable & 3D Flippable Horizontal Sage-Mint Badge */}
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
            className={`relative rounded-[12px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* FRONT FACE: Sage-Mint Patterned Frame + Pixel Stickers (Ref Image 1) */}
            <div
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              className="absolute inset-0 rounded-[12px] bg-[#96C2B0] border-2 border-[#2C3E4A] shadow-[4px_5px_0px_rgba(17,24,39,0.28)] p-[7px] flex flex-col"
            >
              {/* Tiny pixel daisy + grass doodle accents on sage border */}
              <svg
                aria-hidden="true"
                viewBox="0 0 166 122"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                {/* Top-left & bottom-right tiny daisies */}
                <circle cx="22" cy="4.5" r="2.2" fill="#FFFFFF" />
                <circle cx="22" cy="4.5" r="0.9" fill="#F59E0B" />
                <circle cx="148" cy="117.5" r="2.3" fill="#FFFFFF" />
                <circle cx="148" cy="117.5" r="1" fill="#F59E0B" />
                <circle cx="12" cy="117.5" r="2" fill="#FFFFFF" />
                <circle cx="12" cy="117.5" r="0.8" fill="#F59E0B" />
                {/* Cute tiny pixel grass zigzags along frame */}
                <path d="M40 5 L42 2 L44 5" stroke="#2C3E4A" strokeWidth="1" fill="none" />
                <path d="M120 5 L122 2 L124 5" stroke="#2C3E4A" strokeWidth="1" fill="none" />
                <path d="M55 119 L57 116 L59 119" stroke="#2C3E4A" strokeWidth="1" fill="none" />
                <path d="M104 119 L106 116 L108 119" stroke="#2C3E4A" strokeWidth="1" fill="none" />
              </svg>

              {/* Inner White & Cobalt Card Core */}
              <div className="relative flex-1 rounded-[7px] bg-white border-2 border-[#2C3E4A] overflow-hidden flex flex-col">
                {/* Cobalt-Slate Top Header Strip */}
                <div className="h-[34px] bg-[#1D4ED8] px-2 flex items-center justify-end gap-1.5 border-b border-[#2C3E4A]/30">
                  <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 8 8" className="pixelated">
                      <rect x="1" y="2" width="6" height="4" fill="#1D4ED8" />
                      <rect x="2" y="3" width="1" height="1" fill="#FFFFFF" />
                      <rect x="5" y="3" width="1" height="1" fill="#FFFFFF" />
                      <rect x="3" y="5" width="2" height="1" fill="#FFFFFF" />
                    </svg>
                  </div>
                  <span className="font-pixel text-[9px] font-bold text-[#1D4ED8] bg-white px-1.5 py-0.5 leading-none">
                    DEV
                  </span>
                </div>

                {/* Main Split: Framed Portrait Left + Identity Info Right */}
                <div className="flex-1 flex items-center gap-2 px-2 pb-1.5 pt-1 relative">
                  {/* Portrait overlapping cobalt header slightly just like Ref Image 1 */}
                  <div className="relative -mt-6 w-[50px] flex-none">
                    <div className="w-[50px] h-[54px] rounded-[5px] overflow-hidden border-2 border-[#2C3E4A] bg-[#E2E8F0]">
                      <picture>
                        <source srcSet="/profile-batik.webp" type="image/webp" />
                        <img
                          src="/profile-batik.jpg"
                          alt="Potret Razief Afkar Rusli"
                          width={120}
                          height={130}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="w-full h-full object-cover object-top pointer-events-none"
                        />
                      </picture>
                    </div>
                    {/* Barcode underneath photo */}
                    <svg width="50" height="10" viewBox="0 0 60 12" fill="#475569" className="mt-1" aria-hidden="true">
                      <rect x="0" y="0" width="2" height="12" />
                      <rect x="4" y="0" width="3" height="12" />
                      <rect x="9" y="0" width="1.5" height="12" />
                      <rect x="13" y="0" width="2" height="12" />
                      <rect x="18" y="0" width="3" height="12" />
                      <rect x="24" y="0" width="1.5" height="12" />
                      <rect x="28" y="0" width="2.5" height="12" />
                      <rect x="33" y="0" width="1.5" height="12" />
                      <rect x="37" y="0" width="3" height="12" />
                      <rect x="43" y="0" width="2" height="12" />
                      <rect x="48" y="0" width="2.5" height="12" />
                      <rect x="53" y="0" width="3" height="12" />
                    </svg>
                  </div>

                  {/* Right Identity Copy */}
                  <div className="min-w-0 flex-1 leading-tight">
                    <span className="block font-['Inter'] text-[11px] font-black tracking-tight text-[#111827] uppercase truncate">
                      RAZIEF A.
                    </span>
                    <span className="inline-block mt-0.5 px-1.5 py-0.5 bg-[#1D4ED8] text-white font-pixel text-[7px] leading-none">
                      DEV DEPT.
                    </span>
                    <div className="border-t border-dashed border-[#94A3B8] my-1" />
                    <span className="block font-['Inter'] text-[8.5px] font-extrabold text-neutral-700 uppercase tracking-tight">
                      THE BUILDER
                    </span>
                  </div>
                </div>
              </div>

              {/* Playful Overlapping Pixel Sticker Bottom-Left ("NO BUGS") */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-2.5 bg-[#FFF1F2] border-2 border-[#BE123C] px-1 py-0.5 -rotate-3 shadow-xs"
              >
                <span className="block font-pixel text-[7.5px] font-bold text-[#111827] leading-none">
                  NO
                </span>
                <span className="block font-mono text-[5.5px] font-extrabold text-[#BE123C] leading-none mt-0.5">
                  BUGS
                </span>
              </div>

              {/* Playful Overlapping Mini Pixel RasPi/Terminal Sticker Bottom-Right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 right-2 bg-[#FEF9C3] border-2 border-[#2C3E4A] p-0.5 rotate-6 shadow-xs"
              >
                <svg width="16" height="14" viewBox="0 0 10 8" className="pixelated">
                  <rect x="1" y="1" width="8" height="6" fill="#15803D" />
                  <rect x="2" y="2" width="4" height="4" fill="#111827" />
                  <rect x="7" y="2" width="1" height="1" fill="#FACC15" />
                  <rect x="7" y="4" width="1" height="1" fill="#EF4444" />
                  <rect x="3" y="3" width="2" height="2" fill="#94A3B8" />
                </svg>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 rounded-[12px] bg-[#0F172A] border-2 border-[#2C3E4A] shadow-[4px_5px_0px_rgba(17,24,39,0.34)] p-2.5 text-white flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-center justify-between gap-1 border-b border-white/15 pb-1">
                <span className="font-pixel text-[8px] text-sky-300">DEV PASS</span>
                <span className="font-mono text-[8px] text-emerald-300">2026</span>
              </div>

              <dl className="space-y-1 text-[9px]">
                <div className="flex justify-between gap-1">
                  <dt className="text-neutral-400 font-mono text-[8px]">PKL</dt>
                  <dd className="text-white font-semibold">Diskominfo</dd>
                </div>
                <div className="flex justify-between gap-1">
                  <dt className="text-neutral-400 font-mono text-[8px]">TOEFL</dt>
                  <dd className="text-emerald-300 font-mono font-bold tabular-nums">557</dd>
                </div>
                <div className="flex justify-between gap-1">
                  <dt className="text-neutral-400 font-mono text-[8px]">IOT</dt>
                  <dd className="text-sky-200 font-mono">Raspberry Pi</dd>
                </div>
              </dl>

              <span className="font-pixel text-[7.5px] text-amber-300 text-center block">
                TARIK · KLIK BALIK
              </span>
            </div>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
