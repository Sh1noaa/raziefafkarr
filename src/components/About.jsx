import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Music,
  Play,
  Pause,
  Check,
  X,
  ShieldAlert,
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
    alt: 'Razief Afkar Rusli dalam balutan batik formal kepemimpinan',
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
    alt: 'Razief Afkar Rusli dalam momen perayaan tim OSIS',
    role: 'Playful by Nature & Team Spirit',
    subtitle: 'Celebrating Milestones & Having Fun',
    tag: 'Playful',
  },
  {
    id: 'school',
    src: '/profile-school.webp',
    fallback: '/profile-school.jpg',
    width: 575,
    height: 1024,
    alt: 'Razief Afkar Rusli di lingkungan SMKN 2 Purwakarta',
    role: 'SMKN 2 Purwakarta Journey',
    subtitle: 'Rekayasa Perangkat Lunak',
    tag: 'RPL Tech',
  },
  {
    id: 'sporty',
    src: '/profile-sporty.webp',
    fallback: '/profile-sporty.jpg',
    width: 768,
    height: 1024,
    alt: 'Razief Afkar Rusli saat koordinasi lapangan dan acara',
    role: 'Event Master & Action-Oriented',
    subtitle: 'Field Operations & High Energy',
    tag: 'Field Ops',
  },
]

const CORE_STACK = [
  'TypeScript',
  'React',
  'Next.js',
  'Flutter',
  'Laravel',
  'Python',
  'Raspberry Pi',
  'Linux',
]

const ORGANIZATIONS = [
  { name: 'PASUSJA', desc: 'Pasukan Khusus & Koordinator Taruna', color: '#E0532C' },
  { name: 'OSIS', desc: 'Sekretaris Umum OSIS SMKN 2 Purwakarta', color: '#1D4ED8' },
  { name: 'X-TIK', desc: 'Komunitas Teknologi & IT', color: '#0284C7' },
  { name: 'Garuda Penegak', desc: 'Ketua Pramuka Garuda Penegak 2026', color: '#15803D' },
]

// Original handcrafted pixel-art Raspberry Pi board with blinking status LED
function PixelRaspberryPiArt() {
  return (
    <svg
      viewBox="0 0 64 42"
      className="w-full max-w-[210px] h-auto pixelated select-none"
      aria-hidden="true"
    >
      {/* PCB drop shadow */}
      <rect x="4" y="5" width="54" height="34" fill="#0F172A" />
      {/* Classic Raspberry Pi green board */}
      <rect x="2" y="3" width="54" height="34" fill="#15803D" />
      <rect x="3" y="4" width="52" height="2" fill="#22C55E" />
      <rect x="3" y="35" width="52" height="1" fill="#14532D" />

      {/* 4 Mounting holes */}
      <rect x="4" y="5" width="3" height="3" fill="#FACC15" />
      <rect x="5" y="6" width="1" height="1" fill="#0F172A" />
      <rect x="40" y="5" width="3" height="3" fill="#FACC15" />
      <rect x="41" y="6" width="1" height="1" fill="#0F172A" />
      <rect x="4" y="32" width="3" height="3" fill="#FACC15" />
      <rect x="5" y="33" width="1" height="1" fill="#0F172A" />
      <rect x="40" y="32" width="3" height="3" fill="#FACC15" />
      <rect x="41" y="33" width="1" height="1" fill="#0F172A" />

      {/* 40-Pin Gold GPIO Header */}
      <rect x="10" y="5" width="28" height="4" fill="#111827" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <g key={idx}>
          <rect x={11 + idx * 2} y="6" width="1" height="1" fill="#FBBF24" />
          <rect x={11 + idx * 2} y="8" width="1" height="1" fill="#FDE047" />
        </g>
      ))}

      {/* Broadcom Silver SoC CPU */}
      <rect x="17" y="15" width="13" height="13" fill="#94A3B8" />
      <rect x="18" y="16" width="11" height="11" fill="#CBD5E1" />
      <rect x="20" y="18" width="7" height="7" fill="#64748B" />
      <rect x="21" y="19" width="2" height="2" fill="#E2E8F0" />

      {/* RAM chip */}
      <rect x="33" y="17" width="7" height="9" fill="#1E293B" />
      <rect x="34" y="18" width="5" height="2" fill="#334155" />

      {/* Ethernet & Dual USB Metallic Ports on Right Edge */}
      <rect x="48" y="6" width="11" height="9" fill="#CBD5E1" />
      <rect x="49" y="7" width="9" height="7" fill="#94A3B8" />
      <rect x="56" y="8" width="2" height="2" fill="#FACC15" />
      <rect x="56" y="11" width="2" height="2" fill="#4ADE80" />

      <rect x="49" y="17" width="10" height="7" fill="#E2E8F0" />
      <rect x="50" y="18" width="8" height="5" fill="#1D4ED8" />
      <rect x="49" y="26" width="10" height="7" fill="#E2E8F0" />
      <rect x="50" y="27" width="8" height="5" fill="#334155" />

      {/* USB-C Power + Micro HDMI along bottom */}
      <rect x="10" y="34" width="6" height="4" fill="#94A3B8" />
      <rect x="20" y="34" width="5" height="4" fill="#CBD5E1" />
      <rect x="28" y="34" width="5" height="4" fill="#CBD5E1" />

      {/* PCB traces */}
      <rect x="9" y="14" width="6" height="1" fill="#22C55E" />
      <rect x="9" y="14" width="1" height="12" fill="#22C55E" />
      <rect x="10" y="26" width="5" height="1" fill="#22C55E" />

      {/* Status LEDs: Red PWR + Blinking Green ACT */}
      <rect x="5" y="23" width="2" height="2" fill="#EF4444" />
      <rect x="5" y="27" width="2" height="2" fill="#4ADE80" className="animate-led-blink" />
    </svg>
  )
}

