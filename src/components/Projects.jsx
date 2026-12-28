import React, { useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  Check,
  RotateCcw,
} from 'lucide-react'
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '../data/projects'
import { getTechLogoSrc } from '../data/techLogos'
import { safeExternalUrl } from '../utils/security'
import { PixelReveal, StaggerGroup, StaggerItem } from './PixelMotion'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

// Crisp 8-bit Pixel Gold Coin (HUD rack + Mario jump burst)
function PixelGoldCoin({ lit = true, size = 24, className = '' }) {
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
      {/* Coin fill */}
      <rect x="4" y="2" width="4" height="8" fill={lit ? '#F59E0B' : '#64748B'} />
      <rect x="2" y="3" width="8" height="6" fill={lit ? '#FBBF24' : '#94A3B8'} />
      {/* Shine & inner slot */}
      <rect x="3" y="3" width="2" height="2" fill={lit ? '#FEF9C3' : '#CBD5E1'} />
      <rect x="5" y="4" width="2" height="4" fill={lit ? '#D97706' : '#475569'} />
      <rect x="5" y="4" width="1" height="3" fill={lit ? '#FEF08A' : '#CBD5E1'} />
    </svg>
  )
}

// 4-Point Pixel Sparkle Star perched on top-right corner of character cards (Reference)
function PixelSparkleStar({ active = false }) {
  return (
    <svg
      width={active ? 28 : 20}
      height={active ? 28 : 20}
      viewBox="0 0 11 11"
      className="pixelated pointer-events-none select-none"
      aria-hidden="true"
    >
      <rect x="5" y="0" width="1" height="11" fill="#0F172A" />
      <rect x="0" y="5" width="11" height="1" fill="#0F172A" />
      <rect x="4" y="2" width="3" height="7" fill="#0F172A" />
      <rect x="2" y="4" width="7" height="3" fill="#0F172A" />
      <rect x="5" y="1" width="1" height="9" fill={active ? '#FDE047' : '#CA8A04'} />
      <rect x="1" y="5" width="9" height="1" fill={active ? '#FDE047' : '#CA8A04'} />
      <rect x="4" y="4" width="3" height="3" fill={active ? '#FFFBEB' : '#FDE047'} />
    </svg>
  )
}

// Retro White Pixel Cursor Pointer overlapping active character portrait (Reference)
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

// Pixel Padlock overlaid on unvisited standby character slots (Reference)
function PixelPadlock() {
  return (
    <svg
      width="32"
      height="36"
      viewBox="0 0 12 14"
      className="pixelated pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Shackle */}
      <rect x="4" y="0" width="4" height="1" fill="#0F172A" />
      <rect x="3" y="1" width="1" height="5" fill="#0F172A" />
      <rect x="8" y="1" width="1" height="5" fill="#0F172A" />
      <rect x="4" y="1" width="4" height="1" fill="#CBD5E1" />
      <rect x="4" y="2" width="1" height="4" fill="#E2E8F0" />
      <rect x="7" y="2" width="1" height="4" fill="#94A3B8" />
      {/* Body */}
      <rect x="1" y="5" width="10" height="8" fill="#0F172A" />
      <rect x="2" y="6" width="8" height="6" fill="#94A3B8" />
      <rect x="2" y="6" width="8" height="2" fill="#CBD5E1" />
      <rect x="2" y="10" width="8" height="2" fill="#64748B" />
      {/* Keyhole */}
      <rect x="5" y="7" width="2" height="2" fill="#0F172A" />
      <rect x="5" y="9" width="2" height="2" fill="#1E293B" />
    </svg>
  )
}

