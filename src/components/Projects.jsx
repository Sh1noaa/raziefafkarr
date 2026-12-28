import React, { useState, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  Check,
  Volume2,
  VolumeX,
  RotateCcw,
} from 'lucide-react'
import { PROJECTS_DATA } from '../data/projects'
import { getTechLogoSrc } from '../data/techLogos'
import { safeExternalUrl } from '../utils/security'
import { playCoinSfx, playJumpSfx, playSwipeSfx } from '../utils/retroSfx'
import { PixelReveal } from './PixelMotion'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

// 3 balanced filter tabs (zero 1-item orphan filters)
const STAGE_FILTERS = Object.freeze([
  { id: 'all', label: 'Semua (6)', match: () => true },
  {
    id: 'web',
    label: 'Web & Publik (4)',
    match: (p) => p.category === 'commerce' || p.category === 'gov',
  },
  {
    id: 'mobile',
    label: 'Mobile & Interaktif (2)',
    match: (p) => p.category === 'mobile' || p.category === 'interactive',
  },
])

// Crisp 8-bit Pixel Gold Coin (HUD + Mario jump burst)
function PixelGoldCoin({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      className={`pixelated flex-none ${className}`}
      aria-hidden="true"
    >
      <rect x="4" y="1" width="4" height="1" fill="#0F172A" />
      <rect x="2" y="2" width="2" height="1" fill="#0F172A" />
      <rect x="8" y="2" width="2" height="1" fill="#0F172A" />
      <rect x="1" y="3" width="1" height="6" fill="#0F172A" />
      <rect x="10" y="3" width="1" height="6" fill="#0F172A" />
      <rect x="2" y="9" width="2" height="1" fill="#0F172A" />
      <rect x="8" y="9" width="2" height="1" fill="#0F172A" />
      <rect x="4" y="10" width="4" height="1" fill="#0F172A" />
      <rect x="4" y="2" width="4" height="8" fill="#F59E0B" />
      <rect x="2" y="3" width="8" height="6" fill="#FBBF24" />
      <rect x="3" y="3" width="2" height="2" fill="#FEF9C3" />
      <rect x="5" y="4" width="2" height="4" fill="#D97706" />
      <rect x="5" y="4" width="1" height="3" fill="#FEF08A" />
    </svg>
  )
}

// 4-Point Pixel Sparkle Star perched on active 3D card
function PixelSparkleStar() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 11 11"
      className="pixelated pointer-events-none select-none"
      aria-hidden="true"
    >
      <rect x="5" y="0" width="1" height="11" fill="#0F172A" />
      <rect x="0" y="5" width="11" height="1" fill="#0F172A" />
      <rect x="4" y="2" width="3" height="7" fill="#0F172A" />
      <rect x="2" y="4" width="7" height="3" fill="#0F172A" />
      <rect x="5" y="1" width="1" height="9" fill="#FDE047" />
      <rect x="1" y="5" width="9" height="1" fill="#FDE047" />
      <rect x="4" y="4" width="3" height="3" fill="#FFFBEB" />
    </svg>
  )
}

