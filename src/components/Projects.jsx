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

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id)
  const [screenIdx, setScreenIdx] = useState(0)

  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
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

  // Smooth scroll-linked console rise into viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 24%'],
  })
  const smoothProg = useSpring(scrollYProgress, { stiffness: 135, damping: 24, mass: 0.4 })
  const consoleY = useTransform(smoothProg, [0, 1], [44, 0])

  const selectProject = (id) => {
    setActiveId(id)
    setScreenIdx(0)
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

  const handleCartKeyDown = (e, idx) => {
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

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#FAF9F5] text-[#111827] relative py-16 sm:py-24 overflow-x-clip border-b-4 border-[#111827]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b-[3px] border-[#111827]/15">
          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className="font-arcade text-xl xs:text-2xl sm:text-3xl text-[#111827] leading-snug"
            >
              ARCADE CARTRIDGES
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 mt-2.5 leading-relaxed">
              Pilih salah satu dari 6 kartrid proyek terbaru saya untuk dimasukkan ke konsol dan
              meninjau tangkapan layar asli beserta fiturnya.
            </p>
          </div>

          <a
            href="https://github.com/Sh1noaa"
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#111827] text-white hover:bg-[#1D4ED8] font-pixel text-[11px] self-start md:self-auto lg:mr-32 2xl:mr-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>GITHUB SH1NOAA</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Tabs + D-Pad Counter */}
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
                  className={`min-h-[42px] px-3.5 py-1.5 border-[3px] font-pixel text-[10.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isSelected
                      ? 'bg-[#1D4ED8] text-white border-[#111827] shadow-[3px_3px_0px_#111827]'
                      : 'bg-white text-[#111827] border-[#111827] hover:bg-[#FEF08A]'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {filteredProjects.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[11px] tabular-nums text-[#111827] pr-1">
                CART {String(activeIndex + 1).padStart(2, '0')}/
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Kartrid proyek sebelumnya"
                className="pixel-btn w-11 h-11 bg-white hover:bg-[#FEF08A] text-[#111827] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Kartrid proyek berikutnya"
                className="pixel-btn w-11 h-11 bg-white hover:bg-[#FEF08A] text-[#111827] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Empty State (R-27) */}
        {!activeProject ? (
          <div role="status" className="mt-8 pixel-window bg-white p-10 text-center">
            <p className="text-sm text-neutral-700 mb-4">
              Belum ada kartrid proyek pada kategori ini.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#111827] text-white font-pixel text-xs"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>TAMPILKAN SEMUA</span>
            </button>
          </div>
        ) : (
          <motion.div
            style={prefersReducedMotion ? undefined : { y: consoleY }}
            className="mt-8 space-y-6 will-change-transform"
          >
            {/* 1. COLLECTIBLE PIXEL GAME CARTRIDGE SHELF */}
            <div
              ref={shelfRef}
              role="tablist"
              aria-label="Pilih kartrid proyek"
              className="grid grid-cols-2 xs:grid-cols-3 lg:grid-cols-6 gap-3"
            >
              {filteredProjects.map((project, idx) => {
                const isSelected = activeProject.id === project.id
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    data-project-dock={project.id}
                    aria-selected={isSelected}
                    onClick={() => selectProject(project.id)}
                    onKeyDown={(e) => handleCartKeyDown(e, idx)}
                    className={`group text-left border-[3px] border-[#111827] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isSelected
                        ? 'bg-[#FEF08A] shadow-[5px_5px_0px_#111827] -translate-y-1.5'
                        : 'bg-[#E5E2D7] shadow-[3px_3px_0px_#111827] hover:-translate-y-0.5 hover:bg-white'
                    }`}
                  >
                    {/* Cartridge Top Plastic Grip Ridges */}
                    <div
                      aria-hidden="true"
                      className="h-3 border-b-2 border-[#111827] flex items-center justify-between px-2"
                      style={{ backgroundColor: project.accentHex }}
                    >
                      <span className="w-6 h-1 bg-white/55" />
                      <span className="w-3 h-1 bg-black/35" />
                    </div>

                    {/* Cartridge Label Sticker */}
                    <div className="p-2.5 flex items-center gap-2.5">
                      <div
                        className={`w-10 h-10 ${project.iconBg} border-2 border-[#111827] overflow-hidden flex items-center justify-center flex-none`}
                      >
                        <img
                          src={project.icon}
                          alt={`Ikon ${project.name}`}
                          width={40}
                          height={40}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full ${
                            project.id === 'franz-kafka' || project.id === 'modul-ajar'
                              ? 'object-cover'
                              : 'object-contain p-1'
                          }`}
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="block font-pixel text-[10px] text-[#111827] truncate">
                          {project.shortName}
                        </span>
                        <span className="block font-pixel text-[8.5px] text-neutral-700 mt-0.5">
                          {isSelected ? '▶ LOADED' : project.year}
                        </span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* 2. RETRO PIXEL ARCADE CONSOLE + CARTRIDGE MANUAL DOSSIER */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* LEFT (7 Cols): Chunky Retro Console Monitor */}
              <div className="lg:col-span-7 pixel-window-dark bg-[#1E293B] p-4 sm:p-5 flex flex-col justify-between">
                {/* Top Console Bezel */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-slate-700">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 bg-[#4ADE80] animate-led-blink flex-none" aria-hidden="true" />
                    <span className="font-pixel text-[10px] text-sky-200 truncate">
                      {activeProject.displayDomain}
                    </span>
                  </div>

                  {/* Screen Channel Switcher (CH-1 / CH-2) */}
                  <div className="flex items-center gap-1.5" role="group" aria-label="Pilih tampilan layar proyek">
                    {activeProject.previews.map((pv, i) => (
                      <button
                        key={pv.caption}
                        type="button"
                        onClick={() => setScreenIdx(i)}
                        aria-pressed={screenIdx === i}
                        className={`min-h-[34px] px-2.5 py-1 border-2 font-pixel text-[9.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          screenIdx === i
                            ? 'bg-[#FEF08A] text-[#111827] border-[#111827]'
                            : 'bg-[#0F172A] text-slate-300 border-slate-600 hover:text-white'
                        }`}
                      >
                        CH-0{i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Live Screenshot Viewport */}
                <div className="relative w-full aspect-[16/10] bg-[#0B132B] border-[3px] border-[#020617] overflow-hidden">
                  <AnimatePresence mode="wait">
                    {activePreview && (
                      <motion.div
                        key={`${activeProject.id}-${screenIdx}`}
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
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
                        <div className="absolute inset-x-0 bottom-0 bg-[#0F172A]/90 border-t-2 border-[#111827] px-3 py-1.5 flex items-center justify-between gap-2">
                          <span className="font-pixel text-[10px] text-[#FEF08A] truncate">
                            {activePreview.caption}
                          </span>
                          <span className="font-pixel text-[9px] text-sky-300 flex-none">
                            LIVE SHOT
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Console Tag Strip */}
                <div className="mt-3.5 pt-3 border-t-2 border-slate-700 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.floatingTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-[#0F172A] border-2 border-slate-600 font-pixel text-[9.5px] text-sky-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="font-pixel text-[9px] text-slate-400">
                    KLIK CH-01 / CH-02
                  </span>
                </div>
              </div>

              {/* RIGHT (5 Cols): Cartridge Instruction Manual & Verified Features */}
              <div className="lg:col-span-5 pixel-window bg-white p-5 sm:p-6 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-pixel text-[10px] text-[#1D4ED8] block mb-1">
                        {activeProject.typeLabel}
                      </span>
                      <h3 className="font-arcade text-base sm:text-lg text-[#111827] leading-snug">
                        {activeProject.name}
                      </h3>

                      <p className="text-sm sm:text-[15px] font-semibold text-neutral-900 mt-3 leading-relaxed">
                        {activeProject.tagline}
                      </p>

                      <p className="text-xs sm:text-sm text-neutral-700 mt-2 leading-relaxed">
                        {activeProject.summary}
                      </p>

                      {/* Pixel Tech Chips */}
                      <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Teknologi proyek">
                        {activeProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 bg-[#FAF9F5] border-2 border-[#111827] font-pixel text-[9.5px] text-[#111827]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Verified Feature Checklist */}
                      <ul className="mt-5 pt-4 border-t-2 border-[#111827]/12 space-y-2">
                        {activeProject.highlights.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-neutral-800 leading-snug">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 w-4 h-4 bg-[#15803D] text-white border border-[#111827] flex items-center justify-center flex-none"
                            >
                              <Check className="w-2.5 h-2.5" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Real Working Links */}
                    <div className="mt-6 pt-4 border-t-2 border-[#111827]/12 flex flex-wrap items-center gap-2.5">
                      {activeProject.liveUrl && (
                        <a
                          href={safeExternalUrl(activeProject.liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pixel-btn inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#1D4ED8] text-white font-pixel text-[10.5px] hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
                        >
                          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>BUKA WEB</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <a
                        href={safeExternalUrl(activeProject.repoUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`pixel-btn inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 font-pixel text-[10.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          activeProject.liveUrl
                            ? 'bg-[#FAF9F5] text-[#111827] hover:bg-[#FEF08A]'
                            : 'bg-[#111827] text-white hover:bg-[#1D4ED8]'
                        }`}
                      >
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{activeProject.liveUrl ? 'REPOSITORI' : 'REPO & APK'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
