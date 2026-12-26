import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  MousePointer2,
  Sparkles,
  Award,
  Target,
  Heart,
  Compass,
  Type,
  Square,
  StickyNote,
  PenTool,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Music,
  Play,
  Pause,
  Flame,
  ShieldAlert,
  Layers,
  Crown,
  Pin,
  Check,
  X,
  AlertCircle,
  CheckCircle2,
  Camera,
} from 'lucide-react'

const PHOTOS = [
  {
    id: 'batik',
    src: '/profile-batik.webp',
    fallback: '/profile-batik.jpg',
    width: 800,
    height: 533,
    alt: 'Razief F. Afkar - Formal Batik Leadership',
    role: 'Young Leader & Strategic Thinker',
    subtitle: 'Formal Leadership & Character',
    tag: 'Leadership',
  },
  {
    id: 'party',
    src: '/profile-party.webp',
    fallback: '/profile-party.jpg',
    width: 800,
    height: 854,
    alt: 'Razief F. Afkar - Playful Birthday & OSIS Spirit',
    role: 'Playful by Nature & Team Spirit',
    subtitle: 'Celebrating Milestones & Having Fun',
    tag: 'Playful Mind',
  },
  {
    id: 'school',
    src: '/profile-school.webp',
    fallback: '/profile-school.jpg',
    width: 575,
    height: 1024,
    alt: 'Razief F. Afkar - SMKN 2 Purwakarta Campus Life',
    role: 'SMKN 2 Purwakarta Journey',
    subtitle: 'Exploring Tech & Lifelong Learning',
    tag: 'Tech Student',
  },
  {
    id: 'sporty',
    src: '/profile-sporty.webp',
    fallback: '/profile-sporty.jpg',
    width: 768,
    height: 1024,
    alt: 'Razief F. Afkar - Event Management & Action',
    role: 'Event Master & Action-Oriented',
    subtitle: 'Field Operations & High Energy',
    tag: 'Action Drive',
  },
]

const LOCKED_TOOLS = [
  { id: 'type', name: 'Text', icon: Type },
  { id: 'sticky', name: 'Sticky Note', icon: StickyNote },
  { id: 'square', name: 'Shapes', icon: Square },
  { id: 'pen', name: 'Pen & Draw', icon: PenTool },
  { id: 'comment', name: 'Comments', icon: MessageSquare },
]

