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

const SPRING_SNAPPY = { type: 'spring', stiffness: 340, damping: 28, mass: 0.85 }
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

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

  // Keep active project synced if category filter hides the currently selected item
  const activeProject = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === activeId)
    return found || filteredProjects[0] || null
  }, [filteredProjects, activeId])

  // Which project is visually spotlighted in the fanned preview stage: hovered wins immediately, else selected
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

  // Scroll-driven choreography: fanning the tilted preview deck open as the section crosses viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  })

  const rawLeftRotate = useTransform(smoothProgress, [0.05, 0.42, 0.85], [-2, -9, -5])
  const rawRightRotate = useTransform(smoothProgress, [0.05, 0.42, 0.85], [2, 8, 4])
  const rawLeftX = useTransform(smoothProgress, [0.05, 0.42, 0.85], [14, -18, -6])
  const rawRightX = useTransform(smoothProgress, [0.05, 0.42, 0.85], [-14, 18, 6])
  const rawDeckY = useTransform(smoothProgress, [0.05, 0.42, 0.85], [26, 0, -14])

  const leftRotate = prefersReducedMotion ? -5 : rawLeftRotate
  const rightRotate = prefersReducedMotion ? 5 : rawRightRotate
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
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#F9F9F9] text-[#111111] relative py-16 sm:py-24 lg:py-28 overflow-x-clip selection:bg-[#111111] selection:text-[#F9F9F9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 relative z-10 w-full">
        {/* Section Header (No eyebrow kicker above H2 per Craft Floor) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-black/[0.08]">
          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className="font-['Playfair_Display'] text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#111111] leading-[1.06]"
            >
              Selected Projects<span className="text-neutral-400">.</span>
            </h2>
            <p className="font-['Inter'] text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
              Enam proyek web, aplikasi mobile, dan sistem informasi terbaru dari CV saya. Arahkan
              kursor atau pilih ikon di bawah untuk membuka sorotan antarmuka dan fitur aslinya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/Sh1noaa"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-neutral-300 bg-white hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors duration-200 text-sm font-medium text-neutral-900 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>GitHub Sh1noaa</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Saring kategori proyek"
            className="flex flex-wrap items-center gap-1.5"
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
                  className={`relative min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'text-white'
                      : 'text-neutral-700 hover:text-[#111111] bg-white border border-black/[0.08]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-category-pill"
                      transition={prefersReducedMotion ? { duration: 0.01 } : SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-[#111111] z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>

          {filteredProjects.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tabular-nums text-neutral-600 pr-1">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Proyek sebelumnya"
                className="w-11 h-11 rounded-full bg-white border border-black/10 hover:border-[#111111] text-neutral-800 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Proyek berikutnya"
                className="w-11 h-11 rounded-full bg-white border border-black/10 hover:border-[#111111] text-neutral-800 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Empty State Fallback (Antislop R-27) */}
        {!spotlightProject ? (
          <div
            role="status"
            className="mt-10 rounded-3xl bg-white border border-black/[0.08] p-10 text-center"
          >
            <p className="font-['Inter'] text-sm text-neutral-700 mb-4">
              Belum ada proyek pada kategori yang dipilih.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Tampilkan Semua Proyek</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 sm:mt-10">
            {/* =================================================================
                MP4-INSPIRED DEPTH-OF-FIELD SPOTLIGHT STAGE & SCROLL FAN-OUT DECK
               ================================================================= */}
            <div className="rounded-[28px] bg-white border border-black/[0.08] shadow-[0_14px_40px_-16px_rgba(17,17,17,0.08)] overflow-hidden">
              {/* Top Interactive Dock + Floating Fanned Preview Stage */}
              <div className="relative px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-8 bg-gradient-to-b from-[#FAF9F6] to-white border-b border-black/[0.06]">
                {/* Scroll-Linked Fanned Preview Deck */}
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
                          : { opacity: 0, y: 18, scale: 0.96 }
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
                      {/* Back Left Tilted Preview Card */}
                      <motion.div
                        style={{ rotate: leftRotate, x: leftX }}
                        className="absolute left-1 xs:left-4 sm:left-6 top-4 sm:top-5 w-[58%] sm:w-[54%] aspect-[16/10.5] rounded-2xl overflow-hidden bg-white border border-black/10 shadow-[0_18px_36px_-14px_rgba(17,17,17,0.18)] origin-bottom-right"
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
                        <div className="absolute inset-x-0 bottom-0 px-3 py-1.5 bg-gradient-to-t from-black/75 via-black/40 to-transparent">
                          <span className="text-[10.5px] sm:text-xs font-medium text-white truncate block">
                            {spotlightProject.previews[0].caption}
                          </span>
                        </div>
                      </motion.div>

                      {/* Front Right Tilted Preview Card */}
                      <motion.div
                        style={{ rotate: rightRotate, x: rightX }}
                        className="absolute right-1 xs:right-4 sm:right-6 top-8 sm:top-9 w-[58%] sm:w-[54%] aspect-[16/10.5] rounded-2xl overflow-hidden bg-white border border-black/10 shadow-[0_22px_44px_-14px_rgba(17,17,17,0.22)] z-10 origin-bottom-left"
                      >
                        <img
                          src={spotlightProject.previews[1].src}
                          alt={spotlightProject.previews[1].alt}
                          width={640}
                          height={420}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full ${
                            spotlightProject.previews[1].src.includes('icon')
                              ? 'object-contain p-6 bg-[#ECFDF5]'
                              : 'object-cover object-top'
                          }`}
                        />
                        <div className="absolute inset-x-0 bottom-0 px-3 py-1.5 bg-gradient-to-t from-black/75 via-black/40 to-transparent">
                          <span className="text-[10.5px] sm:text-xs font-medium text-white truncate block">
                            {spotlightProject.previews[1].caption}
                          </span>
                        </div>
                      </motion.div>

                      {/* Floating Contextual Feature Chips (Orbital MP4 Detail) */}
                      <motion.span
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={
                          prefersReducedMotion ? { duration: 0.01 } : { ...SPRING_SNAPPY, delay: 0.06 }
                        }
                        className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-white text-[#111111] border border-black/10 shadow-[0_10px_24px_-8px_rgba(17,17,17,0.16)] text-xs font-medium absolute -top-1 left-12 z-20"
                      >
                        {spotlightProject.floatingTags[0]}
                      </motion.span>

                      <motion.span
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={
                          prefersReducedMotion ? { duration: 0.01 } : { ...SPRING_SNAPPY, delay: 0.1 }
                        }
                        className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-[#111111] text-white shadow-[0_10px_24px_-8px_rgba(17,17,17,0.28)] text-xs font-medium absolute top-1 right-6 z-20"
                      >
                        {spotlightProject.floatingTags[1]}
                      </motion.span>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* Iconic 6-Project Spotlight Dock (Siblings Blur on Focus/Hover like MP4!) */}
                <div
                  ref={dockRef}
                  role="tablist"
                  aria-label="Pilih proyek untuk melihat detail"
                  onMouseLeave={() => setHoveredId(null)}
                  className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 max-w-4xl mx-auto"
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
                        className="group relative flex flex-col items-center text-center p-2 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                      >
                        {/* Active background pill behind selected item */}
                        {isSelected && (
                          <motion.span
                            layoutId="project-dock-active-bg"
                            transition={
                              prefersReducedMotion ? { duration: 0.01 } : SPRING_SNAPPY
                            }
                            className="absolute inset-0 rounded-2xl bg-black/[0.045] border border-black/[0.08]"
                            aria-hidden="true"
                          />
                        )}

                        {/* Inner animated tile (hover motion lives on child so pointer target never flickers!) */}
                        <motion.div
                          animate={
                            prefersReducedMotion
                              ? { opacity: isDimmedByHover ? 0.5 : 1 }
                              : {
                                  scale: isFocused ? 1.07 : isDimmedByHover ? 0.93 : 1,
                                  y: isFocused ? -4 : 0,
                                  opacity: isDimmedByHover ? 0.42 : isFocused ? 1 : 0.85,
                                  filter: isDimmedByHover ? 'blur(4px)' : 'blur(0px)',
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.12 }
                              : { duration: 0.28, ease: EASE_OUT_EXPO }
                          }
                          className="relative z-10 flex flex-col items-center w-full"
                        >
                          <div
                            className={`w-14 h-14 sm:w-[68px] sm:h-[68px] rounded-[20px] ${project.iconBg} border overflow-hidden flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(17,17,17,0.16)] transition-shadow duration-200 ${
                              isFocused
                                ? 'border-[#111111]/30 shadow-[0_14px_28px_-10px_rgba(17,17,17,0.26)]'
                                : 'border-black/10'
                            }`}
                          >
                            <img
                              src={project.icon}
                              alt={`Ikon ${project.name}`}
                              width={68}
                              height={68}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full ${
                                project.id === 'franz-kafka' || project.id === 'modul-ajar'
                                  ? 'object-cover'
                                  : 'object-contain p-2'
                              }`}
                            />
                          </div>

                          <span
                            className={`mt-2.5 text-[11px] sm:text-xs font-semibold tracking-tight leading-tight line-clamp-1 ${
                              isFocused ? 'text-[#111111]' : 'text-neutral-700'
                            }`}
                          >
                            {project.shortName}
                          </span>
                          <span className="mt-0.5 font-mono text-[10px] text-neutral-500">
                            {project.year}
                          </span>
                        </motion.div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Bottom Editorial Dossier for Active Project */}
              <div className="p-5 xs:p-6 sm:p-8 lg:p-11">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlightProject.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0, transition: { duration: 0.08 } }
                        : { opacity: 0, y: -6, transition: { duration: 0.11 } }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { duration: 0.24, ease: EASE_OUT_EXPO }
                    }
                    className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start"
                  >
                    {/* Left: Identity, Description, Tech Stack, Actions */}
                    <div className="lg:col-span-6 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${spotlightProject.accentSoft}`}
                          >
                            {spotlightProject.typeLabel}
                          </span>
                          <span className="font-mono text-xs text-neutral-600">
                            {spotlightProject.displayDomain}
                          </span>
                        </div>

                        <h3 className="font-['Playfair_Display'] text-2xl xs:text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#111111] leading-tight">
                          {spotlightProject.name}
                        </h3>

                        <p className="font-['Inter'] text-sm sm:text-base font-medium text-neutral-800 mt-2.5 leading-relaxed">
                          {spotlightProject.tagline}
                        </p>

                        <p className="font-['Inter'] text-sm text-neutral-600 mt-3 leading-relaxed">
                          {spotlightProject.summary}
                        </p>

                        {/* Tech Stack */}
                        <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Teknologi yang digunakan">
                          {spotlightProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-[#F9F9F9] border border-black/[0.08] font-mono text-[11px] font-medium text-neutral-800"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Real Working Actions */}
                      <div className="mt-7 pt-5 border-t border-black/[0.07] flex flex-wrap items-center gap-3">
                        {spotlightProject.liveUrl && (
                          <a
                            href={spotlightProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium hover:bg-neutral-800 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                          >
                            <Globe className="w-4 h-4" aria-hidden="true" />
                            <span>Buka Website</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}

                        <a
                          href={spotlightProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 ${
                            spotlightProject.liveUrl
                              ? 'border border-neutral-300 bg-white text-neutral-900 hover:bg-[#111111] hover:text-white hover:border-[#111111]'
                              : 'bg-[#111111] text-white hover:bg-neutral-800'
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

                    {/* Right: Verified Live Features Breakdown */}
                    <div className="lg:col-span-6 rounded-2xl bg-[#FAF9F6] border border-black/[0.07] p-5 sm:p-6">
                      <h4 className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-4">
                        Fitur Utama yang Terpasang di Proyek
                      </h4>

                      <ul className="space-y-3">
                        {spotlightProject.highlights.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 w-5 h-5 rounded-full bg-white border border-black/10 flex items-center justify-center flex-none text-[#111111]"
                            >
                              <Check className="w-3 h-3" />
                            </span>
                            <span className="font-['Inter'] text-xs sm:text-[13.5px] text-neutral-700 leading-relaxed">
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