// Pixel Sky Clouds + Lush Top-Right Pixel Tree Canopy Backdrop (Reference Render & Wear)
function PixelStageBackdrop() {
  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Top-Left Pixel Clouds */}
      <svg
        viewBox="0 0 260 96"
        className="absolute top-6 left-2 sm:left-8 w-44 sm:w-64 h-auto opacity-85 pixelated"
      >
        <rect x="24" y="34" width="110" height="24" fill="#FFFFFF" />
        <rect x="42" y="20" width="66" height="18" fill="#FFFFFF" />
        <rect x="58" y="12" width="34" height="10" fill="#FFFFFF" />
        <rect x="14" y="46" width="132" height="14" fill="#E0F2FE" />
        <rect x="164" y="26" width="68" height="18" fill="#FFFFFF" />
        <rect x="178" y="16" width="38" height="12" fill="#FFFFFF" />
        <rect x="158" y="36" width="80" height="10" fill="#E0F2FE" />
      </svg>

      {/* Top-Right Pixel Tree Canopy Accent */}
      <svg
        viewBox="0 0 200 220"
        className="hidden md:block absolute top-14 -right-6 lg:right-0 w-44 lg:w-56 h-auto opacity-80 pixelated"
      >
        <rect x="136" y="132" width="28" height="88" fill="#78350F" />
        <rect x="144" y="132" width="8" height="88" fill="#92400E" />
        <rect x="64" y="36" width="136" height="108" fill="#166534" />
        <rect x="80" y="18" width="112" height="96" fill="#22C55E" />
        <rect x="46" y="54" width="128" height="72" fill="#15803D" />
        <rect x="92" y="26" width="64" height="36" fill="#86EFAC" />
        <rect x="62" y="64" width="44" height="24" fill="#4ADE80" />
        <rect x="128" y="72" width="52" height="28" fill="#4ADE80" />
      </svg>
    </div>
  )
}

