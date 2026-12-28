import React, { useState, useRef, useMemo } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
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
import { safeExternalUrl } from '../utils/security'

const SPRING_SNAPPY = { type: 'spring', stiffness: 340, damping: 28, mass: 0.85 }
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

// Original pixel-art skyline/studio header strip that adapts tint to active project accent
function PixelProjectSkyline({ accentHex }) {
  return (
    <svg
      viewBox="0 0 180 18"
      className="hidden md:block h-4 w-44 pixelated flex-none"
      aria-hidden="true"
    >
      {/* Distant pixel clouds */}
      <rect x="12" y="3" width="12" height="2" fill="#CBD5E1" />
      <rect x="15" y="1" width="6" height="2" fill="#E2E8F0" />
      <rect x="122" y="2" width="14" height="2" fill="#CBD5E1" />
      <rect x="126" y="0" width="6" height="2" fill="#E2E8F0" />

      {/* Pixel city / studio silhouette blocks */}
      <rect x="0" y="12" width="14" height="6" fill="#334155" />
      <rect x="16" y="8" width="12" height="10" fill="#1E293B" />
      <rect x="19" y="10" width="2" height="2" fill={accentHex} />
      <rect x="23" y="10" width="2" height="2" fill="#FEF08A" />
      <rect x="19" y="14" width="2" height="2" fill="#93C5FD" />

      <rect x="32" y="11" width="16" height="7" fill="#334155" />
      <rect x="35" y="13" width="2" height="2" fill={accentHex} />
      <rect x="41" y="13" width="2" height="2" fill={accentHex} />

      <rect x="52" y="6" width="14" height="12" fill="#0F172A" />
      <rect x="57" y="3" width="2" height="3" fill={accentHex} />
      <rect x="55" y="9" width="2" height="2" fill="#FEF08A" />
      <rect x="60" y="9" width="2" height="2" fill={accentHex} />
      <rect x="55" y="13" width="2" height="2" fill={accentHex} />

      <rect x="70" y="10" width="18" height="8" fill="#1E293B" />
      <rect x="74" y="12" width="3" height="2" fill="#93C5FD" />
      <rect x="81" y="12" width="3" height="2" fill={accentHex} />

      <rect x="92" y="8" width="12" height="10" fill="#334155" />
      <rect x="95" y="10" width="2" height="2" fill="#FEF08A" />
      <rect x="99" y="13" width="2" height="2" fill={accentHex} />

      <rect x="108" y="11" width="18" height="7" fill="#1E293B" />
      <rect x="112" y="13" width="2" height="2" fill={accentHex} />
      <rect x="119" y="13" width="2" height="2" fill="#FEF08A" />

      <rect x="132" y="7" width="14" height="11" fill="#0F172A" />
      <rect x="135" y="10" width="2" height="2" fill={accentHex} />
      <rect x="140" y="10" width="2" height="2" fill="#93C5FD" />

      <rect x="150" y="12" width="30" height="6" fill="#334155" />
      <rect x="156" y="14" width="2" height="2" fill="#FEF08A" />
      <rect x="166" y="14" width="2" height="2" fill={accentHex} />
    </svg>
  )
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id)
  const [hoveredId, setHoveredId] = useState(null)

  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const dockRef = useRef(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return PROJECTS_DATA
    return PROJECTS_DATA.filter((project) => project.category === selectedCategory)
  }, [selectedCategory])

  const activeProject = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === activeId)
    return found || filteredProjects[0] || null
  }, [filteredProjects, activeId])

  const spotlightProject = useMemo(() => {
    if (hoveredId) {
      const hovered = filteredProjects.find((p) => p.id === hoveredId)
      if (hovered) return hovered
    }
    return activeProject
  }, [hoveredId, filteredProjects, activeProject])

  const activeIndex = activeProject
    ? filteredProjects.findIndex((p) => p.id === activeProject.id)
    : -1

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  })

  const rawLeftRotate = useTransform(smoothProgress, [0.05, 0.42, 0.85], [-2, -7, -4])
  const rawRightRotate = useTransform(smoothProgress, [0.05, 0.42, 0.85], [2, 6, 3])
  const rawLeftX = useTransform(smoothProgress, [0.05, 0.42, 0.85], [12, -16, -5])
  const rawRightX = useTransform(smoothProgress, [0.05, 0.42, 0.85], [-12, 16, 5])
  const rawDeckY = useTransform(smoothProgress, [0.05, 0.42, 0.85], [22, 0, -12])

  const leftRotate = prefersReducedMotion ? -4 : rawLeftRotate
  const rightRotate = prefersReducedMotion ? 4 : rawRightRotate
  const leftX = prefersReducedMotion ? 0 : rawLeftX
  const rightX = prefersReducedMotion ? 0 : rawRightX
  const deckY = prefersReducedMotion ? 0 : rawDeckY

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    setHoveredId(null)
    const nextList =
      categoryId === 'all'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === categoryId)
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
      setActiveId(nextList[0].id)
    }
  }

  const handleStep = (delta) => {
    if (filteredProjects.length <= 1 || activeIndex === -1) return
    const nextIdx = (activeIndex + delta + filteredProjects.length) % filteredProjects.length
    setActiveId(filteredProjects[nextIdx].id)
    setHoveredId(null)
  }

  const handleDockKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      const next = filteredProjects[(idx + 1) % filteredProjects.length]
      if (next) {
        setActiveId(next.id)
        const nextBtn = dockRef.current?.querySelector(`[data-project-dock="${next.id}"]`)
        nextBtn?.focus()
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const prev =
        filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]
      if (prev) {
        setActiveId(prev.id)
        const prevBtn = dockRef.current?.querySelector(`[data-project-dock="${prev.id}"]`)
        prevBtn?.focus()
      }
    }
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#FAF9F5] text-[#111827] relative py-16 sm:py-24 overflow-x-clip border-b-2 border-[#111827]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-2 border-[#111827]/12">
          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className="font-['Playfair_Display'] text-3xl xs:text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#111827] leading-[1.08]"
            >
              Selected Projects<span className="text-[#1D4ED8]">.</span>
            </h2>
            <p className="font-['Inter'] text-sm sm:text-base text-neutral-700 mt-3 leading-relaxed">
              Enam proyek web, aplikasi mobile, dan sistem informasi terbaru dari CV saya. Pilih
              kartrid proyek di bawah untuk membuka tangkapan layar asli dan rincian fiturnya.
            </p>
          </div>

          <a
            href="https://github.com/Sh1noaa"
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-white text-[#111827] hover:bg-[#111827] hover:text-white text-sm font-semibold self-start md:self-auto lg:mr-32 2xl:mr-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>GitHub Sh1noaa</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Category Tabs + Step Arrows */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Saring kategori proyek"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`min-h-[40px] px-3.5 py-2 border-2 text-xs sm:text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isSelected
                      ? 'bg-[#1D4ED8] text-white border-[#111827] shadow-[3px_3px_0px_#111827]'
                      : 'bg-white text-[#111827] border-[#111827]/25 hover:border-[#111827]'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {filteredProjects.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[11px] tabular-nums text-neutral-700 pr-1">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Proyek sebelumnya"
                className="w-11 h-11 bg-white border-2 border-[#111827] shadow-[2px_2px_0px_#111827] hover:bg-[#FEF08A] text-[#111827] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Proyek berikutnya"
                className="w-11 h-11 bg-white border-2 border-[#111827] shadow-[2px_2px_0px_#111827] hover:bg-[#FEF08A] text-[#111827] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Empty State (R-27) */}
        {!spotlightProject ? (
          <div role="status" className="mt-10 pixel-card bg-white p-10 text-center">
            <p className="font-['Inter'] text-sm text-neutral-700 mb-4">
              Belum ada proyek pada kategori yang dipilih.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#111827] text-white text-xs sm:text-sm font-semibold"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Tampilkan Semua Proyek</span>
            </button>
          </div>
        ) : (
          <div className="mt-8">
            {/* RETRO PIXEL BROWSER + CARTRIDGE DECK */}
            <div className="pixel-card bg-white overflow-hidden">
              {/* Retro Pixel Window Title Bar with Dynamic Accent Mini-Skyline */}
              <div className="bg-[#111827] text-white px-4 sm:px-6 py-3 flex items-center justify-between gap-3 border-b-2 border-[#111827]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5 flex-none" aria-hidden="true">
                    <span className="w-3 h-3 bg-[#E0532C] border border-white/25" />
                    <span className="w-3 h-3 bg-[#FBBF24] border border-white/25" />
                    <span className="w-3 h-3 bg-[#4ADE80] border border-white/25" />
                  </div>
                  <div className="px-2.5 py-1 bg-[#1E293B] border border-slate-600 font-mono text-[11px] text-sky-200 truncate">
                    {spotlightProject.displayDomain}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <PixelProjectSkyline accentHex={spotlightProject.accentHex} />
                  <span className="font-pixel text-[10px] text-amber-300 flex-none">
                    {spotlightProject.year}
                  </span>
                </div>
              </div>

              {/* Top Interactive Stage: Fanned Screenshots + 6-Cartridge Dock */}
              <div className="relative px-4 sm:px-8 lg:px-12 pt-8 sm:pt-11 pb-8 bg-[#F4F2EA] border-b-2 border-[#111827]">
                <motion.div
                  style={{ y: deckY }}
                  className="relative max-w-3xl mx-auto min-h-[210px] xs:min-h-[240px] sm:min-h-[300px] flex items-center justify-center mb-7 sm:mb-10"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={spotlightProject.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 16, scale: 0.96 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0, transition: { duration: 0.08 } }
                          : { opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.11 } }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.12 }
                          : { duration: 0.28, ease: EASE_OUT_EXPO }
                      }
                      className="relative w-full max-w-[600px] h-[200px] xs:h-[230px] sm:h-[285px] flex items-center justify-center"
                    >
                      {/* Back Left Tilted Pixel-Framed Preview */}
                      <motion.div
                        style={{ rotate: leftRotate, x: leftX }}
                        className="absolute left-1 xs:left-4 sm:left-6 top-4 sm:top-5 w-[58%] sm:w-[54%] aspect-[16/10.5] overflow-hidden bg-white border-2 border-[#111827] shadow-[5px_5px_0px_#111827] origin-bottom-right"
                      >
                        <img
                          src={spotlightProject.previews[0].src}
                          alt={spotlightProject.previews[0].alt}
                          width={640}
                          height={420}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 px-3 py-1.5 bg-[#111827]/90">
                          <span className="text-[10.5px] sm:text-xs font-medium text-white truncate block">
                            {spotlightProject.previews[0].caption}
                          </span>
                        </div>
                      </motion.div>

                      {/* Front Right Tilted Pixel-Framed Preview */}
                      <motion.div
                        style={{ rotate: rightRotate, x: rightX }}
                        className="absolute right-1 xs:right-4 sm:right-6 top-8 sm:top-9 w-[58%] sm:w-[54%] aspect-[16/10.5] overflow-hidden bg-white border-2 border-[#111827] shadow-[6px_6px_0px_#111827] z-10 origin-bottom-left"
                      >
                        <img
                          src={spotlightProject.previews[1].src}
                          alt={spotlightProject.previews[1].alt}
                          width={640}
                          height={420}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 px-3 py-1.5 bg-[#111827]/90">
                          <span className="text-[10.5px] sm:text-xs font-medium text-white truncate block">
                            {spotlightProject.previews[1].caption}
                          </span>
                        </div>
                      </motion.div>

                      {/* Floating Pixel Tag Chips */}
                      <motion.span
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          prefersReducedMotion ? { duration: 0.01 } : { ...SPRING_SNAPPY, delay: 0.05 }
                        }
                        className="hidden sm:inline-flex items-center px-3 py-1 bg-[#FEF08A] text-[#111827] border-2 border-[#111827] shadow-[3px_3px_0px_#111827] font-mono text-xs font-bold absolute -top-2 left-10 z-20"
                      >
                        {spotlightProject.floatingTags[0]}
                      </motion.span>

                      <motion.span
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          prefersReducedMotion ? { duration: 0.01 } : { ...SPRING_SNAPPY, delay: 0.09 }
                        }
                        className="hidden sm:inline-flex items-center px-3 py-1 bg-[#1D4ED8] text-white border-2 border-[#111827] shadow-[3px_3px_0px_#111827] font-mono text-xs font-bold absolute top-1 right-6 z-20"
                      >
                        {spotlightProject.floatingTags[1]}
                      </motion.span>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* 6-Project Cartridge Dock with Depth-of-Field Blur on Siblings */}
                <div
                  ref={dockRef}
                  role="tablist"
                  aria-label="Pilih proyek untuk melihat detail"
                  onMouseLeave={() => setHoveredId(null)}
                  className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-4 max-w-4xl mx-auto"
                >
                  {filteredProjects.map((project, idx) => {
                    const isFocused = spotlightProject.id === project.id
                    const isSelected = activeProject?.id === project.id
                    const isDimmedByHover = hoveredId !== null && hoveredId !== project.id

                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        data-project-dock={project.id}
                        aria-selected={isSelected}
                        onClick={() => {
                          setActiveId(project.id)
                          setHoveredId(null)
                        }}
                        onMouseEnter={() => setHoveredId(project.id)}
                        onFocus={() => setActiveId(project.id)}
                        onKeyDown={(e) => handleDockKeyDown(e, idx)}
                        className={`group relative flex flex-col items-center text-center p-2 border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          isSelected
                            ? 'bg-white border-[#111827] shadow-[3px_3px_0px_#111827]'
                            : 'bg-transparent border-transparent hover:border-[#111827]/30'
                        }`}
                      >
                        <motion.div
                          animate={
                            prefersReducedMotion
                              ? { opacity: isDimmedByHover ? 0.5 : 1 }
                              : {
                                  scale: isFocused ? 1.05 : isDimmedByHover ? 0.94 : 1,
                                  y: isFocused ? -3 : 0,
                                  opacity: isDimmedByHover ? 0.42 : isFocused ? 1 : 0.88,
                                  filter: isDimmedByHover ? 'blur(3.5px)' : 'blur(0px)',
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.12 }
                              : { duration: 0.24, ease: EASE_OUT_EXPO }
                          }
                          className="relative z-10 flex flex-col items-center w-full"
                        >
                          <div
                            className={`w-14 h-14 sm:w-16 sm:h-16 ${project.iconBg} border-2 overflow-hidden flex items-center justify-center ${
                              isFocused
                                ? 'border-[#111827] shadow-[3px_3px_0px_#111827]'
                                : 'border-[#111827]/30'
                            }`}
                          >
                            <img
                              src={project.icon}
                              alt={`Ikon ${project.name}`}
                              width={64}
                              height={64}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full ${
                                project.id === 'franz-kafka' || project.id === 'modul-ajar'
                                  ? 'object-cover'
                                  : 'object-contain p-1.5'
                              }`}
                            />
                          </div>

                          <span
                            className={`mt-2 text-[11px] sm:text-xs font-bold tracking-tight leading-tight line-clamp-1 ${
                              isFocused ? 'text-[#111827]' : 'text-neutral-700'
                            }`}
                          >
                            {project.shortName}
                          </span>
                          <span className="mt-0.5 font-pixel text-[9px] text-neutral-600">
                            {project.year}
                          </span>
                        </motion.div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Bottom Editorial Dossier */}
              <div className="p-5 xs:p-6 sm:p-8 lg:p-10 bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlightProject.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0, transition: { duration: 0.08 } }
                        : { opacity: 0, y: -6, transition: { duration: 0.1 } }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { duration: 0.22, ease: EASE_OUT_EXPO }
                    }
                    className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start"
                  >
                    <div className="lg:col-span-6 flex flex-col justify-between">
                      <div>
                        <h3 className="font-['Playfair_Display'] text-2xl xs:text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#111827] leading-tight">
                          {spotlightProject.name}
                        </h3>

                        <p className="font-mono text-xs text-[#1D4ED8] font-semibold mt-1.5">
                          {spotlightProject.typeLabel} · {spotlightProject.displayDomain}
                        </p>

                        <p className="font-['Inter'] text-sm sm:text-base font-semibold text-neutral-900 mt-3 leading-relaxed">
                          {spotlightProject.tagline}
                        </p>

                        <p className="font-['Inter'] text-sm text-neutral-700 mt-2.5 leading-relaxed">
                          {spotlightProject.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Teknologi proyek">
                          {spotlightProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 bg-[#FAF9F5] border border-[#111827]/25 font-mono text-[11px] font-semibold text-[#111827]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 pt-5 border-t-2 border-[#111827]/10 flex flex-wrap items-center gap-3">
                        {spotlightProject.liveUrl && (
                          <a
                            href={safeExternalUrl(spotlightProject.liveUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pixel-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2"
                          >
                            <Globe className="w-4 h-4" aria-hidden="true" />
                            <span>Buka Website</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}

                        <a
                          href={safeExternalUrl(spotlightProject.repoUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`pixel-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs sm:text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
                            spotlightProject.liveUrl
                              ? 'bg-[#FAF9F5] text-[#111827] hover:bg-[#FEF08A]'
                              : 'bg-[#111827] text-white hover:bg-[#1D4ED8]'
                          }`}
                        >
                          <Code2 className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {spotlightProject.liveUrl
                              ? 'Lihat Repositori'
                              : 'Lihat Repositori & APK'}
                          </span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-6 bg-[#FAF9F5] border-2 border-[#111827] shadow-[4px_4px_0px_rgba(17,24,39,0.12)] p-5 sm:p-6">
                      <h4 className="font-pixel text-[11px] text-[#111827] mb-4">
                        FITUR UTAMA TERPASANG
                      </h4>

                      <ul className="space-y-3">
                        {spotlightProject.highlights.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 w-5 h-5 bg-[#15803D] text-white border border-[#111827] flex items-center justify-center flex-none"
                            >
                              <Check className="w-3 h-3" />
                            </span>
                            <span className="font-['Inter'] text-xs sm:text-[13.5px] text-neutral-800 leading-relaxed">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
