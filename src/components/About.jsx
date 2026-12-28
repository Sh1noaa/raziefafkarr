import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Camera, RotateCcw, Music, Play, Pause, Cpu } from 'lucide-react'
import { CORE_TECH_STACK } from '../data/techLogos'
import { playCoinSfx, playJumpSfx, playSwipeSfx, startBoomboxLoop, stopBoomboxLoop } from '../utils/retroSfx'
import { PixelReveal, StaggerGroup, StaggerItem } from './PixelMotion'

// All 4 real photos of Razief consolidated here inside the interactive Face Card arcade viewer
const FACE_CARD_PHOTOS = [
  {
    id: 'batik',
    src: '/profile-batik.webp',
    fallback: '/profile-batik.jpg',
    width: 800,
    height: 533,
    alt: 'Razief Afkar Rusli dalam balutan batik formal kepemimpinan',
    tag: 'BATIK FIT',
    caption: 'Formal leadership energy, zero miss.',
  },
  {
    id: 'school',
    src: '/profile-school.webp',
    fallback: '/profile-school.jpg',
    width: 575,
    height: 1024,
    alt: 'Razief Afkar Rusli di lingkungan SMKN 2 Purwakarta',
    tag: 'CAMPUS MODE',
    caption: 'SMKN 2 Purwakarta · RPL grindset.',
  },
  {
    id: 'party',
    src: '/profile-party.webp',
    fallback: '/profile-party.jpg',
    width: 800,
    height: 854,
    alt: 'Razief Afkar Rusli dalam momen perayaan tim OSIS',
    tag: 'SQUAD VIBES',
    caption: 'Off-clock energy with the crew.',
  },
  {
    id: 'sporty',
    src: '/profile-sporty.webp',
    fallback: '/profile-sporty.jpg',
    width: 768,
    height: 1024,
    alt: 'Razief Afkar Rusli saat koordinasi lapangan dan acara',
    tag: 'FIELD OPS',
    caption: 'Locked in for outdoor ops & events.',
  },
]

const QUICK_STATS = [
  { label: 'NAME', value: 'Razief Afkar Rusli' },
  { label: 'ROLE', value: 'Full-Stack & Mobile Dev' },
  { label: 'BASE', value: 'Purwakarta · SMKN 2 RPL' },
  { label: 'INTERN', value: 'Diskominfo Purwakarta' },
  { label: 'LAB', value: 'Raspberry Pi IoT & CyberSec' },
]

// Playful Y2K Pixel Scrapbook Stickers Framing the Arcade Screen (Reference PRESS START UI)
function StickerSmiley() {
  return (
    <svg width="64" height="64" viewBox="0 0 16 16" className="pixelated drop-shadow-[3px_3px_0px_rgba(15,23,42,0.3)] select-none" aria-hidden="true">
      <rect x="5" y="1" width="6" height="14" fill="#0F172A" />
      <rect x="3" y="2" width="10" height="12" fill="#0F172A" />
      <rect x="2" y="3" width="12" height="10" fill="#0F172A" />
      <rect x="1" y="5" width="14" height="6" fill="#0F172A" />
      <rect x="5" y="2" width="6" height="12" fill="#FDE047" />
      <rect x="3" y="3" width="10" height="10" fill="#FDE047" />
      <rect x="2" y="5" width="12" height="6" fill="#FDE047" />
      {/* Shine */}
      <rect x="4" y="3" width="3" height="2" fill="#FEF9C3" />
      {/* Eyes */}
      <rect x="5" y="5" width="2" height="3" fill="#0F172A" />
      <rect x="9" y="5" width="2" height="3" fill="#0F172A" />
      {/* Smile */}
      <rect x="4" y="9" width="1" height="2" fill="#0F172A" />
      <rect x="5" y="11" width="6" height="1" fill="#0F172A" />
      <rect x="11" y="9" width="1" height="2" fill="#0F172A" />
    </svg>
  )
}