export default function About() {
  const noTimerRef = useRef(null)
  const touchStartXRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [retroFilter, setRetroFilter] = useState(false)
  const [isPlayingMusic, setIsPlayingMusic] = useState(false)
  const [flippedChallenge1, setFlippedChallenge1] = useState(false)
  const [flippedChallenge2, setFlippedChallenge2] = useState(false)
  const [hasVotedYes, setHasVotedYes] = useState(false)
  const [noError, setNoError] = useState(false)

  const currentPhoto = PHOTOS[activePhotoIndex]

  useEffect(() => {
    return () => {
      if (noTimerRef.current) clearTimeout(noTimerRef.current)
    }
  }, [])

  const nextPhoto = () => setActivePhotoIndex((prev) => (prev + 1) % PHOTOS.length)
  const prevPhoto = () => setActivePhotoIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length)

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

  const handleVoteNo = () => {
    if (noTimerRef.current) clearTimeout(noTimerRef.current)
    setNoError(true)
    noTimerRef.current = setTimeout(() => setNoError(false), 1600)
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 md:scroll-mt-20 relative w-full max-w-full py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#F3F1E8] text-[#111827] overflow-x-clip border-b-2 border-[#111827]/12"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Clean Editorial Header (Zero eyebrow AI-slop pill) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b-2 border-[#111827]/12 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2
              id="about-heading"
              className="font-['Playfair_Display'] text-3xl xs:text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#111827] leading-[1.08]"
            >
              Studio &amp; Persona
            </h2>
            <p className="font-['Inter'] text-sm sm:text-base text-neutral-700 mt-2.5 leading-relaxed">
              Potret singkat keseharian saya di meja kerja: dari membangun aplikasi full-stack dan
              mengoprek Raspberry Pi hingga memimpin organisasi siswa di Purwakarta.
            </p>
          </div>
          <span className="font-pixel text-[11px] text-[#1D4ED8] bg-white border-2 border-[#111827] shadow-[3px_3px_0px_#111827] px-3 py-1.5 self-start md:self-auto">
            PURWAKARTA · ID
          </span>
        </div>

        {/* ASYMMETRIC RETRO PIXEL WORKBENCH */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.85, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start"
        >
          {/* LEFT COLUMN (5 Cols): Retro Pixel Camera Viewfinder + Bio */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="pixel-card bg-white p-3.5 sm:p-5">
              {/* Camera Top HUD */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 bg-[#E0532C] flex-none" aria-hidden="true" />
                  <span className="font-pixel text-[10.5px] text-[#111827] truncate">
                    CAM 0{activePhotoIndex + 1} / 0{PHOTOS.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setRetroFilter((prev) => !prev)}
                  aria-pressed={retroFilter}
                  className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 border-2 border-[#111827] font-pixel text-[9.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    retroFilter
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#FAF9F5] text-[#111827] hover:bg-[#FEF08A]'
                  }`}
                >
                  <Camera className="w-3 h-3" aria-hidden="true" />
                  <span>{retroFilter ? 'RETRO ON' : 'FILM MODE'}</span>
                </button>
              </div>

              {/* Viewfinder Viewport */}
              <div
                className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] border-2 border-[#111827] overflow-hidden bg-[#111827] select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {PHOTOS.map((p, idx) => (
                  <div
                    key={p.id}
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      idx === activePhotoIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <picture>
                      <source srcSet={p.src} type="image/webp" />
                      <img
                        src={p.fallback}
                        alt={p.alt}
                        width={p.width}
                        height={p.height}
                        className={`object-cover w-full h-full transition-all duration-300 ${
                          retroFilter ? 'sepia-[0.28] contrast-125 saturate-90' : ''
                        }`}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                ))}

                {/* Crisp Pixel Corner Viewfinder Brackets */}
                <div aria-hidden="true" className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-white/85 pointer-events-none" />
                <div aria-hidden="true" className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-white/85 pointer-events-none" />
                <div aria-hidden="true" className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-white/85 pointer-events-none" />
                <div aria-hidden="true" className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-white/85 pointer-events-none" />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none"
                />

                {/* Caption Strip */}
                <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-col items-start gap-1">
                  <span className="inline-block px-2.5 py-1 bg-[#FAF9F5] border-2 border-[#111827] text-[#111827] text-xs font-bold leading-snug">
                    {currentPhoto.role}
                  </span>
                  <span className="font-mono text-[11px] text-white/95 drop-shadow-sm">
                    {currentPhoto.subtitle}
                  </span>
                </div>

                {/* Prev / Next Shutter Buttons (44px tap targets) */}
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-[#FAF9F5]/95 hover:bg-[#FEF08A] border-2 border-[#111827] text-[#111827] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label="Foto berikutnya"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-[#FAF9F5]/95 hover:bg-[#FEF08A] border-2 border-[#111827] text-[#111827] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* 4 Photo Selector Tabs */}
              <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="tablist" aria-label="Pilih foto profil">
                {PHOTOS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activePhotoIndex}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`min-h-[40px] px-2 py-1.5 border-2 font-pixel text-[9.5px] transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      idx === activePhotoIndex
                        ? 'bg-[#111827] text-white border-[#111827]'
                        : 'bg-[#FAF9F5] text-neutral-700 border-[#111827]/25 hover:border-[#111827]'
                    }`}
                  >
                    {p.tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Brief Manifesto Note */}
            <div className="pixel-card bg-[#FEF9C3] p-5">
              <span className="font-pixel text-[10px] text-[#78350F] block mb-2">
                RINGKASAN SINGKAT
              </span>
              <p className="font-['Inter'] text-sm text-[#111827] leading-relaxed">
                Pelajar Rekayasa Perangkat Lunak (RPL) di SMKN 2 Purwakarta dan Application
                Developer Intern (PKL) di Diskominfo Purwakarta. Fokus membangun sistem web, mobile,
                dan perangkat IoT yang rapi, aman, serta mudah digunakan manusia.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN (7 Cols): Raspberry Pi Pixel Lab + Boombox + Challenges + Poll */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* 1. Original Pixel Raspberry Pi & Hardware Lab Banner */}
            <div className="pixel-card bg-[#0F172A] text-white p-5 sm:p-7">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-7">
                  <span className="font-pixel text-[10px] text-emerald-300 block mb-2">
                    FULL-STACK &amp; IOT HARDWARE LAB
                  </span>
                  <h3 className="font-['Playfair_Display'] text-2xl sm:text-[1.75rem] font-bold text-white leading-tight">
                    Kode di layar, eksperimen di Raspberry Pi.
                  </h3>
                  <p className="font-['Inter'] text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed">
                    Selain aplikasi web dan Flutter, saya gemar mengoprek Raspberry Pi untuk proyek
                    IoT, otomasi Linux, jaringan lokal, serta menerapkan keamanan aplikasi secara
                    disiplin.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Teknologi inti">
                    {CORE_STACK.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 bg-white/10 border border-white/20 font-mono text-[11px] text-sky-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col items-center justify-center bg-[#1E293B] border-2 border-slate-600 p-4">
                  <PixelRaspberryPiArt />
                  <span className="font-pixel text-[9px] text-emerald-300 mt-3 tracking-wide">
                    ACT LED: ONLINE
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Daily Toolkit + Pixel Boombox + Challenges Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              {/* Daily Essentials & Interactive Pixel Boombox */}
              <div className="pixel-card bg-white p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#111827]">
                      Meja Kerja Harian
                    </h3>
                    <span className="font-pixel text-[9px] text-neutral-600">4 TOOLS</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 bg-[#FAF9F5] border-2 border-[#111827]/20">
                      <span className="font-pixel text-[10px] text-[#1D4ED8] block mb-1">
                        VS CODE
                      </span>
                      <p className="text-[11px] text-neutral-700 leading-snug">
                        Modular React, TypeScript &amp; Laravel.
                      </p>
                    </div>

                    <div className="p-3 bg-[#FAF9F5] border-2 border-[#111827]/20">
                      <span className="font-pixel text-[10px] text-[#15803D] block mb-1">
                        FIGMA
                      </span>
                      <p className="text-[11px] text-neutral-700 leading-snug">
                        Sistem desain &amp; prototipe antarmuka.
                      </p>
                    </div>

                    <div className="p-3 bg-[#FAF9F5] border-2 border-[#111827]/20">
                      <span className="font-pixel text-[10px] text-[#B45309] block mb-1">
                        RASPI OS
                      </span>
                      <p className="text-[11px] text-neutral-700 leading-snug">
                        Terminal SSH, sensor IoT &amp; server kecil.
                      </p>
                    </div>

                    {/* Interactive Pixel Spotify Boombox Toggle */}
                    <button
                      type="button"
                      onClick={() => setIsPlayingMusic((prev) => !prev)}
                      aria-pressed={isPlayingMusic}
                      className={`p-3 border-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        isPlayingMusic
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#FAF9F5] text-[#111827] border-[#111827] hover:bg-[#FEF08A]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-pixel text-[10px]">SPOTIFY</span>
                        {isPlayingMusic ? (
                          <Pause className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {isPlayingMusic ? (
                          <div className="flex items-end gap-0.5 h-3 flex-none" aria-hidden="true">
                            <span className="w-1 h-3 bg-emerald-400 animate-pulse" />
                            <span className="w-1 h-2 bg-emerald-400 animate-pulse [animation-delay:0.2s]" />
                            <span className="w-1 h-3.5 bg-emerald-400 animate-pulse [animation-delay:0.4s]" />
                          </div>
                        ) : (
                          <Music className="w-3 h-3 flex-none" aria-hidden="true" />
                        )}
                        <span className="text-[10px] font-medium leading-tight truncate">
                          {isPlayingMusic ? 'Reality Club · Play' : 'Am I Bothering You?'}
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-[#111827]/10 font-mono text-[11px] text-neutral-600">
                  &ldquo;Kerja profesional, tapi bukan robot.&rdquo;
                </p>
              </div>

              {/* Flip Quest Log: Turning Challenges Into Fuel */}
              <div className="pixel-card bg-[#E0F2FE] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#111827]">
                      Tantangan &amp; Strategi
                    </h3>
                    <span className="font-pixel text-[9px] text-[#1D4ED8]">KLIK BALIK</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFlippedChallenge1((prev) => !prev)}
                    aria-expanded={flippedChallenge1}
                    className="w-full text-left p-3 mb-2.5 bg-white border-2 border-[#111827] shadow-[2px_2px_0px_#111827] hover:bg-[#FAF9F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                        {flippedChallenge1 ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5 text-[#E0532C]" aria-hidden="true" />
                        )}
                        <span>{flippedChallenge1 ? 'Strategi:' : 'OSIS vs Coding?'}</span>
                      </span>
                      <span className="font-pixel text-[8.5px] text-[#1D4ED8]">
                        {flippedChallenge1 ? 'SOLVED' : 'FLIP'}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-700 leading-snug">
                      {flippedChallenge1
                        ? 'Time-blocking ketat: siang untuk sekolah dan amanah OSIS, malam fokus sprint coding.'
                        : 'Bagaimana membagi peran Sekretaris Umum OSIS dengan konsistensi membangun proyek?'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFlippedChallenge2((prev) => !prev)}
                    aria-expanded={flippedChallenge2}
                    className="w-full text-left p-3 bg-white border-2 border-[#111827] shadow-[2px_2px_0px_#111827] hover:bg-[#FAF9F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                        {flippedChallenge2 ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5 text-[#E0532C]" aria-hidden="true" />
                        )}
                        <span>{flippedChallenge2 ? 'Strategi:' : 'Perfeksionisme?'}</span>
                      </span>
                      <span className="font-pixel text-[8.5px] text-[#1D4ED8]">
                        {flippedChallenge2 ? 'SOLVED' : 'FLIP'}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-700 leading-snug">
                      {flippedChallenge2
                        ? 'Rilis cepat, uji bersama pengguna nyata, lalu rapikan detail interaksi dan keamanannya.'
                        : 'Takut karya belum cukup sempurna sebelum dipublikasikan ke orang lain?'}
                    </p>
                  </button>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#111827]/15 flex items-center justify-between font-pixel text-[9px] text-[#1E3A8A]">
                  <span>GROWTH LOG</span>
                  <span>ACTIVE</span>
                </div>
              </div>
            </div>

            {/* 3. Playful Interactive Mini Poll (Honest session state, zero fabricated counts) */}
            <div className="pixel-card bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
              <div>
                <h3 className="font-['Playfair_Display'] text-base sm:text-lg font-bold text-[#111827]">
                  Is he attractive??
                </h3>
                <span className="text-xs text-neutral-600 block">
                  {hasVotedYes
                    ? 'Terima kasih, suara kamu sudah dicatat di sesi ini.'
                    : 'Polling singkat berhadiah senyum.'}
                </span>
              </div>

              <div className="flex items-center gap-2.5 relative">
                <button
                  type="button"
                  onClick={() => setHasVotedYes(true)}
                  aria-pressed={hasVotedYes}
                  className={`pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 font-pixel text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    hasVotedYes
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#111827] text-white hover:bg-[#1D4ED8]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{hasVotedYes ? 'YES! (+1)' : 'YES!'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleVoteNo}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 border-2 font-pixel text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 ${
                    noError
                      ? 'bg-rose-600 text-white border-[#111827] animate-shake-error'
                      : 'bg-[#FAF9F5] text-[#111827] border-[#111827] hover:bg-neutral-200'
                  }`}
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>NO</span>
                </button>

                {noError && (
                  <div
                    role="alert"
                    className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0 bottom-full mb-2.5 w-max max-w-[min(270px,calc(100vw-3rem))] px-3 py-1.5 bg-rose-700 text-white border-2 border-[#111827] text-[11px] font-mono font-semibold shadow-[3px_3px_0px_#111827] flex items-center gap-1.5 z-50 pointer-events-none"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 flex-none" aria-hidden="true" />
                    <span>System Error: Opsi &apos;NO&apos; terkunci!</span>
                  </div>
                )}
              </div>
            </div>

            {/* 4. Organizations Led */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-pixel text-[10.5px] text-neutral-700">
                ORGANISASI YANG DIPIMPIN:
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {ORGANIZATIONS.map((org) => (
                  <div
                    key={org.name}
                    title={org.desc}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-[#111827] shadow-[2px_2px_0px_#111827]"
                  >
                    <span
                      className="w-2.5 h-2.5 flex-none"
                      style={{ backgroundColor: org.color }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-bold text-[#111827]">
                      {org.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