// Retro White Pixel Cursor Pointer on active 3D character portrait
function PixelCursorArrow() {
  return (
    <svg
      width="22"
      height="24"
      viewBox="0 0 11 12"
      className="pixelated pointer-events-none select-none drop-shadow-[2px_2px_0px_rgba(15,23,42,0.5)]"
      aria-hidden="true"
    >
      <path
        d="M0 0 H2 V1 H3 V2 H4 V3 H5 V4 H6 V5 H7 V6 H8 V7 H5 V8 H6 V10 H7 V11 H5 V10 H4 V8 H3 V9 H2 V10 H0 Z"
        fill="#0F172A"
      />
      <path
        d="M1 1 H2 V2 H3 V3 H4 V4 H5 V5 H6 V6 H4 V7 H5 V9 H6 V10 H5 V9 H4 V7 H3 V8 H2 V9 H1 Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

// Mario-World Pixel Scenery (Warp Pipes, Question Brick Block, Floating Coins, Underground Brick Wall)
function MarioWorldProps({ onHitBlock, blockHitCount }) {
  return (
    <>
      {/* Left Pixel Warp Pipe & Floating Question Block */}
      <div className="pointer-events-none hidden lg:block absolute top-14 left-5 z-10 select-none" aria-hidden="true">
        <svg width="52" height="58" viewBox="0 0 26 29" className="pixelated">
          {/* Warp pipe cap */}
          <rect x="1" y="1" width="24" height="9" fill="#0F172A" />
          <rect x="2" y="2" width="22" height="7" fill="#22C55E" />
          <rect x="4" y="2" width="4" height="7" fill="#86EFAC" />
          <rect x="19" y="2" width="5" height="7" fill="#15803D" />
          {/* Pipe trunk */}
          <rect x="3" y="10" width="20" height="19" fill="#0F172A" />
          <rect x="4" y="10" width="18" height="19" fill="#16A34A" />
          <rect x="6" y="10" width="3" height="19" fill="#86EFAC" />
          <rect x="17" y="10" width="5" height="19" fill="#166534" />
        </svg>
      </div>

      {/* Right Interactive Clickable Mario "?" Coin Brick Block (Homage to Ref Image 2!) */}
      <div className="hidden lg:block absolute top-28 right-7 z-20">
        <button
          type="button"
          onClick={onHitBlock}
          aria-label="Ketuk blok koin pixel"
          title="Ketuk untuk koin bonus!"
          key={blockHitCount}
          className={`w-12 h-12 bg-[#F59E0B] border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] flex items-center justify-center hover:bg-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            blockHitCount > 0 ? 'animate-brick-bump' : ''
          }`}
        >
          <span className="font-arcade text-3xl text-[#0F172A] leading-none">?</span>
        </button>
      </div>

      {/* Left Decorative Brick Cluster */}
      <div className="pointer-events-none hidden xl:block absolute bottom-32 left-6 z-10 select-none" aria-hidden="true">
        <svg width="60" height="40" viewBox="0 0 30 20" className="pixelated">
          <rect x="10" y="0" width="10" height="10" fill="#0F172A" />
          <rect x="11" y="1" width="8" height="8" fill="#D97706" />
          <rect x="11" y="1" width="8" height="2" fill="#FDE68A" />
          <rect x="0" y="10" width="10" height="10" fill="#0F172A" />
          <rect x="1" y="11" width="8" height="8" fill="#B45309" />
          <rect x="10" y="10" width="10" height="10" fill="#0F172A" />
          <rect x="11" y="11" width="8" height="8" fill="#D97706" />
          <rect x="20" y="10" width="10" height="10" fill="#0F172A" />
          <rect x="21" y="11" width="8" height="8" fill="#B45309" />
        </svg>
      </div>
    </>
  )
}

// Mario Pixel Grass + Orange Soil + Underground Blue-Brick Wall Band (Reference Image 2!)
function MarioGroundBrickStrip() {
  return (
    <div className="w-full overflow-hidden leading-none select-none" aria-hidden="true">
      <svg
        viewBox="0 0 640 52"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-14 block pixelated"
      >
        {/* Top Grass Lip */}
        <rect x="0" y="0" width="640" height="8" fill="#22C55E" />
        <rect x="0" y="0" width="640" height="3" fill="#86EFAC" />
        <rect x="0" y="8" width="640" height="3" fill="#0F172A" />

        {/* Warm Mario Dirt Strip */}
        <rect x="0" y="11" width="640" height="17" fill="#D98A3C" />
        <rect x="0" y="11" width="640" height="3" fill="#F4B266" />
        {Array.from({ length: 20 }).map((_, i) => (
          <rect key={`d-${i}`} x={i * 32 + 6} y={i % 2 === 0 ? 17 : 21} width="8" height="4" fill="#B46924" />
        ))}
        <rect x="0" y="28" width="640" height="3" fill="#0F172A" />

        {/* Underground Deep Blue Pixel Bricks (Exact nod to Ref Image 2!) */}
        <rect x="0" y="31" width="640" height="21" fill="#1E3A8A" />
        {Array.from({ length: 32 }).map((_, i) => (
          <g key={`b-${i}`}>
            <rect x={i * 20} y="32" width="18" height="8" fill="#2548A8" stroke="#0F172A" strokeWidth="1.5" />
            <rect x={i * 20 + 10} y="42" width="18" height="8" fill="#1E40AF" stroke="#0F172A" strokeWidth="1.5" />
          </g>
        ))}
      </svg>
    </div>
  )
}

// Compute shortest circular index offset around the 3D carousel ring
function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex
  if (total <= 2) return diff
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id)
  const [screenIdx, setScreenIdx] = useState(0)
  const [sfxEnabled, setSfxEnabled] = useState(true)
  const [coinCount, setCoinCount] = useState(1)
  const [blockHitCount, setBlockHitCount] = useState(0)
  const [jumpPulse, setJumpPulse] = useState({ id: PROJECTS_DATA[0].id, count: 0 })
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [dragDeltaX, setDragDeltaX] = useState(0)

  const prefersReducedMotion = useReducedMotion()
  const dragStartRef = useRef({ active: false, x: 0, pointerId: null })
  const briefingRef = useRef(null)

  const filteredProjects = useMemo(() => {
    const rule = STAGE_FILTERS.find((f) => f.id === selectedFilter) || STAGE_FILTERS[0]
    return PROJECTS_DATA.filter(rule.match)
  }, [selectedFilter])

  const activeIndex = useMemo(() => {
    const idx = filteredProjects.findIndex((p) => p.id === activeId)
    return idx >= 0 ? idx : 0
  }, [filteredProjects, activeId])

  const activeProject = filteredProjects[activeIndex] || null

  const triggerSelect = useCallback(
    (projectId, { withJump = true } = {}) => {
      setActiveId(projectId)
      setScreenIdx(0)
      setTilt({ rx: 0, ry: 0 })
      if (withJump) {
        setJumpPulse((prev) => ({ id: projectId, count: prev.count + 1 }))
        setCoinCount((c) => c + 1)
        if (sfxEnabled) {
          playJumpSfx()
          setTimeout(() => playCoinSfx(), 90)
        }
      } else if (sfxEnabled) {
        playSwipeSfx()
      }
    },
    [sfxEnabled]
  )

  const handleStep = useCallback(
    (delta) => {
      if (filteredProjects.length <= 1) return
      const nextIdx = (activeIndex + delta + filteredProjects.length) % filteredProjects.length
      triggerSelect(filteredProjects[nextIdx].id, { withJump: true })
    },
    [filteredProjects, activeIndex, triggerSelect]
  )

  const handleFilterChange = (filterId) => {
    setSelectedFilter(filterId)
    const rule = STAGE_FILTERS.find((f) => f.id === filterId) || STAGE_FILTERS[0]
    const nextList = PROJECTS_DATA.filter(rule.match)
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
      triggerSelect(nextList[0].id, { withJump: false })
    }
  }

  const handleHitBlock = () => {
    setBlockHitCount((c) => c + 1)
    setCoinCount((c) => c + 1)
    if (sfxEnabled) playCoinSfx()
  }

  // Swipe / Drag pointer gesture across the 3D carousel stage
  const handleStagePointerDown = (e) => {
    if (e.target.closest('button, a')) return
    dragStartRef.current = { active: true, x: e.clientX, pointerId: e.pointerId }
    setDragDeltaX(0)
  }

  const handleStagePointerMove = (e) => {
    if (!dragStartRef.current.active) return
    const dx = e.clientX - dragStartRef.current.x
    setDragDeltaX(Math.max(-120, Math.min(120, dx)))
  }

  const finishStageDrag = () => {
    if (!dragStartRef.current.active) return
    const dx = dragDeltaX
    dragStartRef.current.active = false
    setDragDeltaX(0)
    if (Math.abs(dx) >= 42) {
      handleStep(dx < 0 ? 1 : -1)
    }
  }

  // Interactive 3D tilt on active front character card
  const handleActiveCardPointerMove = (e) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-ny * 14).toFixed(2)),
      ry: Number((nx * 16).toFixed(2)),
    })
  }

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleStep(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handleStep(-1)
    }
  }

  const activePreview = activeProject
    ? activeProject.previews[screenIdx % activeProject.previews.length]
    : null

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full pixel-mario-meadow text-[#0F172A] relative pt-20 sm:pt-28 overflow-x-clip"
    >
      <MarioWorldProps onHitBlock={handleHitBlock} blockHitCount={blockHitCount} />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10 w-full pb-16 sm:pb-24">
        {/* TOP ARCADE HUD HEADER: Gold Outlined Title + Coin Counter + Real 8-Bit SFX Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <PixelReveal variant="pop">
              <h2
                id="projects-heading"
                className="font-arcade text-4xl xs:text-5xl sm:text-6xl pixel-gold-title leading-none"
              >
                CHOOSE YOUR PROJECT
              </h2>
            </PixelReveal>

            <PixelReveal variant="up" delay={0.08}>
              <p className="mt-4 inline-block bg-[#0F172A]/85 text-white px-4 py-2 border-2 border-[#0F172A] text-sm sm:text-base leading-relaxed">
                Geser (swipe), klik kartu 3D, atau tekan tombol ◀ ▶ untuk memutar karakter proyek.
              </p>
            </PixelReveal>
          </div>

          {/* Right Arcade HUD: Coin Counter + Real Web Audio 8-Bit SFX Toggle */}
          <PixelReveal variant="right" delay={0.1} className="flex flex-wrap items-center gap-3 flex-none">
            <div
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-1.5 bg-[#0F172A] text-white border-[3px] border-[#0F172A] shadow-[4px_4px_0px_rgba(15,23,42,0.4)]"
              aria-live="polite"
            >
              <PixelGoldCoin
                size={22}
                key={`hud-coin-${coinCount}`}
                className={!prefersReducedMotion && coinCount > 1 ? 'animate-hud-coin' : ''}
              />
              <span className="font-pixel text-base text-[#FDE047] tabular-nums">
                COINS x{String(coinCount).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !sfxEnabled
                setSfxEnabled(next)
                if (next) playCoinSfx()
              }}
              aria-pressed={sfxEnabled}
              aria-label={sfxEnabled ? 'Matikan efek suara 8-bit' : 'Nyalakan efek suara 8-bit'}
              className={`pixel-btn inline-flex items-center gap-2 min-h-[44px] px-3.5 py-1.5 font-pixel text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                sfxEnabled
                  ? 'bg-[#FDE047] text-[#0F172A] hover:bg-white'
                  : 'bg-[#1E293B] text-slate-200 hover:bg-[#334155]'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
            </button>
          </PixelReveal>
        </div>

        {/* 3 BALANCED FILTERS + GITHUB CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter kategori proyek">
            {STAGE_FILTERS.map((f) => {
              const active = selectedFilter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(f.id)}
                  className={`min-h-[44px] px-4 py-1.5 border-[3px] border-[#0F172A] font-pixel text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? 'bg-[#1E46C8] text-white shadow-[4px_4px_0px_#0F172A]'
                      : 'bg-[#FAF9F5] text-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:bg-[#FEF08A]'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>

          <a
            href="https://github.com/Sh1noaa"
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#0F172A] text-white hover:bg-[#1E46C8] font-pixel text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>GITHUB SH1NOAA</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {!activeProject ? (
          <div role="status" className="pixel-window bg-white p-10 text-center">
            <p className="text-base text-[#0F172A] mb-4">Belum ada proyek di kategori ini.</p>
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-[#0F172A] text-white font-pixel text-base"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>TAMPILKAN SEMUA</span>
            </button>
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-10">
            {/* =================================================================
                1. TRUE 3D INTERACTIVE CHARACTER-SELECT CAROUSEL STAGE
                   (Swipe / Drag / Click Flanking Cards / Arcade D-Pad Buttons)
               ================================================================= */}
            <div
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Karusel 3D pilih karakter proyek, tekan panah kiri atau kanan untuk mengganti"
              onKeyDown={handleStageKeyDown}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={finishStageDrag}
              onPointerCancel={finishStageDrag}
              onPointerLeave={finishStageDrag}
              className="relative w-full select-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
              style={{ touchAction: 'pan-y' }}
            >
              {/* Left & Right Flanking Arcade D-Pad Buttons */}
              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Proyek sebelumnya"
                    className="pixel-btn absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-40 w-12 h-12 sm:w-14 sm:h-14 bg-[#FDE047] hover:bg-white text-[#0F172A] flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Proyek berikutnya"
                    className="pixel-btn absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-40 w-12 h-12 sm:w-14 sm:h-14 bg-[#FDE047] hover:bg-white text-[#0F172A] flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                  >
                    <ChevronRight className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
                  </button>
                </>
              )}

              {/* 3D Perspective Stage */}
              <div className="stage-3d-scene relative w-full h-[350px] sm:h-[390px] flex items-center justify-center overflow-visible">
                {/* Glowing 3D Isometric Arcade Spotlight Pedestal Ring Underneath Center Card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-14 rounded-full bg-[#0F172A]/45 border-[3px] border-[#FDE047]/80 shadow-[0_0_24px_rgba(253,224,71,0.45)]"
                  style={{ transform: 'translateX(-50%) rotateX(72deg)' }}
                />

                <div className="stage-3d-preserve relative w-full h-full flex items-center justify-center">
                  {filteredProjects.map((project, idx) => {
                    const offset = getCircularOffset(idx, activeIndex, filteredProjects.length)
                    const absOffset = Math.abs(offset)
                    const isCenter = offset === 0
                    const isVisible = absOffset <= 2
                    const isJumping =
                      isCenter &&
                      jumpPulse.id === project.id &&
                      jumpPulse.count > 0 &&
                      !prefersReducedMotion

                    // True 3D spatial placement in perspective space
                    const baseX =
                      offset === 0
                        ? dragDeltaX * 0.45
                        : offset * (absOffset === 1 ? 228 : 370) + dragDeltaX * 0.35
                    const translateZ = isCenter ? 95 : absOffset === 1 ? -85 : -195
                    const rotateY = isCenter
                      ? tilt.ry + dragDeltaX * 0.08
                      : -offset * (absOffset === 1 ? 34 : 50)
                    const rotateX = isCenter ? tilt.rx : 2
                    const scale = isCenter ? 1.04 : absOffset === 1 ? 0.84 : 0.68
                    const opacity = !isVisible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.92 : 0.58
                    const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10

                    return (
                      <motion.div
                        key={project.id}
                        animate={
                          prefersReducedMotion
                            ? { opacity: isCenter ? 1 : 0, scale: isCenter ? 1 : 0.9 }
                            : {
                                x: baseX,
                                z: translateZ,
                                rotateY,
                                rotateX,
                                scale,
                                opacity,
                              }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 240,
                          damping: 26,
                          mass: 0.8,
                        }}
                        style={{
                          zIndex,
                          position: 'absolute',
                          transformStyle: 'preserve-3d',
                          pointerEvents: isVisible ? 'auto' : 'none',
                        }}
                        className={`${absOffset === 2 ? 'hidden md:block' : 'block'} ${
                          absOffset === 1 ? 'hidden xs:block' : ''
                        }`}
                      >
                        <div className="relative">
                          {/* Celebratory +1 Gold Coin Burst Above Selected Character on Jump! */}
                          {isJumping && (
                            <div
                              key={`coin-${project.id}-${jumpPulse.count}`}
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-3 left-1/2 z-40 flex items-center gap-1 animate-mario-coin"
                            >
                              <PixelGoldCoin size={24} />
                              <span className="font-arcade text-2xl pixel-gold-title leading-none">
                                +1
                              </span>
                            </div>
                          )}

                          <button
                            type="button"
                            data-project-dock={project.id}
                            aria-pressed={isCenter}
                            aria-label={
                              isCenter
                                ? `Proyek terpilih: ${project.name}. Klik untuk lompat`
                                : `Pilih proyek ${project.name}`
                            }
                            onClick={() => triggerSelect(project.id, { withJump: true })}
                            onPointerMove={isCenter ? handleActiveCardPointerMove : undefined}
                            onPointerLeave={isCenter ? () => setTilt({ rx: 0, ry: 0 }) : undefined}
                            className={`relative w-[220px] sm:w-[250px] pixel-char-slot px-4 pt-5 pb-5 text-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047] ${
                              isCenter
                                ? 'pixel-char-slot-active text-white'
                                : 'bg-[#1E293B] text-white hover:bg-[#2B3D57]'
                            }`}
                          >
                            {/* Active 4-Point Pixel Sparkle Star */}
                            {isCenter && (
                              <span className="absolute -top-4 -right-3.5 z-30">
                                <PixelSparkleStar />
                              </span>
                            )}

                            {/* Top Player Slot Strip */}
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span
                                className="px-2 py-0.5 font-pixel text-xs border-2 border-[#0F172A] leading-none"
                                style={{
                                  backgroundColor: isCenter ? '#FDE047' : '#334155',
                                  color: isCenter ? '#0F172A' : '#E2E8F0',
                                }}
                              >
                                P{idx + 1} · {project.year}
                              </span>
                              <span className="font-pixel text-xs text-sky-200 truncate">
                                {isCenter ? 'SELECTED' : 'CLICK'}
                              </span>
                            </div>

                            {/* Full-Color Character Portrait Box: Joyful Mario Victory Jump */}
                            <div
                              key={isJumping ? `jump-${project.id}-${jumpPulse.count}` : `idle-${project.id}`}
                              className={`relative mx-auto w-28 h-28 sm:w-32 sm:h-32 border-[3px] border-[#0F172A] bg-white shadow-[4px_4px_0px_rgba(15,23,42,0.45)] flex items-center justify-center overflow-visible ${
                                isJumping ? 'animate-mario-jump' : ''
                              }`}
                            >
                              <img
                                src={project.icon}
                                alt={`Ikon ${project.name}`}
                                width={120}
                                height={120}
                                loading="lazy"
                                decoding="async"
                                className={`w-full h-full ${
                                  project.id === 'franz-kafka' || project.id === 'modul-ajar'
                                    ? 'object-cover'
                                    : 'object-contain p-3'
                                }`}
                              />

                              {isCenter && (
                                <span className="absolute -bottom-3 -right-3 z-20">
                                  <PixelCursorArrow />
                                </span>
                              )}
                            </div>

                            {/* Character Name & Role Tag */}
                            <span className="block font-arcade text-2xl sm:text-[1.65rem] leading-tight mt-4 text-white truncate">
                              {project.shortName}
                            </span>
                            <span className="block text-xs sm:text-sm text-sky-100 mt-1 truncate">
                              {project.typeLabel}
                            </span>

                            {/* Mini Authentic Tech Logo Trio Inside Character Card */}
                            <div className="mt-3.5 pt-2.5 border-t-2 border-white/20 flex items-center justify-center gap-2">
                              {project.stack.slice(0, 3).map((tech) => {
                                const src = getTechLogoSrc(tech)
                                return src ? (
                                  <span
                                    key={tech}
                                    title={tech}
                                    className="w-7 h-7 bg-white border-2 border-[#0F172A] flex items-center justify-center p-1"
                                  >
                                    <img
                                      src={src}
                                      alt=""
                                      aria-hidden="true"
                                      width={18}
                                      height={18}
                                      className="w-4 h-4 object-contain"
                                    />
                                  </span>
                                ) : null
                              })}
                            </div>
                          </button>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              {/* Compact Quick Roster Bar Directly Below 3D Stage */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 px-2">
                {filteredProjects.map((proj, i) => {
                  const active = i === activeIndex
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => triggerSelect(proj.id, { withJump: true })}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1 border-2 border-[#0F172A] font-pixel text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        active
                          ? 'bg-[#FDE047] text-[#0F172A] shadow-[3px_3px_0px_#0F172A] -translate-y-0.5'
                          : 'bg-[#0F172A]/85 text-white hover:bg-[#1E46C8]'
                      }`}
                    >
                      <span className="text-xs opacity-75">0{i + 1}</span>
                      <span>{proj.shortName}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* =================================================================
                2. ATTACHED RETRO GAME WINDOW DOSSIER (High Contrast AAA Readability)
               ================================================================= */}
            <div ref={briefingRef} className="pixel-window bg-[#FAF9F5] text-[#0F172A] overflow-hidden">
              {/* Retro Game OS Window Title Bar */}
              <div className="bg-[#1E46C8] text-white px-5 py-3.5 border-b-[3px] border-[#0F172A] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="px-2.5 py-0.5 bg-[#FDE047] text-[#0F172A] border-2 border-[#0F172A] font-pixel text-sm flex-none">
                    P{activeIndex + 1}/{filteredProjects.length}
                  </span>
                  <h3 className="font-arcade text-2xl sm:text-3xl text-white leading-none truncate">
                    {activeProject.name}
                  </h3>
                </div>

                <span className="font-pixel text-sm text-[#FEF08A] truncate">
                  {activeProject.displayDomain}
                </span>
              </div>

              <div className="p-5 sm:p-8 lg:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                  >
                    {/* LEFT (6 Cols): Real Live Website Screenshot Frame + Caption Below Frame */}
                    <div className="lg:col-span-6 flex flex-col gap-4">
                      <div className="bg-[#0F172A] border-[3px] border-[#0F172A] p-2.5 shadow-[5px_5px_0px_#0F172A]">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b-2 border-slate-700">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-2.5 h-2.5 bg-[#4ADE80] animate-led-blink flex-none" aria-hidden="true" />
                            <span className="font-pixel text-sm text-sky-200 truncate">
                              LIVE PREVIEW
                            </span>
                          </div>

                          <div
                            className="flex items-center gap-1.5"
                            role="group"
                            aria-label="Pilih cuplikan layar proyek"
                          >
                            {activeProject.previews.map((pv, i) => (
                              <button
                                key={pv.caption}
                                type="button"
                                onClick={() => setScreenIdx(i)}
                                aria-pressed={screenIdx === i}
                                className={`min-h-[44px] min-w-[54px] px-3 py-1 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                                  screenIdx === i
                                    ? 'bg-[#FDE047] text-[#0F172A] border-[#0F172A]'
                                    : 'bg-[#1E293B] text-slate-200 border-slate-500 hover:text-white'
                                }`}
                              >
                                CH-0{i + 1}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="relative w-full aspect-[16/10] bg-[#0B132B] border-2 border-slate-800 overflow-hidden">
                          <AnimatePresence mode="wait">
                            {activePreview && (
                              <motion.img
                                key={`${activeProject.id}-${screenIdx}`}
                                src={activePreview.src}
                                alt={activePreview.alt}
                                width={760}
                                height={475}
                                loading="lazy"
                                decoding="async"
                                initial={
                                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                                className="w-full h-full object-cover object-top block"
                              />
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Caption cleanly BELOW image frame so zero screenshot elements are covered */}
                        {activePreview && (
                          <div className="pt-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
                            <span className="font-pixel text-[#FEF08A] truncate">
                              {activePreview.caption}
                            </span>
                            <span className="font-pixel text-xs text-sky-300 flex-none">
                              TANGKAPAN LAYAR ASLI
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Primary External Links */}
                      <div className="flex flex-wrap items-center gap-3">
                        {activeProject.liveUrl && (
                          <a
                            href={safeExternalUrl(activeProject.liveUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pixel-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2 bg-[#1E46C8] text-white font-pixel text-base hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                          >
                            <Globe className="w-4 h-4" aria-hidden="true" />
                            <span>BUKA WEBSITE</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}

                        <a
                          href={safeExternalUrl(activeProject.repoUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pixel-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2 bg-[#FDE047] text-[#0F172A] font-pixel text-base hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                        >
                          <Code2 className="w-4 h-4" aria-hidden="true" />
                          <span>{activeProject.liveUrl ? 'REPOSITORI' : 'REPO & APK'}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* RIGHT (6 Cols): High-Contrast Readable Summary, Green Checks & Real Official Tech SVGs */}
                    <div className="lg:col-span-6 flex flex-col gap-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 bg-[#1E46C8] text-white border-2 border-[#0F172A] font-pixel text-sm">
                          {activeProject.typeLabel}
                        </span>
                        <span className="px-3 py-1 bg-[#FEF08A] text-[#0F172A] border-2 border-[#0F172A] font-pixel text-sm">
                          {activeProject.year}
                        </span>
                      </div>

                      <p className="text-base sm:text-[17px] text-[#0F172A] leading-relaxed">
                        {activeProject.tagline}
                      </p>

                      <p className="text-sm sm:text-[15px] text-neutral-800 leading-relaxed">
                        {activeProject.summary}
                      </p>

                      {/* Green Pixel Checkmark Highlights */}
                      <ul className="space-y-3 pt-4 border-t-2 border-[#0F172A]/15">
                        {activeProject.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0F172A] leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1 w-5 h-5 rounded-full bg-[#15803D] text-white border-2 border-[#0F172A] flex items-center justify-center flex-none"
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Official Non-Pixel Brand SVG Badges */}
                      <div className="pt-4 border-t-2 border-[#0F172A]/15">
                        <span className="block font-pixel text-sm text-[#1E46C8] mb-3">
                          TEKNOLOGI UTAMA
                        </span>
                        <div className="flex flex-wrap gap-2.5" aria-label="Teknologi proyek">
                          {activeProject.stack.map((tech) => {
                            const logoSrc = getTechLogoSrc(tech)
                            return (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-[#0F172A] border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] text-xs sm:text-sm"
                              >
                                {logoSrc && (
                                  <img
                                    src={logoSrc}
                                    alt=""
                                    aria-hidden="true"
                                    width={20}
                                    height={20}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-5 h-5 object-contain flex-none"
                                  />
                                )}
                                <span className="font-pixel text-sm leading-none">{tech}</span>
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mario Pixel Grass + Dirt + Underground Blue-Brick Wall Band (Reference Image 2!) */}
      <MarioGroundBrickStrip />
    </section>
  )
}