function StickerStar({ color = '#38BDF8', size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 11 11" className="pixelated drop-shadow-[2px_2px_0px_rgba(15,23,42,0.28)] select-none" aria-hidden="true">
      <rect x="5" y="0" width="1" height="11" fill="#0F172A" />
      <rect x="0" y="5" width="11" height="1" fill="#0F172A" />
      <rect x="4" y="2" width="3" height="7" fill="#0F172A" />
      <rect x="2" y="4" width="7" height="3" fill="#0F172A" />
      <rect x="5" y="1" width="1" height="9" fill={color} />
      <rect x="1" y="5" width="9" height="1" fill={color} />
      <rect x="4" y="4" width="3" height="3" fill="#FFFFFF" />
    </svg>
  )
}

function StickerLevelUpHeart() {
  return (
    <div className="relative select-none pointer-events-none" aria-hidden="true">
      {/* Translucent Pink Washi Tape */}
      <div className="absolute -top-2 left-3 w-7 h-3.5 bg-[#F472B6]/80 border border-[#0F172A]/40 -rotate-12 z-20" />
      <div className="relative z-10 px-4 py-2.5 bg-[#EC4899] border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] rotate-6 rounded-2xl">
        <span className="block font-arcade text-xl text-white leading-none tracking-wide text-center">
          LEVEL UP
        </span>
      </div>
    </div>
  )
}

function PixelSparkleTwinkle({ className = '' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 7 7" className={`pixelated pointer-events-none select-none ${className}`} aria-hidden="true">
      <rect x="3" y="0" width="1" height="7" fill="#FFFFFF" />
      <rect x="0" y="3" width="7" height="1" fill="#FFFFFF" />
      <rect x="2" y="2" width="3" height="3" fill="#FEF9C3" />
    </svg>
  )
}