// Grounded Pixel Grass + Soil Strip at the Foot of the Stage (Reference)
function PixelGrassFooterStrip() {
  return (
    <div className="w-full overflow-hidden leading-none select-none" aria-hidden="true">
      <svg
        viewBox="0 0 640 36"
        preserveAspectRatio="none"
        className="w-full h-9 sm:h-11 block pixelated"
      >
        <rect x="0" y="0" width="640" height="36" fill="#8B5A2B" />
        {/* Textured Pixel Soil */}
        <rect x="20" y="20" width="12" height="6" fill="#6F451F" />
        <rect x="96" y="24" width="16" height="6" fill="#6F451F" />
        <rect x="188" y="18" width="12" height="6" fill="#A16A38" />
        <rect x="274" y="22" width="18" height="6" fill="#6F451F" />
        <rect x="380" y="20" width="14" height="6" fill="#A16A38" />
        <rect x="476" y="24" width="16" height="6" fill="#6F451F" />
        <rect x="572" y="18" width="14" height="6" fill="#A16A38" />
        {/* Lush Layered Pixel Grass Cap */}
        <rect x="0" y="0" width="640" height="12" fill="#4D9E3F" />
        <rect x="0" y="0" width="640" height="5" fill="#7AC943" />
        {/* Overhanging Grass Teeth */}
        {Array.from({ length: 32 }).map((_, i) => (
          <rect
            key={i}
            x={i * 20}
            y="12"
            width={i % 2 === 0 ? 12 : 8}
            height={i % 3 === 0 ? 8 : 5}
            fill={i % 2 === 0 ? '#3E8A2C' : '#4D9E3F'}
          />
        ))}
      </svg>
    </div>
  )
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id)
  const [screenIdx, setScreenIdx] = useState(0)
  const [unlockedIds, setUnlockedIds] = useState(() => new Set([PROJECTS_DATA[0].id]))
  const [jumpPulse, setJumpPulse] = useState({ id: PROJECTS_DATA[0].id, count: 0 })

  const prefersReducedMotion = useReducedMotion()
  const shelfRef = useRef(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return PROJECTS_DATA
    return PROJECTS_DATA.filter((project) => project.category === selectedCategory)
  }, [selectedCategory])

  const activeProject = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === activeId)
    return found || filteredProjects[0] || null
  }, [filteredProjects, activeId])

  const activeIndex = activeProject
    ? filteredProjects.findIndex((p) => p.id === activeProject.id)
    : -1

  const selectProject = (id) => {
    setActiveId(id)
    setScreenIdx(0)
    setUnlockedIds((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
    setJumpPulse((prev) => ({ id, count: prev.count + 1 }))
  }

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    const nextList =
      categoryId === 'all'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === categoryId)
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
      selectProject(nextList[0].id)
    }
  }

  const handleStep = (delta) => {
    if (filteredProjects.length <= 1 || activeIndex === -1) return
    const nextIdx = (activeIndex + delta + filteredProjects.length) % filteredProjects.length
    selectProject(filteredProjects[nextIdx].id)
  }

  const handleCardKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      const next = filteredProjects[(idx + 1) % filteredProjects.length]
      if (next) {
        selectProject(next.id)
        shelfRef.current?.querySelector(`[data-project-dock="${next.id}"]`)?.focus()
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const prev =
        filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]
      if (prev) {
        selectProject(prev.id)
        shelfRef.current?.querySelector(`[data-project-dock="${prev.id}"]`)?.focus()
      }
    }
  }

  const activePreview = activeProject
    ? activeProject.previews[screenIdx % activeProject.previews.length]
    : null

  const unlockedCount = unlockedIds.size
  const progressPct = Math.round((unlockedCount / PROJECTS_DATA.length) * 100)

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-gradient-to-b from-[#CFEBFF] via-[#BBE2FF] to-[#DDF1FF] text-[#0F172A] relative pt-20 sm:pt-28 overflow-x-clip"
    >
      <PixelStageBackdrop />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10 w-full pb-16 sm:pb-24">
        {/* TOP GAME HUD HEADER: Gold Outlined Title + Green Progress Meter & 6 Pixel Coins */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <PixelReveal variant="pop">
              <h2
                id="projects-heading"
                className="font-arcade text-4xl xs:text-5xl sm:text-6xl pixel-gold-title leading-none"
              >
                PILIH PROYEK
              </h2>
            </PixelReveal>

            <PixelReveal variant="up" delay={0.08}>
              <p className="text-sm sm:text-base text-[#0F172A] mt-4 leading-relaxed">
                Klik karakter proyek di bawah untuk membukanya dan melihat cuplikan website asli,
                fitur utama, serta teknologi yang dipakai.
              </p>
            </PixelReveal>
          </div>

          {/* Right RPG Progress Meter + 6 Unlockable Gold Coins (Reference HUD) */}
          <PixelReveal variant="right" delay={0.1} className="flex flex-col items-start md:items-end gap-2.5 flex-none">
            <div className="w-60 sm:w-64 bg-[#0F172A] p-1 border-[3px] border-[#0F172A] shadow-[4px_4px_0px_rgba(15,23,42,0.35)]">
              <div className="relative h-7 bg-[#1E293B] overflow-hidden flex items-center justify-center">
                <div
                  style={{ width: `${progressPct}%` }}
                  className="absolute inset-y-0 left-0 bg-[#15803D] transition-all duration-300"
                />
                <span className="relative z-10 font-pixel text-sm text-white tracking-wider">
                  TERBUKA {unlockedCount}/{PROJECTS_DATA.length}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5" aria-label={`${unlockedCount} dari 6 koin proyek terbuka`}>
              {PROJECTS_DATA.map((proj) => {
                const isLit = unlockedIds.has(proj.id)
                const justBounced = jumpPulse.id === proj.id && jumpPulse.count > 0
                return (
                  <span
                    key={`${proj.id}-${justBounced ? jumpPulse.count : 0}`}
                    className={justBounced && !prefersReducedMotion ? 'animate-hud-coin inline-flex' : 'inline-flex'}
                    title={proj.shortName}
                  >
                    <PixelGoldCoin lit={isLit} size={24} />
                  </span>
                )
              })}
            </div>
          </PixelReveal>
        </div>

        {/* CATEGORY TABS + GITHUB LINK */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <StaggerGroup
            stagger={0.05}
            className="flex flex-wrap items-center gap-2.5"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              return (
                <StaggerItem key={cat.id} variant="left">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`min-h-[44px] px-4 py-1.5 border-[3px] border-[#0F172A] font-pixel text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isSelected
                        ? 'bg-[#1E46C8] text-white shadow-[4px_4px_0px_#0F172A]'
                        : 'bg-white text-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:bg-[#FEF08A]'
                    }`}
                  >
                    {cat.label}
                  </button>
                </StaggerItem>
              )
            })}
          </StaggerGroup>

          <a
            href="https://github.com/Sh1noaa"
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#0F172A] text-white hover:bg-[#1E46C8] font-pixel text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>GITHUB SH1NOAA</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* EMPTY STATE */}
        {!activeProject ? (
          <div role="status" className="pixel-window bg-white p-10 text-center">
            <p className="text-base text-[#0F172A] mb-4">
              Belum ada proyek pada kategori ini.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-[#0F172A] text-white font-pixel text-base"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>TAMPILKAN SEMUA</span>
            </button>
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-14">
            {/* ============================================================
                1. SELECT-YOUR-CHARACTER HORIZONTAL PIXEL ROSTER + MARIO JUMP
               ============================================================ */}
            <div
              ref={shelfRef}
              role="tablist"
              aria-label="Pilih karakter proyek"
              className="pt-8"
            >
              <StaggerGroup
                stagger={0.06}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 items-end"
              >
                {filteredProjects.map((project, idx) => {
                  const isSelected = activeProject.id === project.id
                  const isUnlocked = unlockedIds.has(project.id)
                  const isJumping =
                    jumpPulse.id === project.id && jumpPulse.count > 0 && !prefersReducedMotion

                  return (
                    <StaggerItem key={project.id} variant="drop">
                      <div className="relative pt-2">
                        {/* Celebratory Pixel Gold Coin + +1 Popping Out Above on Click! */}
                        {isJumping && (
                          <div
                            key={`coin-${project.id}-${jumpPulse.count}`}
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-2 left-1/2 z-30 flex items-center gap-1 animate-mario-coin"
                          >
                            <PixelGoldCoin lit size={22} />
                            <span className="font-arcade text-lg text-[#FDE047] pixel-gold-title leading-none">
                              +1
                            </span>
                          </div>
                        )}

                        <button
                          type="button"
                          role="tab"
                          data-project-dock={project.id}
                          aria-selected={isSelected}
                          onClick={() => selectProject(project.id)}
                          onKeyDown={(e) => handleCardKeyDown(e, idx)}
                          className={`group w-full pixel-char-slot px-3 pt-4 pb-3.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047] ${
                            isSelected
                              ? 'pixel-char-slot-active text-white -translate-y-2.5 sm:-translate-y-3'
                              : 'pixel-char-slot-locked text-white/95 hover:-translate-y-1.5 hover:bg-[#495E78]'
                          }`}
                        >
                          {/* Top-Right Pixel Sparkle Star */}
                          <span
                            className={`absolute -top-3.5 -right-3 z-20 transition-transform ${
                              isSelected ? 'scale-110' : 'opacity-80 group-hover:scale-105'
                            }`}
                          >
                            <PixelSparkleStar active={isSelected || isUnlocked} />
                          </span>

                          {/* Character Portrait Box: fires Mario Victory Jump on click */}
                          <div
                            key={isJumping ? `jump-${project.id}-${jumpPulse.count}` : `idle-${project.id}`}
                            className={`relative mx-auto w-20 h-20 sm:w-22 sm:h-22 border-[3px] border-[#0F172A] ${
                              isSelected ? 'bg-white' : 'bg-[#2B394B]'
                            } flex items-center justify-center overflow-visible ${
                              isJumping ? 'animate-mario-jump' : ''
                            }`}
                          >
                            <img
                              src={project.icon}
                              alt={`Ikon ${project.name}`}
                              width={80}
                              height={80}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full transition-all duration-200 ${
                                project.id === 'franz-kafka' || project.id === 'modul-ajar'
                                  ? 'object-cover'
                                  : 'object-contain p-2'
                              } ${!isSelected && !isUnlocked ? 'opacity-30 grayscale' : 'opacity-100'}`}
                            />

                            {/* Pixel Padlock on Locked Unvisited Slots */}
                            {!isSelected && !isUnlocked && (
                              <span className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/35">
                                <PixelPadlock />
                              </span>
                            )}

                            {/* Pixel White Cursor Pointer on Active Character Portrait (Reference!) */}
                            {isSelected && (
                              <span className="absolute -bottom-3 -right-2.5 z-20">
                                <PixelCursorArrow />
                              </span>
                            )}
                          </div>

                          {/* Card Name & Status */}
                          <span className="block font-arcade text-xl sm:text-[1.35rem] leading-tight mt-4 truncate text-white">
                            {project.shortName}
                          </span>
                          <span
                            className={`inline-block mt-1.5 px-2 py-0.5 font-pixel text-xs leading-none border border-[#0F172A] ${
                              isSelected
                                ? 'bg-[#FDE047] text-[#0F172A]'
                                : isUnlocked
                                  ? 'bg-[#0F172A]/55 text-[#FEF08A]'
                                  : 'bg-[#0F172A]/60 text-slate-200'
                            }`}
                          >
                            {isSelected ? 'DIPILIH' : isUnlocked ? 'TERBUKA' : 'KLIK BUKA'}
                          </span>
                        </button>
                      </div>
                    </StaggerItem>
                  )
                })}
              </StaggerGroup>
            </div>

            {/* ============================================================
                2. ROYAL COBALT BRIEFING PANEL (Reference "Submission Guidelines")
               ============================================================ */}
            <PixelReveal variant="up" className="relative pt-5">
              {/* Sunlit Gold Outlined Heading Straddling Top Border of Cobalt Panel */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 -mb-5">
                <h3 className="font-arcade text-3xl sm:text-4xl md:text-[2.65rem] pixel-gold-title leading-none">
                  {activeProject.name}
                </h3>

                {filteredProjects.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Proyek sebelumnya"
                      className="pixel-btn w-11 h-11 bg-[#FEF08A] hover:bg-white text-[#0F172A] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Proyek berikutnya"
                      className="pixel-btn w-11 h-11 bg-[#FEF08A] hover:bg-white text-[#0F172A] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div className="pixel-cobalt-panel text-white pt-10 pb-7 px-5 sm:px-8 lg:px-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                  >
                    {/* LEFT (6 Cols): Live Website Screenshot Frame + Channel Toggle + Actions */}
                    <div className="lg:col-span-6 flex flex-col gap-4">
                      <div className="bg-[#0F172A] border-[3px] border-[#0F172A] p-2.5 shadow-[5px_5px_0px_rgba(15,23,42,0.55)]">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b-2 border-slate-700">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-2.5 h-2.5 bg-[#4ADE80] animate-led-blink flex-none"
                              aria-hidden="true"
                            />
                            <span className="font-pixel text-sm text-sky-200 truncate">
                              {activeProject.displayDomain}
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
                                className={`min-h-[38px] px-3 py-1 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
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
                              <motion.div
                                key={`${activeProject.id}-${screenIdx}`}
                                initial={
                                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                                className="w-full h-full relative"
                              >
                                <img
                                  src={activePreview.src}
                                  alt={activePreview.alt}
                                  width={760}
                                  height={475}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover object-top"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-[#0F172A]/92 border-t-2 border-slate-700 px-3.5 py-2 flex items-center justify-between gap-2">
                                  <span className="font-pixel text-sm text-[#FEF08A] truncate">
                                    {activePreview.caption}
                                  </span>
                                  <span className="font-pixel text-xs text-sky-300 flex-none">
                                    LIVE SHOT
                                  </span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Primary External Links */}
                      <div className="flex flex-wrap items-center gap-3">
                        {activeProject.liveUrl && (
                          <a
                            href={safeExternalUrl(activeProject.liveUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pixel-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2 bg-[#FDE047] text-[#0F172A] font-pixel text-base hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                          className="pixel-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2 bg-white text-[#0F172A] font-pixel text-base hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <Code2 className="w-4 h-4" aria-hidden="true" />
                          <span>{activeProject.liveUrl ? 'REPOSITORI' : 'REPO & APK'}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* RIGHT (6 Cols): Summary, Green Pixel Checkmark Highlights & Authentic Official Tech Logos */}
                    <div className="lg:col-span-6 flex flex-col gap-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 bg-[#FDE047] text-[#0F172A] border-2 border-[#0F172A] font-pixel text-sm">
                          {activeProject.typeLabel}
                        </span>
                        <span className="px-3 py-1 bg-[#0F172A] text-[#FEF08A] border-2 border-sky-300/40 font-pixel text-sm">
                          {activeProject.year}
                        </span>
                      </div>

                      <p className="text-base sm:text-[17px] text-[#FEF9C3] leading-relaxed">
                        {activeProject.tagline}
                      </p>

                      <p className="text-sm sm:text-[15px] text-white/95 leading-relaxed">
                        {activeProject.summary}
                      </p>

                      {/* Green Pixel Checkmark List (Direct Homage to Reference Submission Guidelines) */}
                      <ul className="space-y-3 pt-4 border-t-2 border-white/20">
                        {activeProject.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm sm:text-[15px] text-white leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1 w-5 h-5 rounded-full bg-[#4ADE80] text-[#0F172A] border-2 border-[#0F172A] flex items-center justify-center flex-none"
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Official Authentic Non-Pixel Brand SVG Badges */}
                      <div className="pt-4 border-t-2 border-white/20">
                        <span className="block font-pixel text-sm text-[#FEF08A] mb-3">
                          TEKNOLOGI UTAMA
                        </span>
                        <div className="flex flex-wrap gap-2.5" aria-label="Teknologi proyek">
                          {activeProject.stack.map((tech) => {
                            const logoSrc = getTechLogoSrc(tech)
                            return (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-[#0F172A] border-2 border-[#0F172A] shadow-[3px_3px_0px_rgba(15,23,42,0.45)] text-xs sm:text-sm"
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
            </PixelReveal>
          </div>
        )}
      </div>

      {/* Grounded Pixel Grass & Soil Terrain Band */}
      <PixelGrassFooterStrip />
    </section>
  )
}
