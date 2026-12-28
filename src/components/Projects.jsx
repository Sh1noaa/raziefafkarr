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
import { safeExternalUrl } from '../utils/security'
import { PixelReveal, StaggerGroup, StaggerItem } from './PixelMotion'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id)
  const [screenIdx, setScreenIdx] = useState(0)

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
      aria-labelledby="projects-heading"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#EDF5FD] text-[#111827] relative py-24 sm:py-32 lg:py-36 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 relative z-10 w-full">
        {/* Centered Spacious Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <PixelReveal variant="down">
            <span className="font-pixel text-[11px] text-[#1D4ED8] tracking-widest block mb-3">
              WORLD 04 · GAME LIBRARY
            </span>
          </PixelReveal>

          <PixelReveal variant="pop" delay={0.06}>
            <h2
              id="projects-heading"
              className="font-arcade text-xl xs:text-2xl sm:text-3xl md:text-4xl text-[#111827] leading-snug"
            >
              ARCADE CARTRIDGES
            </h2>
          </PixelReveal>

          <PixelReveal variant="up" delay={0.12}>
            <p className="text-sm sm:text-base text-neutral-700 mt-4 leading-relaxed">
              Pilih salah satu dari 6 kartrid proyek terbaru saya untuk dimasukkan ke konsol dan
              meninjau tangkapan layar asli beserta fiturnya.
            </p>
          </PixelReveal>

          <PixelReveal variant="pop" delay={0.18} className="mt-6">
            <a
              href="https://github.com/Sh1noaa"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-[#111827] text-white hover:bg-[#1D4ED8] font-pixel text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>GITHUB SH1NOAA</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </PixelReveal>
        </div>

        {/* Category Tabs + D-Pad Counter (Staggered horizontal entrance) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <StaggerGroup
            stagger={0.06}
            className="flex flex-wrap items-center gap-2.5"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              return (
                <StaggerItem key={cat.id} variant="left">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`min-h-[42px] px-4 py-1.5 border-[3px] font-pixel text-[10.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isSelected
                        ? 'bg-[#1D4ED8] text-white border-[#111827] shadow-[3px_3px_0px_#111827]'
                        : 'bg-white text-[#111827] border-[#111827] hover:bg-[#FEF08A]'
                    }`}
                  >
                    {cat.label}
                  </button>
                </StaggerItem>
              )
            })}
          </StaggerGroup>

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
          <div className="space-y-10 sm:space-y-12">
            {/* 1. COLLECTIBLE GAME CARTRIDGE SHELF (Generous 3-col medium-large cards, dropping in from top!) */}
            <div ref={shelfRef} role="tablist" aria-label="Pilih kartrid proyek">
            <StaggerGroup
              stagger={0.075}
              className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {filteredProjects.map((project, idx) => {
                const isSelected = activeProject.id === project.id
                return (
                  <StaggerItem key={project.id} variant="drop">
                    <button
                      type="button"
                      role="tab"
                      data-project-dock={project.id}
                      aria-selected={isSelected}
                      onClick={() => selectProject(project.id)}
                      onKeyDown={(e) => handleCartKeyDown(e, idx)}
                      className={`w-full text-left border-[3px] border-[#111827] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        isSelected
                          ? 'bg-[#FEF08A] shadow-[5px_5px_0px_#111827] -translate-y-1'
                          : 'bg-white shadow-[3px_3px_0px_#111827] hover:-translate-y-0.5 hover:bg-[#FAF9F5]'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="h-3.5 border-b-2 border-[#111827] flex items-center justify-between px-3"
                        style={{ backgroundColor: project.accentHex }}
                      >
                        <span className="w-8 h-1 bg-white/60" />
                        <span className="w-4 h-1 bg-black/35" />
                      </div>

                      <div className="p-3.5 sm:p-4 flex items-center gap-3.5">
                        <div
                          className={`w-12 h-12 ${project.iconBg} border-2 border-[#111827] overflow-hidden flex items-center justify-center flex-none`}
                        >
                          <img
                            src={project.icon}
                            alt={`Ikon ${project.name}`}
                            width={48}
                            height={48}
                            loading="lazy"
                            decoding="async"
                            className={`w-full h-full ${
                              project.id === 'franz-kafka' || project.id === 'modul-ajar'
                                ? 'object-cover'
                                : 'object-contain p-1.5'
                            }`}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="block font-pixel text-[11px] sm:text-xs text-[#111827] truncate">
                            {project.shortName}
                          </span>
                          <span className="block text-xs text-neutral-700 truncate mt-0.5">
                            {project.typeLabel}
                          </span>
                          <span className="inline-block font-pixel text-[9px] text-[#1D4ED8] mt-1">
                            {isSelected ? '▶ LOADED IN CONSOLE' : project.year}
                          </span>
                        </div>
                      </div>
                    </button>
                  </StaggerItem>
                )
              })}
            </StaggerGroup>
            </div>

            {/* 2. SPACIOUS CONSOLE MONITOR (slides left) + MANUAL DOSSIER (slides right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <PixelReveal variant="left" className="lg:col-span-7 pixel-window-dark bg-[#1E293B] p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b-2 border-slate-700">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 bg-[#4ADE80] animate-led-blink flex-none" aria-hidden="true" />
                    <span className="font-pixel text-[10px] text-sky-200 truncate">
                      {activeProject.displayDomain}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5" role="group" aria-label="Pilih tampilan layar proyek">
                    {activeProject.previews.map((pv, i) => (
                      <button
                        key={pv.caption}
                        type="button"
                        onClick={() => setScreenIdx(i)}
                        aria-pressed={screenIdx === i}
                        className={`min-h-[36px] px-3 py-1 border-2 font-pixel text-[9.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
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
                        <div className="absolute inset-x-0 bottom-0 bg-[#0F172A]/92 border-t-2 border-[#111827] px-3.5 py-2 flex items-center justify-between gap-2">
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

                <div className="mt-4 pt-3.5 border-t-2 border-slate-700 flex flex-wrap items-center justify-between gap-2">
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
              </PixelReveal>

              <PixelReveal variant="right" delay={0.08} className="lg:col-span-5 pixel-window bg-white p-6 sm:p-7 flex flex-col justify-between">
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
                      <span className="font-pixel text-[10px] text-[#1D4ED8] block mb-1.5">
                        {activeProject.typeLabel}
                      </span>
                      <h3 className="font-arcade text-base sm:text-lg text-[#111827] leading-snug">
                        {activeProject.name}
                      </h3>

                      <p className="text-sm sm:text-[15px] font-semibold text-neutral-900 mt-3.5 leading-relaxed">
                        {activeProject.tagline}
                      </p>

                      <p className="text-xs sm:text-sm text-neutral-700 mt-2.5 leading-relaxed">
                        {activeProject.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2" aria-label="Teknologi proyek">
                        {activeProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[#FAF9F5] border-2 border-[#111827] font-pixel text-[9.5px] text-[#111827]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-5 pt-4 border-t-2 border-[#111827]/12 space-y-2.5">
                        {activeProject.highlights.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-neutral-800 leading-snug">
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

                    <div className="mt-7 pt-5 border-t-2 border-[#111827]/12 flex flex-wrap items-center gap-3">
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
              </PixelReveal>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