export default function About() {
  const aboutRef = useRef(null)
  const toolTimerRef = useRef(null)
  const noTimerRef = useRef(null)
  const touchStartXRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  // STATE 1: Floating Miro Toolbar visibility via IntersectionObserver (zero scroll overhead)
  const [isAboutVisible, setIsAboutVisible] = useState(false)

  useEffect(() => {
    const el = aboutRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsAboutVisible(entry.isIntersecting)
      },
      { threshold: 0.12, rootMargin: '-80px 0px -80px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Cleanup active timers on unmount
  useEffect(() => {
    return () => {
      if (toolTimerRef.current) clearTimeout(toolTimerRef.current)
      if (noTimerRef.current) clearTimeout(noTimerRef.current)
    }
  }, [])

  // STATE 2: 4-Photo Interactive Carousel with Swipe Support
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const currentPhoto = PHOTOS[activePhotoIndex]

  const nextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % PHOTOS.length)
  }

  const prevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length)
  }

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) nextPhoto()
      else prevPhoto()
    }
  }

  // STATE 3: Left Toolbar Interactivity & Error Shake
  const [activeTool, setActiveTool] = useState('cursor')
  const [errorTool, setErrorTool] = useState(null)
  const [errorTooltip, setErrorTooltip] = useState('')

  const handleToolClick = (toolId, toolName) => {
    if (toolTimerRef.current) clearTimeout(toolTimerRef.current)

    if (toolId === 'cursor') {
      setActiveTool('cursor')
      setErrorTool(null)
      setErrorTooltip('')
      return
    }

    setErrorTool(toolId)
    setErrorTooltip(`Tool "${toolName}" is locked, try again!`)

    toolTimerRef.current = setTimeout(() => {
      setErrorTool(null)
      setErrorTooltip('')
    }, 1500)
  }

  // STATE 4: Music Player Simulation & Flip Cards
  const [isPlayingMusic, setIsPlayingMusic] = useState(false)
  const [flippedChallenge1, setFlippedChallenge1] = useState(false)
  const [flippedChallenge2, setFlippedChallenge2] = useState(false)

  // STATE 5: "Is He Attractive??" Comedy Poll
  const [yesVotes, setYesVotes] = useState(1428)
  const [hasVotedYes, setHasVotedYes] = useState(false)
  const [noError, setNoError] = useState(false)

  const handleVoteYes = () => {
    if (!hasVotedYes) {
      setYesVotes((prev) => prev + 1)
      setHasVotedYes(true)
    }
  }

  const handleVoteNo = () => {
    if (noTimerRef.current) clearTimeout(noTimerRef.current)
    setNoError(true)
    noTimerRef.current = setTimeout(() => {
      setNoError(false)
    }, 1500)
  }

  return (
    <section
      id="about"
      ref={aboutRef}
      className="scroll-mt-16 md:scroll-mt-20 relative w-full max-w-full py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#F9F9F9] text-[#111111] overflow-x-clip"
    >
      {/* Miro Dot Grid Background Canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.28]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(17, 17, 17, 0.15) 1.2px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* FLOATING MIRO TOOLBAR (Left Edge, XL+ Desktop Only) */}
      <div
        aria-label="Miro Board Toolbar"
        className={`hidden 2xl:flex fixed left-5 top-1/2 -translate-y-1/2 flex-col items-center gap-2 p-2 rounded-2xl bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.08)] z-30 transition-all duration-500 ease-out ${
          isAboutVisible
            ? 'translate-x-0 opacity-100 pointer-events-auto'
            : '-translate-x-32 opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => handleToolClick('cursor', 'Select')}
          title="Select Tool (Active)"
          aria-pressed={activeTool === 'cursor'}
          className={`relative group w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
            activeTool === 'cursor'
              ? 'bg-[#111111] text-white shadow-sm'
              : 'hover:bg-neutral-100 text-neutral-600'
          }`}
        >
          <MousePointer2 className="w-4 h-4 fill-current" />
          <span className="sr-only">Select tool</span>
        </button>

        {LOCKED_TOOLS.map((tool) => {
          const Icon = tool.icon
          const isError = errorTool === tool.id

          return (
            <div key={tool.id} className="relative">
              <button
                type="button"
                onClick={() => handleToolClick(tool.id, tool.name)}
                title={tool.name}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                  isError
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30 animate-shake-error border border-rose-600'
                    : 'hover:bg-neutral-100 text-neutral-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="sr-only">{tool.name}</span>
              </button>

              {isError && (
                <div
                  role="alert"
                  className="absolute left-12 top-1/2 -translate-y-1/2 z-50 whitespace-nowrap px-3 py-1.5 rounded-xl bg-rose-600 text-white text-[11px] font-mono font-semibold shadow-lg shadow-rose-600/30 flex items-center gap-1.5 pointer-events-none"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{errorTooltip}</span>
                  <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-rose-600 rotate-45" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 1. SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-black/[0.08] shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
              Interactive Whiteboard • Miro Vision Board
            </span>
          </div>

          <div className="relative inline-block mb-3">
            <span
              aria-hidden="true"
              className="absolute -inset-x-3 sm:-inset-x-4 inset-y-1 bg-[#FDE047]/65 -rotate-1 rounded-sm -z-10"
              style={{
                clipPath: 'polygon(0% 12%, 100% 2%, 98% 92%, 2% 98%)',
              }}
            />
            <h2 className="font-['Playfair_Display'] text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#111111] px-2">
              My Persona Map
            </h2>
          </div>

          <p className="font-['Inter'] text-sm sm:text-base md:text-lg text-neutral-500 font-normal leading-relaxed text-balance">
            A visual breakdown of who I am, what I do, and what drives me.
          </p>
        </div>

        {/* PERSONA BOARD CANVAS */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.85, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl bg-white/85 border border-black/[0.07] p-4 xs:p-5 sm:p-7 lg:p-10 shadow-[0_12px_45px_rgba(0,0,0,0.03)]"
        >
          {/* Collaborator Cursors with Miro Tags (Desktop Only, safely positioned) */}
          <div
            aria-hidden="true"
            className="hidden md:flex absolute -top-3.5 left-1/4 items-center gap-1.5 pointer-events-none select-none z-30"
          >
            <MousePointer2 className="w-4 h-4 fill-[#111111] text-[#111111] drop-shadow-sm -rotate-45" />
            <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#111111] text-white shadow-md">
              Razief
            </span>
          </div>

          <div
            aria-hidden="true"
            className="hidden lg:flex absolute -top-3.5 right-1/4 items-center gap-1.5 pointer-events-none select-none z-30"
          >
            <MousePointer2 className="w-4 h-4 fill-[#0284C7] text-[#0284C7] drop-shadow-sm -rotate-45" />
            <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#0284C7] text-white shadow-md">
              Strategist
            </span>
          </div>

          <div
            aria-hidden="true"
            className="hidden xl:flex absolute bottom-20 right-10 items-center gap-1.5 pointer-events-none select-none z-30"
          >
            <MousePointer2 className="w-4 h-4 fill-[#10B981] text-[#10B981] drop-shadow-sm -rotate-45" />
            <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#10B981] text-white shadow-md">
              Explorer
            </span>
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-start">
            {/* COLUMN LEFT (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Photo Frame Card with Swipeable Viewfinder Carousel */}
              <div className="group relative rounded-3xl bg-white p-3.5 sm:p-5 border border-black/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-md bg-neutral-900 text-white flex items-center justify-center shadow-xs flex-none">
                      <Crown className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-800 truncate">
                      Razief F. Afkar
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-black/[0.05] flex-none">
                    {activePhotoIndex + 1} / {PHOTOS.length}
                  </span>
                </div>

                {/* Main Photo Viewfinder Container (Touch Swipe + Non-nested Buttons) */}
                <div
                  className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900 shadow-inner select-none"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Crossfading Image Stack */}
                  {PHOTOS.map((p, idx) => (
                    <div
                      key={p.id}
                      className={`absolute inset-0 transition-all duration-500 ease-out ${
                        idx === activePhotoIndex
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-95 pointer-events-none'
                      }`}
                    >
                      <picture>
                        <source srcSet={p.src} type="image/webp" />
                        <img
                          src={p.fallback}
                          alt={p.alt}
                          width={p.width}
                          height={p.height}
                          className="object-cover w-full h-full rounded-2xl"
                          loading="lazy"
                          decoding="async"
                        />
                      </picture>
                    </div>
                  ))}

                  {/* Viewfinder Decorative Framing Overlays */}
                  <div aria-hidden="true" className="absolute top-3.5 left-3.5 w-4 h-4 border-t-2 border-l-2 border-white/60 pointer-events-none" />
                  <div aria-hidden="true" className="absolute top-3.5 right-3.5 w-4 h-4 border-t-2 border-r-2 border-white/60 pointer-events-none" />
                  <div aria-hidden="true" className="absolute bottom-3.5 left-3.5 w-4 h-4 border-b-2 border-l-2 border-white/60 pointer-events-none" />
                  <div aria-hidden="true" className="absolute bottom-3.5 right-3.5 w-4 h-4 border-b-2 border-r-2 border-white/60 pointer-events-none" />

                  <div
                    aria-hidden="true"
                    className="absolute top-3.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/50 text-[9.5px] font-mono text-white/95 border border-white/15 flex items-center gap-1.5 pointer-events-none whitespace-nowrap"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span>REC • FOCUS 4K</span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none rounded-2xl"
                  />

                  {/* Bottom Role Badge & Interactive Dots */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex flex-col items-center text-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/95 text-[#111111] text-[11.5px] sm:text-[13px] font-semibold tracking-tight shadow-[0_8px_20px_rgba(0,0,0,0.25)] border border-white/60 pointer-events-none">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-none" />
                      <span>{currentPhoto.role}</span>
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-mono text-white/95 drop-shadow-md pointer-events-none">
                      {currentPhoto.subtitle}
                    </span>

                    <div className="flex items-center gap-1.5 mt-1" role="tablist" aria-label="Pilih foto">
                      {PHOTOS.map((p, i) => (
                        <button
                          key={p.id}
                          type="button"
                          role="tab"
                          aria-selected={i === activePhotoIndex}
                          aria-label={`Lihat foto ${p.tag}`}
                          onClick={() => setActivePhotoIndex(i)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            i === activePhotoIndex
                              ? 'w-6 bg-white shadow-sm'
                              : 'w-2 bg-white/45 hover:bg-white/75'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Navigation Arrows */}
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label="Foto sebelumnya"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-neutral-900 flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Foto berikutnya"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-neutral-900 flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 4 Photo Tag Buttons: 2x2 Grid on Mobile (never squished on 320px), 4 cols on sm+ */}
                <div className="mt-4 pt-3 border-t border-black/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {PHOTOS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-pressed={idx === activePhotoIndex}
                      className={`flex items-center justify-center py-2 px-2 rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                        idx === activePhotoIndex
                          ? 'bg-neutral-900 text-white shadow-sm font-semibold'
                          : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600'
                      }`}
                    >
                      <span className="text-[10px] font-mono uppercase tracking-wider truncate">
                        {p.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* CARD A: Brief Description (Yellow Sticky Note) */}
              <div className="relative group transition-all duration-300 hover:z-30">
                <div className="relative rounded-2xl p-5 sm:p-6 bg-[#FEF08A] text-[#111111] border border-yellow-300/80 shadow-[0_10px_25px_rgba(234,179,8,0.18)] sm:-rotate-1 transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-[1.01] group-hover:shadow-[0_16px_35px_rgba(234,179,8,0.28)]">
                  <div
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-3.5 bg-yellow-200/90 border border-yellow-300/60 rounded-sm rotate-2 shadow-sm pointer-events-none"
                  />

                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-yellow-900/75">
                      Brief Description
                    </span>
                    <div className="w-5 h-5 rounded-md bg-yellow-400/30 flex items-center justify-center text-yellow-900 border border-yellow-400/40">
                      <Pin className="w-3 h-3 text-yellow-900" />
                    </div>
                  </div>

                  <p className="font-['Inter'] text-sm sm:text-[14.5px] leading-relaxed text-neutral-900 font-normal">
                    Razief Afkar Rusli, pelajar Rekayasa Perangkat Lunak (RPL) di SMKN 2 Purwakarta
                    dan Application Developer Intern (PKL) di Diskominfo Purwakarta. Membangun
                    aplikasi web dan mobile lintas platform.
                  </p>
                </div>
              </div>

              {/* FLOATING POLAROID: Accessible Button */}
              <button
                type="button"
                onClick={nextPhoto}
                title="Klik untuk ganti foto"
                className="relative w-full text-left rounded-2xl p-3 bg-white border border-black/10 shadow-[0_10px_25px_rgba(0,0,0,0.06)] sm:rotate-1 transition-all duration-300 hover:rotate-0 hover:scale-[1.02] hover:shadow-xl group/snap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-amber-200/80 border border-amber-300/60 rounded-sm -rotate-2 shadow-sm pointer-events-none"
                />

                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-neutral-100 flex-none shadow-sm">
                    <picture>
                      <source srcSet="/profile-party.webp" type="image/webp" />
                      <img
                        src="/profile-party.jpg"
                        alt="Behind the scenes party hat"
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover/snap:scale-110 transition-transform duration-300"
                      />
                    </picture>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <div className="w-4 h-4 rounded bg-neutral-100 flex items-center justify-center flex-none">
                        <Camera className="w-2.5 h-2.5 text-neutral-700" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-semibold truncate">
                        Snapshot • 9-to-5 Fun
                      </span>
                    </div>
                    <p className="font-serif italic text-xs text-neutral-800 leading-snug">
                      &ldquo;Work hard, lead with passion, and never forget to have fun.&rdquo;
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {/* COLUMN RIGHT (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Top Row: CARD B + CARD E */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 items-stretch">
                {/* CARD B: My Main Goal */}
                <div className="relative group transition-all duration-300 hover:z-30">
                  <div className="h-full flex flex-col justify-between rounded-2xl p-5 sm:p-6 bg-white text-[#111111] border border-black/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:rotate-1 transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-[1.01] group-hover:shadow-[0_18px_36px_rgba(0,0,0,0.1)]">
                    <div
                      aria-hidden="true"
                      className="absolute -top-2.5 left-8 w-9 h-3.5 bg-neutral-200/80 border border-neutral-300/60 rounded-sm -rotate-3 shadow-sm pointer-events-none"
                    />

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-neutral-100 flex items-center justify-center text-neutral-800 border border-black/[0.06]">
                            <Target className="w-3 h-3 text-neutral-800" />
                          </div>
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                            My Main Goal
                          </span>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-red-400" />
                      </div>

                      <p className="font-['Inter'] text-sm sm:text-[14px] leading-relaxed text-neutral-800 font-normal">
                        Membangun sistem organisasi yang lebih baik dan menciptakan dampak nyata
                        melalui kepemimpinan yang bertanggung jawab.
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between text-[11px] font-mono text-neutral-400">
                      <span>Vision</span>
                      <span>Impact-Driven</span>
                    </div>
                  </div>
                </div>

                {/* CARD E: Current Focus */}
                <div className="relative group transition-all duration-300 hover:z-30">
                  <div className="h-full flex flex-col justify-between rounded-2xl p-5 sm:p-6 bg-[#DBEAFE] text-[#111111] border border-blue-300/80 shadow-[0_10px_25px_rgba(59,130,246,0.15)] sm:-rotate-1 transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-[1.01] group-hover:shadow-[0_18px_36px_rgba(59,130,246,0.25)]">
                    <div
                      aria-hidden="true"
                      className="absolute -top-2.5 right-8 w-9 h-3.5 bg-blue-200/90 border border-blue-300/70 rounded-sm rotate-2 shadow-sm pointer-events-none"
                    />

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-blue-200/60 flex items-center justify-center text-blue-800 border border-blue-300/60">
                            <Compass className="w-3 h-3 text-blue-700" />
                          </div>
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-900/75">
                            Current Focus
                          </span>
                        </div>
                        <div className="w-5 h-5 rounded-md bg-blue-200/50 flex items-center justify-center text-blue-800">
                          <Sparkles className="w-3 h-3 text-blue-700" />
                        </div>
                      </div>

                      <p className="font-['Inter'] text-sm sm:text-[14px] leading-relaxed text-blue-950 font-normal">
                        Mengasah pemikiran kritis, memperluas wawasan akademik, dan mengembangkan
                        potensi dalam bidang teknologi.
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-blue-300/50 flex items-center justify-between text-[11px] font-mono text-blue-800/70">
                      <span>Gains &amp; Growth</span>
                      <span>Continuous</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Row: CARD C (Personality) + CARD D (Interests) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 items-stretch">
                {/* CARD C: Personality */}
                <div className="relative group transition-all duration-300 hover:z-30">
                  <div className="h-full rounded-2xl p-5 sm:p-6 bg-[#F3E8FF] border border-purple-300/80 shadow-[0_10px_25px_rgba(168,85,247,0.15)] sm:rotate-1 transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-[1.01] group-hover:shadow-[0_18px_36px_rgba(168,85,247,0.25)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-purple-200/60 flex items-center justify-center text-purple-800 border border-purple-300/60">
                            <Heart className="w-3 h-3 text-purple-700" />
                          </div>
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-purple-900/75">
                            Personality
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/75 text-purple-800 border border-purple-200">
                          4 Traits
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          { trait: 'Outgoing', rot: '-rotate-2', bg: 'bg-white text-purple-950 shadow-sm' },
                          { trait: 'Caring', rot: 'rotate-1', bg: 'bg-white/95 text-purple-900 shadow-sm' },
                          { trait: 'Strategic', rot: 'rotate-2', bg: 'bg-white text-purple-950 shadow-sm' },
                          { trait: 'Disciplined', rot: '-rotate-1', bg: 'bg-white/95 text-purple-900 shadow-sm' },
                        ].map((item) => (
                          <div
                            key={item.trait}
                            className={`p-2.5 rounded-xl border border-purple-200/70 text-center font-['Inter'] text-xs sm:text-sm font-semibold transition-transform duration-200 hover:rotate-0 hover:scale-105 cursor-default ${item.rot} ${item.bg}`}
                          >
                            <span>{item.trait}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 pt-3 border-t border-purple-200/60 text-[11px] font-mono text-purple-800/75 flex items-center justify-between">
                      <span>Character Core</span>
                      <span>Balanced</span>
                    </p>
                  </div>
                </div>

                {/* CARD D: Interests */}
                <div className="relative group transition-all duration-300 hover:z-30">
                  <div className="h-full rounded-2xl p-5 sm:p-6 bg-[#DCFCE7] border border-green-300/80 shadow-[0_10px_25px_rgba(34,197,94,0.15)] sm:-rotate-1 transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-[1.01] group-hover:shadow-[0_18px_36px_rgba(34,197,94,0.25)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-emerald-200/60 flex items-center justify-center text-emerald-800 border border-emerald-300/60">
                            <Sparkles className="w-3 h-3 text-emerald-700" />
                          </div>
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-900/75">
                            Interests
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/75 text-emerald-800 border border-emerald-200">
                          Passions
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {[
                          { name: 'Leadership', color: 'bg-white text-emerald-950 border-emerald-200 sm:rotate-1' },
                          { name: 'Technology', color: 'bg-white text-emerald-950 border-emerald-200 sm:-rotate-1' },
                          { name: 'Public Speaking', color: 'bg-white text-emerald-950 border-emerald-200 sm:rotate-2' },
                          { name: 'Event Management', color: 'bg-white text-emerald-950 border-emerald-200 sm:-rotate-2' },
                          { name: 'Personal Development', color: 'bg-white text-emerald-950 border-emerald-200 sm:rotate-1' },
                        ].map((interest) => (
                          <span
                            key={interest.name}
                            className={`px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-semibold shadow-sm transition-transform duration-200 hover:rotate-0 hover:scale-105 font-['Inter'] cursor-default ${interest.color}`}
                          >
                            {interest.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 pt-3 border-t border-emerald-300/50 text-[11px] font-mono text-emerald-800/75 flex items-center justify-between">
                      <span>Endless Curiosity</span>
                      <span>Growth</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* APPS & CHALLENGES ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 items-stretch">
                {/* 1. APPS & DAILY STACK */}
                <div className="rounded-2xl p-5 bg-white border border-black/[0.08] shadow-[0_10px_25px_rgba(0,0,0,0.04)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-md bg-neutral-100 flex items-center justify-center text-neutral-800 border border-black/[0.06]">
                          <Layers className="w-3 h-3 text-neutral-800" />
                        </div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600">
                          Apps &amp; Daily Stack
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-400">Interactive</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-[#FEF9C3] border border-yellow-300/80 shadow-sm transition-transform hover:scale-[1.03] -rotate-1">
                        <span className="text-xs font-bold text-yellow-950 font-mono block mb-1">
                          VS Code
                        </span>
                        <p className="text-[10.5px] text-yellow-900/85 leading-tight">
                          Clean code, modular React &amp; Tailwind.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#DCFCE7] border border-green-300/80 shadow-sm transition-transform hover:scale-[1.03] rotate-1">
                        <span className="text-xs font-bold text-emerald-950 font-mono block mb-1">
                          Figma
                        </span>
                        <p className="text-[10.5px] text-emerald-900/85 leading-tight">
                          Wireframes, design systems &amp; prototypes.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#E0E7FF] border border-indigo-200 shadow-sm transition-transform hover:scale-[1.03] rotate-1">
                        <span className="text-xs font-bold text-indigo-950 font-mono block mb-1">
                          Notion
                        </span>
                        <p className="text-[10.5px] text-indigo-900/85 leading-tight">
                          Organizing meetings, sprints &amp; timelines.
                        </p>
                      </div>

                      {/* Accessible Spotify Toggle Button */}
                      <button
                        type="button"
                        onClick={() => setIsPlayingMusic((prev) => !prev)}
                        aria-pressed={isPlayingMusic}
                        title="Klik untuk toggle animasi soundtrack"
                        className={`p-3 rounded-xl border text-left transition-all hover:scale-[1.03] cursor-pointer -rotate-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                          isPlayingMusic
                            ? 'bg-neutral-900 text-white border-neutral-800 shadow-md'
                            : 'bg-neutral-100 text-neutral-900 border-neutral-200 hover:bg-neutral-200/70'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold font-mono">Spotify</span>
                          {isPlayingMusic ? (
                            <Pause className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Play className="w-3 h-3 text-neutral-600" />
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {isPlayingMusic ? (
                            <div className="flex items-end gap-0.5 h-3 flex-none">
                              <span className="w-1 h-3 bg-emerald-400 rounded-full animate-pulse" />
                              <span className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse [animation-delay:0.2s]" />
                              <span className="w-1 h-3.5 bg-emerald-400 rounded-full animate-pulse [animation-delay:0.4s]" />
                            </div>
                          ) : (
                            <Music className="w-2.5 h-2.5 text-neutral-500 flex-none" />
                          )}
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold leading-tight truncate">
                              Am I Bothering You?
                            </p>
                            <p className="text-[9px] opacity-75 leading-tight truncate">
                              {isPlayingMusic
                                ? 'Now Playing • Reality Club'
                                : 'Reality Club • Click'}
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-black/[0.05] flex items-center justify-between text-[10px] font-mono text-neutral-400">
                    <span>Toolkit</span>
                    <span>4 Daily Essentials</span>
                  </div>
                </div>

                {/* 2. TURNING CHALLENGES INTO FUEL (Accessible Flip Buttons) */}
                <div className="rounded-2xl p-5 bg-[#FFEDD5] border border-orange-300/80 shadow-[0_10px_25px_rgba(249,115,22,0.12)] flex flex-col justify-between sm:-rotate-1 transition-all duration-300 hover:rotate-0">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-md bg-orange-200/60 flex items-center justify-center text-orange-800 border border-orange-300/60">
                          <Flame className="w-3 h-3 text-orange-600" />
                        </div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-950">
                          Challenges → Fuel
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/75 text-orange-900 border border-orange-200">
                        Tap to flip
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFlippedChallenge1((prev) => !prev)}
                      aria-expanded={flippedChallenge1}
                      className="w-full text-left p-3 mb-2.5 rounded-xl bg-white border border-orange-200/90 shadow-sm cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1.5">
                          {flippedChallenge1 ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-none" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5 text-orange-500 flex-none" />
                          )}
                          <span className="text-[11.5px] font-bold text-neutral-800">
                            {flippedChallenge1 ? 'The Strategy:' : 'OSIS vs Code?'}
                          </span>
                        </div>
                        <span className="text-[9.5px] font-mono text-orange-700 font-semibold uppercase">
                          {flippedChallenge1 ? 'Solved' : 'Flip'}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-neutral-600 leading-snug font-['Inter']">
                        {flippedChallenge1
                          ? 'Agile time-blocking! 9-to-5 dedicated to school & leadership, evenings for focused coding sprints.'
                          : 'Bagaimana menyeimbangkan tanggung jawab Sekretaris OSIS dengan konsistensi belajar coding?'}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFlippedChallenge2((prev) => !prev)}
                      aria-expanded={flippedChallenge2}
                      className="w-full text-left p-3 rounded-xl bg-white border border-orange-200/90 shadow-sm cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1.5">
                          {flippedChallenge2 ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-none" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5 text-orange-500 flex-none" />
                          )}
                          <span className="text-[11.5px] font-bold text-neutral-800">
                            {flippedChallenge2 ? 'The Strategy:' : 'Perfectionism?'}
                          </span>
                        </div>
                        <span className="text-[9.5px] font-mono text-orange-700 font-semibold uppercase">
                          {flippedChallenge2 ? 'Solved' : 'Flip'}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-neutral-600 leading-snug font-['Inter']">
                        {flippedChallenge2
                          ? 'Build fast, test with real humans, and polish interactions with editorial care.'
                          : 'Takut karya belum sempurna sebelum dipublikasikan ke publik?'}
                      </p>
                    </button>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-orange-300/50 flex items-center justify-between text-[10px] font-mono text-orange-900/75">
                    <span>Growth Mindset</span>
                    <span className="font-bold text-orange-800">100% Impact Driven</span>
                  </div>
                </div>
              </div>

              {/* COMEDY POLL: "Is he attractive??" (Safe centered tooltip on small mobile!) */}
              <div className="rounded-2xl p-4 sm:p-5 bg-white border border-black/[0.08] shadow-[0_10px_25px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row items-center justify-between gap-4 relative">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 border border-black/[0.06] flex items-center justify-center text-neutral-800 flex-none">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block">
                      Anonymous Community Poll
                    </span>
                    <h3 className="font-['Playfair_Display'] text-base sm:text-lg font-bold text-neutral-900">
                      Is he attractive??
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3 relative">
                  <button
                    type="button"
                    onClick={handleVoteYes}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                      hasVotedYes
                        ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                        : 'bg-[#111111] hover:bg-neutral-800 text-white active:scale-95'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>YES! ({yesVotes.toLocaleString()})</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleVoteNo}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                      noError
                        ? 'bg-rose-500 text-white border-rose-600 animate-shake-error shadow-md shadow-rose-500/30'
                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700 border-black/10'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>NO</span>
                  </button>

                  {/* Safe Centered / Right-aligned Comedy Error Tooltip */}
                  {noError && (
                    <div
                      role="alert"
                      className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0 bottom-full mb-2.5 w-max max-w-[min(265px,calc(100vw-3rem))] px-3 py-1.5 rounded-xl bg-rose-600 text-white text-[10.5px] sm:text-[11px] font-mono font-semibold shadow-lg shadow-rose-600/30 flex items-center gap-1.5 z-50 pointer-events-none"
                    >
                      <ShieldAlert className="w-3.5 h-3.5 flex-none" />
                      <span>System Error: Option &apos;NO&apos; is disabled!</span>
                      <div className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 -bottom-1 w-2 h-2 bg-rose-600 rotate-45" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 4. ORGANIZATIONS I'VE LED */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-black/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-5">
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-md bg-neutral-900 text-white flex items-center justify-center flex-none">
                <Award className="w-3 h-3 text-neutral-100" />
              </div>
              <span className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-neutral-600">
                Organizations I&apos;ve led:
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {[
                { name: 'PASUSJA', desc: 'Pasukan Khusus' },
                { name: 'OSIS', desc: 'Organisasi Siswa Intra Sekolah' },
                { name: 'X-TIK', desc: 'Komunitas Teknologi & IT' },
                { name: 'Garuda Penegak', desc: 'Kepanduan Tertinggi' },
              ].map((org) => (
                <div
                  key={org.name}
                  title={org.desc}
                  className="group/org relative px-3.5 sm:px-4 py-2 rounded-xl bg-white border border-black/10 shadow-sm transition-all duration-200 hover:border-[#111111] hover:bg-neutral-900 hover:text-white hover:-translate-y-0.5 hover:shadow-md cursor-default"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm font-bold tracking-wider">
                      {org.name}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover/org:bg-emerald-400 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