export default function About() {
  const touchStartXRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  // 'gate' = PRESS START / "WANNA SEE THE FACE CARD?" | 'reveal' = 4-Photo Gallery | 'skipped' = Cheeky Skip Reply
  const [screenMode, setScreenMode] = useState('gate')
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [retroFilter, setRetroFilter] = useState(false)

  // Compact Raspberry Pi GPIO + Real 8-Bit Chiptune Boombox Bar
  const [gpioGreen, setGpioGreen] = useState(true)
  const [gpioBlue, setGpioBlue] = useState(true)
  const [isPlayingMusic, setIsPlayingMusic] = useState(false)

  useEffect(() => {
    return () => stopBoomboxLoop()
  }, [])

  const toggleBoombox = () => {
    setIsPlayingMusic((prev) => {
      const next = !prev
      if (next) startBoomboxLoop()
      else stopBoomboxLoop()
      return next
    })
  }

  const handleReveal = () => {
    setScreenMode('reveal')
    playJumpSfx()
    setTimeout(() => playCoinSfx(), 90)
  }

  const handleSkip = () => {
    setScreenMode('skipped')
    playSwipeSfx()
  }

  const currentPhoto = FACE_CARD_PHOTOS[activePhotoIndex]
  const nextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % FACE_CARD_PHOTOS.length)
    playSwipeSfx()
  }
  const prevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + FACE_CARD_PHOTOS.length) % FACE_CARD_PHOTOS.length)
    playSwipeSfx()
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

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 md:scroll-mt-20 relative w-full max-w-full py-24 sm:py-32 lg:py-36 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#F2EFE4] text-[#111827] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto relative z-10 space-y-16 sm:space-y-20">
        {/* =================================================================
            BEAT 1: Y2K STICKER-FRAMED ARCADE MONITOR ("WANNA SEE THE FACE CARD?")
            Direct homage to uploaded PRESS START / START / APPLY scrapbook UI!
           ================================================================= */}
        <PixelReveal variant="pop" className="relative max-w-4xl mx-auto pt-8 pb-10 sm:px-6">
          {/* Scrapbook Outer White Polaroid/Sticker Stage */}
          <div className="relative bg-[#FAF9F5] border-[4px] border-[#0F172A] shadow-[8px_8px_0px_#0F172A] p-4 sm:p-8 md:p-10">
            {/* TOP-LEFT SCRAPBOOK STICKERS: Smiley + Twin Pixel Sparkle Stars */}
            <div className="hidden sm:flex items-center gap-2 absolute -top-8 -left-5 z-20 pointer-events-none" aria-hidden="true">
              <div className="-rotate-12">
                <StickerSmiley />
              </div>
              <div className="flex flex-col gap-1 -mt-2">
                <StickerStar color="#38BDF8" size={26} />
                <StickerStar color="#F472B6" size={32} />
              </div>
            </div>

            {/* TOP-RIGHT SCRAPBOOK STICKER: Taped Pink "LEVEL UP" Badge */}
            <div className="hidden sm:block absolute -top-6 -right-4 z-20">
              <StickerLevelUpHeart />
            </div>

            {/* BOTTOM-LEFT SCRAPBOOK STICKERS: R · Z · F Pixel Pin Badges */}
            <div className="hidden sm:flex items-center gap-2 absolute -bottom-6 left-6 z-20 pointer-events-none select-none" aria-hidden="true">
              <StickerStar color="#EC4899" size={28} />
              <span className="w-10 h-10 rounded-full bg-[#8B5CF6] border-[3px] border-[#0F172A] shadow-[2px_2px_0px_#0F172A] font-arcade text-xl text-white flex items-center justify-center -rotate-6">
                R
              </span>
              <span className="w-10 h-10 rounded-full bg-[#EC4899] border-[3px] border-[#0F172A] shadow-[2px_2px_0px_#0F172A] font-arcade text-xl text-white flex items-center justify-center rotate-3">
                Z
              </span>
              <span className="w-10 h-10 rounded-full bg-[#F97316] border-[3px] border-[#0F172A] shadow-[2px_2px_0px_#0F172A] font-arcade text-xl text-white flex items-center justify-center -rotate-3">
                F
              </span>
              <StickerStar color="#38BDF8" size={22} />
            </div>

            {/* BOTTOM-RIGHT SCRAPBOOK STICKER: Cobalt "DEV MODE" Oval Pin + Star */}
            <div className="hidden sm:flex items-center gap-2 absolute -bottom-5 right-6 z-20 pointer-events-none select-none" aria-hidden="true">
              <StickerStar color="#FDE047" size={30} />
              <span className="px-5 py-1.5 rounded-full bg-[#2563EB] border-[3px] border-[#0F172A] shadow-[3px_3px_0px_#0F172A] font-arcade text-xl text-white tracking-wider -rotate-2">
                DEV MODE
              </span>
            </div>

            {/* CHUNKY DARK-BEZEL RETRO ARCADE SCREEN */}
            <div className="relative rounded-[14px] border-[6px] border-[#1E293B] bg-[#0F172A] p-1.5 shadow-[inset_0_0_0_2px_#0F172A]">
              <div className="relative rounded-[8px] y2k-arcade-screen overflow-hidden min-h-[400px] sm:min-h-[440px] flex flex-col justify-center">
                {/* Twinkling Corner Pixel Sparkles inside Screen */}
                <PixelSparkleTwinkle className="absolute top-6 left-7 opacity-90 animate-led-blink" />
                <PixelSparkleTwinkle className="absolute top-12 right-10 opacity-85 animate-pixel-bob" />
                <PixelSparkleTwinkle className="absolute bottom-10 left-12 opacity-80 animate-pixel-bob" />
                <PixelSparkleTwinkle className="absolute bottom-8 right-12 opacity-90 animate-led-blink" />

                <AnimatePresence mode="wait">
                  {/* ========= SCREEN STATE 1: GATE ("WANNA SEE THE FACE CARD?") ========= */}
                  {screenMode === 'gate' && (
                    <motion.div
                      key="gate"
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.14 } }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 px-5 sm:px-10 py-12 sm:py-14 flex flex-col items-center text-center"
                    >
                      {/* Stacked Arcade Title Matching PRESS / START Reference */}
                      <div className="relative inline-flex flex-col items-center">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <h2
                            id="about-heading"
                            className="font-arcade text-5xl xs:text-6xl sm:text-7xl text-[#FFFFFF] pixel-title-shadow leading-[0.94] tracking-wide italic"
                          >
                            WANNA SEE
                            <span className="block text-[#FDE047] mt-1">THE FACE CARD?</span>
                          </h2>
                        </div>

                        <p className="mt-4 inline-block px-3.5 py-1 bg-[#0F172A]/85 text-white border-2 border-white/40 font-pixel text-sm sm:text-base tracking-wide">
                          CERTIFIED MAIN CHARACTER CHECK · 4 REAL SHOTS
                        </p>
                      </div>

                      {/* Twin Chunky 3D-Beveled Arcade Gem Buttons (Matching START & APPLY!) */}
                      <div className="mt-8 sm:mt-9 grid grid-cols-1 xs:grid-cols-2 gap-4 w-full max-w-lg items-stretch">
                        <button
                          type="button"
                          onClick={handleReveal}
                          className="pixel-gem-btn w-full min-h-[58px] px-5 py-3 bg-[#EC4899] hover:bg-[#DB2777] text-white font-arcade text-2xl sm:text-[1.7rem] tracking-wider whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
                        >
                          BET, SHOW ME
                        </button>

                        <button
                          type="button"
                          onClick={handleSkip}
                          className="pixel-gem-btn w-full min-h-[58px] px-5 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-arcade text-2xl sm:text-[1.7rem] tracking-wider whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
                        >
                          NAH, SKIP
                        </button>
                      </div>

                      {/* Tiny Arcade Footer Stamp (Homage to Copyright Line in Reference) */}
                      <p className="mt-8 font-pixel text-xs sm:text-sm text-white pixel-title-shadow tracking-wider">
                        © RAZIEF.DEV PURWAKARTA · ALL VIBES RESERVED.
                      </p>
                    </motion.div>
                  )}

                  {/* ========= SCREEN STATE 2: CHEEKY SKIP RESPONSE ========= */}
                  {screenMode === 'skipped' && (
                    <motion.div
                      key="skipped"
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.14 } }}
                      transition={{ duration: 0.24 }}
                      className="relative z-10 px-6 sm:px-10 py-12 flex flex-col items-center text-center"
                    >
                      <h2
                        id="about-heading"
                        className="font-arcade text-4xl sm:text-5xl text-[#FDE047] pixel-title-shadow leading-none"
                      >
                        AIGHT, FAIR ENOUGH.
                      </h2>
                      <p className="mt-5 max-w-lg bg-[#0F172A]/90 text-white border-[3px] border-[#0F172A] px-5 py-4 text-sm sm:text-base leading-relaxed">
                        Straight to business, respect. Scroll right down for the 16 official tech
                        logos and live Raspberry Pi GPIO lab, or tap below if curiosity wins.
                      </p>

                      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={handleReveal}
                          className="pixel-gem-btn min-h-[50px] px-6 py-2.5 bg-[#EC4899] text-white font-arcade text-2xl tracking-wide focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
                        >
                          OKAY FINE, SHOW ME
                        </button>
                        <button
                          type="button"
                          onClick={() => setScreenMode('gate')}
                          className="pixel-gem-btn inline-flex items-center gap-2 min-h-[50px] px-5 py-2.5 bg-[#1D4ED8] text-white font-pixel text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
                        >
                          <RotateCcw className="w-4 h-4" aria-hidden="true" />
                          <span>RESET</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ========= SCREEN STATE 3: UNLOCKED 4-PHOTO FACE CARD GALLERY ========= */}
                  {screenMode === 'reveal' && (
                    <motion.div
                      key="reveal"
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.14 } }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 p-4 sm:p-6 md:p-7"
                    >
                      {/* Top Unlocked Arcade HUD Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 bg-[#0F172A] text-white px-4 py-2.5 border-2 border-white/25">
                        <div className="flex items-center gap-2.5">
                          <span className="w-2.5 h-2.5 bg-[#4ADE80] animate-led-blink" aria-hidden="true" />
                          <h2
                            id="about-heading"
                            className="font-arcade text-xl sm:text-2xl text-[#FDE047] leading-none"
                          >
                            FACE CARD UNLOCKED · 0{activePhotoIndex + 1}/0{FACE_CARD_PHOTOS.length}
                          </h2>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setRetroFilter((prev) => !prev)}
                            aria-pressed={retroFilter}
                            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                              retroFilter
                                ? 'bg-[#EC4899] text-white border-white'
                                : 'bg-[#1E293B] text-slate-100 border-slate-500 hover:bg-[#334155]'
                            }`}
                          >
                            <Camera className="w-4 h-4" aria-hidden="true" />
                            <span>{retroFilter ? 'RETRO ON' : 'RETRO FX'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setScreenMode('gate')}
                            aria-label="Kembali ke layar Press Start"
                            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1 bg-[#1E293B] hover:bg-[#FDE047] hover:text-[#0F172A] text-white border-2 border-slate-500 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            <RotateCcw className="w-4 h-4" aria-hidden="true" />
                            <span>BACK</span>
                          </button>
                        </div>
                      </div>

                      {/* Main Split: 4-Photo Gallery Stage (Left) + Identity & Thumbnails (Right) */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                        {/* Photo Stage */}
                        <div className="md:col-span-6 flex flex-col">
                          <div
                            className="relative w-full aspect-square border-[3px] border-[#0F172A] bg-[#0F172A] overflow-hidden select-none shadow-[4px_4px_0px_#0F172A]"
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                          >
                            {FACE_CARD_PHOTOS.map((p, idx) => (
                              <div
                                key={p.id}
                                className={`absolute inset-0 transition-opacity duration-250 ${
                                  idx === activePhotoIndex
                                    ? 'opacity-100'
                                    : 'opacity-0 pointer-events-none'
                                }`}
                              >
                                <picture>
                                  <source srcSet={p.src} type="image/webp" />
                                  <img
                                    src={p.fallback}
                                    alt={p.alt}
                                    width={p.width}
                                    height={p.height}
                                    loading="lazy"
                                    decoding="async"
                                    className={`object-cover object-top w-full h-full transition-all duration-250 ${
                                      retroFilter ? 'sepia-[0.35] contrast-150 saturate-75' : ''
                                    }`}
                                  />
                                </picture>
                              </div>
                            ))}

                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"
                            />

                            <div className="absolute bottom-3 left-3 right-3 z-10 flex items-end justify-between gap-2">
                              <div>
                                <span className="inline-block px-2.5 py-0.5 bg-[#FDE047] border-2 border-[#0F172A] font-pixel text-sm text-[#0F172A]">
                                  {currentPhoto.tag}
                                </span>
                                <span className="block text-xs sm:text-sm text-white mt-1 drop-shadow-sm">
                                  {currentPhoto.caption}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5 flex-none">
                                <button
                                  type="button"
                                  onClick={prevPhoto}
                                  aria-label="Foto sebelumnya"
                                  className="w-11 h-11 bg-[#FAF9F5] hover:bg-[#FDE047] border-2 border-[#0F172A] text-[#0F172A] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={nextPhoto}
                                  aria-label="Foto berikutnya"
                                  className="w-11 h-11 bg-[#FAF9F5] hover:bg-[#FDE047] border-2 border-[#0F172A] text-[#0F172A] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Column: 4 Thumbnail Picker + Developer Profile Card */}
                        <div className="md:col-span-6 flex flex-col justify-between gap-4">
                          {/* 4 Thumbnail Buttons */}
                          <div className="bg-[#FAF9F5] border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] p-3.5">
                            <span className="block font-pixel text-sm text-[#1D4ED8] mb-2.5">
                              PICK A SHOT (4 PHOTOS)
                            </span>
                            <div className="grid grid-cols-4 gap-2">
                              {FACE_CARD_PHOTOS.map((p, idx) => {
                                const selected = idx === activePhotoIndex
                                return (
                                  <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => {
                                      setActivePhotoIndex(idx)
                                      playSwipeSfx()
                                    }}
                                    aria-pressed={selected}
                                    aria-label={`Lihat foto ${p.tag}`}
                                    className={`relative aspect-square border-[3px] overflow-hidden transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                                      selected
                                        ? 'border-[#EC4899] scale-105 shadow-[3px_3px_0px_#0F172A]'
                                        : 'border-[#0F172A] opacity-75 hover:opacity-100'
                                    }`}
                                  >
                                    <picture>
                                      <source srcSet={p.src} type="image/webp" />
                                      <img
                                        src={p.fallback}
                                        alt=""
                                        aria-hidden="true"
                                        width={96}
                                        height={96}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover object-top"
                                      />
                                    </picture>
                                  </button>
                                )
                              })}
                            </div>
                          </div>

                          {/* Crisp High-Contrast Dev Profile Specs */}
                          <div className="flex-1 bg-[#FAF9F5] border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] p-4 flex flex-col justify-between">
                            <dl className="divide-y-2 divide-[#0F172A]/10">
                              {QUICK_STATS.map((row) => (
                                <div
                                  key={row.label}
                                  className="py-2 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3 text-sm"
                                >
                                  <dt className="font-pixel text-sm text-[#1D4ED8] flex-none">
                                    {row.label}
                                  </dt>
                                  <dd className="text-[#0F172A] text-right">{row.value}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </PixelReveal>

        {/* =================================================================
            BEAT 2: COMPACT INTERACTIVE RASPBERRY PI GPIO & 8-BIT SYNTH BAR
           ================================================================= */}
        <PixelReveal variant="up" className="pixel-window-dark bg-[#0F172A] text-white p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-12 h-12 bg-[#15803D] border-2 border-[#4ADE80] flex items-center justify-center flex-none">
                <Cpu className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-arcade text-2xl sm:text-3xl text-[#FEF08A] leading-none">
                  RASPBERRY PI LAB &amp; 8-BIT SYNTH
                </h3>
                <p className="text-sm text-slate-200 mt-1">
                  Eksperimen hardware IoT, Linux, dan Web Audio synth: uji sakelar LED GPIO atau nyalakan melodi 8-bit.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setGpioGreen((v) => !v)
                  playSwipeSfx()
                }}
                aria-pressed={gpioGreen}
                className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-1.5 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  gpioGreen
                    ? 'bg-[#15803D] text-white border-[#4ADE80]'
                    : 'bg-slate-800 text-slate-200 border-slate-600 hover:text-white'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 border border-[#0F172A] ${
                    gpioGreen ? 'bg-[#4ADE80] animate-led-blink' : 'bg-slate-600'
                  }`}
                  aria-hidden="true"
                />
                <span>GPIO 17: {gpioGreen ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setGpioBlue((v) => !v)
                  playSwipeSfx()
                }}
                aria-pressed={gpioBlue}
                className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-1.5 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  gpioBlue
                    ? 'bg-[#1D4ED8] text-white border-[#38BDF8]'
                    : 'bg-slate-800 text-slate-200 border-slate-600 hover:text-white'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 border border-[#0F172A] ${
                    gpioBlue ? 'bg-[#38BDF8] animate-led-blink' : 'bg-slate-600'
                  }`}
                  aria-hidden="true"
                />
                <span>GPIO 27: {gpioBlue ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={toggleBoombox}
                aria-pressed={isPlayingMusic}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-1.5 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isPlayingMusic
                    ? 'bg-[#4ADE80] text-[#0F172A] border-[#0F172A]'
                    : 'bg-[#FDE047] text-[#0F172A] border-[#0F172A] hover:bg-white'
                }`}
              >
                {isPlayingMusic ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>PAUSE 8-BIT</span>
                  </>
                ) : (
                  <>
                    <Music className="w-4 h-4" aria-hidden="true" />
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>PLAY SYNTH</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </PixelReveal>

        {/* =================================================================
            BEAT 3: OFFICIAL PROGRAMMING LANGUAGES & TOOLS (16 Real Official SVGs)
           ================================================================= */}
        <PixelReveal variant="up" className="pixel-window bg-white p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-7 border-b-2 border-[#111827]/15">
            <div>
              <h3 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
                BAHASA PEMROGRAMAN &amp; TOOLS
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 mt-2">
                Teknologi utama yang saya pakai sehari-hari untuk web, mobile, database, dan Raspberry Pi IoT.
              </p>
            </div>
            <span className="font-pixel text-sm text-[#1D4ED8] flex-none">
              16 OFFICIAL STACK
            </span>
          </div>

          <StaggerGroup
            stagger={0.04}
            className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-3.5 sm:gap-4"
          >
            {CORE_TECH_STACK.map((tech) => (
              <StaggerItem key={tech.id} variant="pop">
                <div className="h-full bg-[#FAF9F5] border-2 border-[#111827]/25 p-3.5 flex flex-col items-center justify-center text-center transition-transform duration-150 hover:-translate-y-1 hover:border-[#111827] hover:bg-[#FEF9C3]">
                  <div className="w-12 h-12 bg-white border border-[#111827]/15 flex items-center justify-center p-2 mb-2.5">
                    <img
                      src={tech.src}
                      alt={`Logo resmi ${tech.name}`}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <span className="font-pixel text-sm text-[#111827] leading-tight">
                    {tech.name}
                  </span>
                  <span className="text-[11px] text-neutral-700 mt-0.5">
                    {tech.category}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </PixelReveal>
      </div>
    </section>
  )
}
