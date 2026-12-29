import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Rocket } from 'lucide-react'
import { playCoinSfx, playJumpSfx, playSwipeSfx } from '../utils/retroSfx'
import { PixelReveal } from './PixelMotion'

const LEADERSHIP_MISSIONS = [
  {
    id: 'pasusja',
    num: '01',
    shortTab: 'PASUSJA',
    code: 'CADET-01',
    title: 'Leadership Coordinator',
    org: 'School Cadet Program (PASUSJA)',
    scale: '~1.600 Siswa · Sistem & Komando',
    period: '2026',
    tag: 'SYSTEMS LEAD',
    detail:
      'Mengoordinasi sistem kedisiplinan, alur operasional, dan komando lapangan untuk sekitar 1.600 siswa di lingkungan sekolah.',
  },
  {
    id: 'osis',
    num: '02',
    shortTab: 'OSIS',
    code: 'OSIS-02',
    title: 'Sekretaris Umum OSIS',
    org: 'SMK Negeri 2 Purwakarta',
    scale: 'Tata Kelola & Administrasi',
    period: '2025 - 2026',
    tag: 'GOVERNANCE',
    detail:
      'Memimpin administrasi resmi, surat-menyurat, dokumentasi rapat, serta sinkronisasi program kerja antar sekbid OSIS.',
  },
  {
    id: 'gpw',
    num: '03',
    shortTab: 'GPW',
    code: 'GPW-03',
    title: 'Battalion Leader',
    org: 'Gapura Panca Waluya',
    scale: '~200 Peserta · Komando Lapangan',
    period: '2025',
    tag: 'COMMAND',
    detail:
      'Memimpin komando batalyon beranggotakan ~200 peserta dalam pelatihan karakter, ketahanan fisik, dan koordinasi pasukan.',
  },
  {
    id: 'scout',
    num: '04',
    shortTab: 'PRAMUKA',
    code: 'SCOUT-04',
    title: 'Scout Secretary & Pradana',
    org: 'Ambalan Gajah Mada · Pramuka',
    scale: 'Arsip & Operasi Lapangan',
    period: '2025 - 2026',
    tag: 'FIELD OPS',
    detail:
      'Mengelola arsip keanggotaan, korespondensi ambalan, sekaligus memimpin pelaksanaan agenda kepramukaan lapangan.',
  },
  {
    id: 'garuda',
    num: '05',
    shortTab: 'GARUDA',
    code: 'GARUDA-05',
    title: 'Ketua Garuda Penegak',
    org: 'Pramuka Garuda Penegak',
    scale: 'Tingkatan Tertinggi 2026',
    period: '2026',
    tag: 'HONOR RANK',
    detail:
      'Memegang amanah ketua pada tingkatan tertinggi Pramuka Penegak dengan standar keteladanan, kepemimpinan, dan pengabdian.',
  },
]

// Authentic 8-Bit Pixel Stepped Circle Clip Path (Direct Homage to ARCADE LIFE Left Portal!)
const PIXEL_CIRCLE_CLIP =
  'polygon(30% 0%, 70% 0%, 70% 5%, 82% 5%, 82% 11%, 89% 11%, 89% 18%, 95% 18%, 95% 30%, 100% 30%, 100% 70%, 95% 70%, 95% 82%, 89% 82%, 89% 89%, 82% 89%, 82% 95%, 70% 95%, 70% 100%, 30% 100%, 30% 95%, 18% 95%, 18% 89%, 11% 89%, 11% 82%, 5% 82%, 5% 70%, 0% 70%, 0% 30%, 5% 30%, 5% 18%, 11% 18%, 11% 11%, 18% 11%, 18% 5%, 30% 5%)'

// Crisp Pixel Gold Coin (ARCADE LIFE Floating Accent)
function ArcadeCoin({ size = 26, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" className={`pixelated flex-none ${className}`} aria-hidden="true">
      <rect x="4" y="1" width="4" height="1" fill="#78350F" />
      <rect x="2" y="2" width="2" height="1" fill="#78350F" />
      <rect x="8" y="2" width="2" height="1" fill="#78350F" />
      <rect x="1" y="3" width="1" height="6" fill="#78350F" />
      <rect x="10" y="3" width="1" height="6" fill="#78350F" />
      <rect x="2" y="9" width="2" height="1" fill="#78350F" />
      <rect x="8" y="9" width="2" height="1" fill="#78350F" />
      <rect x="4" y="10" width="4" height="1" fill="#78350F" />
      <rect x="4" y="2" width="4" height="8" fill="#F59E0B" />
      <rect x="2" y="3" width="8" height="6" fill="#FACC15" />
      <rect x="3" y="3" width="2" height="2" fill="#FEF9C3" />
      <rect x="5" y="4" width="2" height="4" fill="#B45309" />
      <rect x="5" y="4" width="1" height="3" fill="#FEF08A" />
    </svg>
  )
}

// Crisp Pixel Heart (ARCADE LIFE Floating Accent: full crimson or half silver/red)
function ArcadeHeart({ size = 26, half = false, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 11 10" className={`pixelated flex-none ${className}`} aria-hidden="true">
      <rect x="2" y="1" width="3" height="1" fill={half ? '#CBD5E1' : '#DC2626'} />
      <rect x="6" y="1" width="3" height="1" fill="#DC2626" />
      <rect x="1" y="2" width="4" height="3" fill={half ? '#CBD5E1' : '#EF4444'} />
      <rect x="5" y="2" width="5" height="3" fill="#DC2626" />
      <rect x="2" y="5" width="3" height="2" fill={half ? '#94A3B8' : '#EF4444'} />
      <rect x="5" y="5" width="4" height="2" fill="#B91C1C" />
      <rect x="3" y="7" width="2" height="1" fill={half ? '#94A3B8' : '#DC2626'} />
      <rect x="5" y="7" width="3" height="1" fill="#B91C1C" />
      <rect x="4" y="8" width="1" height="1" fill={half ? '#64748B' : '#991B1B'} />
      <rect x="5" y="8" width="2" height="1" fill="#991B1B" />
      {/* Tiny pixel specular gleam */}
      <rect x="2" y="2" width="1" height="1" fill="#FFFFFF" />
      <rect x="3" y="3" width="1" height="1" fill="#FFFFFF" />
    </svg>
  )
}

// 3D-Angled Isometric Cyan Pixel Starfighter (Direct Homage to ASTRO WARRIOR Cruiser, Zero Combat)
function Pixel3DCruiseShip({ isBoosting }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-full h-full pixelated select-none drop-shadow-[6px_10px_0px_rgba(2,6,23,0.75)]"
      aria-hidden="true"
    >
      {/* Twin Blazing Golden-Orange Thruster Exhaust Plumes (Stretch when boosting!) */}
      <g className={isBoosting ? 'opacity-100' : 'opacity-95'}>
        {/* Left main engine beam */}
        <polygon
          points={isBoosting ? '34,82 44,88 12,120 2,114' : '34,82 44,88 18,116 9,110'}
          fill="#FACC15"
        />
        <polygon
          points={isBoosting ? '36,83 42,87 17,114 11,110' : '36,83 42,87 22,109 16,105'}
          fill="#FEF9C3"
        />
        <polygon points="33,80 43,86 35,95 26,89" fill="#F97316" />

        {/* Right secondary engine beam */}
        <polygon
          points={isBoosting ? '64,95 73,99 48,120 39,116' : '64,95 73,99 54,117 45,113'}
          fill="#FACC15"
        />
        <polygon
          points={isBoosting ? '66,96 71,98 51,116 46,114' : '66,96 71,98 56,112 51,110'}
          fill="#FEF9C3"
        />
        <polygon points="62,93 71,97 64,105 56,101" fill="#F97316" />
      </g>

      {/* Far Right Swept Wing (3D foreshortened side) */}
      <polygon points="74,44 96,68 82,88 64,74" fill="#0F172A" />
      <polygon points="75,48 92,68 81,84 67,72" fill="#0284C7" />
      <polygon points="76,52 88,67 80,79 70,70" fill="#38BDF8" />

      {/* Tall Swept Left Hero Wing (3D angled perspective like Astro Warrior cover!) */}
      <polygon points="22,12 56,42 42,74 26,64" fill="#0F172A" />
      <polygon points="25,17 53,43 41,70 29,61" fill="#A5F3FC" />
      <polygon points="27,22 49,43 40,63 32,57" fill="#67E8F9" />
      {/* Dark grey recessed wing detail strip */}
      <polygon points="31,34 40,42 36,52 29,46" fill="#64748B" />
      {/* Wingtip accent fins */}
      <rect x="20" y="10" width="9" height="4" fill="#E0F2FE" />
      <rect x="44" y="28" width="7" height="3" fill="#0284C7" />

      {/* Main 3D Angled Fuselage Body */}
      <polygon points="72,28 84,36 68,86 38,76 50,42" fill="#0F172A" />
      <polygon points="71,32 80,38 66,82 42,74 52,44" fill="#A5F3FC" />
      <polygon points="71,32 76,36 64,76 50,70 57,46" fill="#E0F2FE" />

      {/* Nose Cone Highlight */}
      <polygon points="72,28 79,34 73,42 66,36" fill="#FFFFFF" />

      {/* Armored Belly & Twin Thruster Nacelles (3D underside depth) */}
      <polygon points="40,72 68,82 62,96 34,84" fill="#1E293B" />
      <polygon points="44,75 63,82 59,92 40,84" fill="#475569" />
      <rect x="47" y="79" width="5" height="5" fill="#7DD3FC" />
      <rect x="54" y="82" width="5" height="5" fill="#7DD3FC" />

      {/* Left & Right Glowing Cyan Thruster Rings */}
      <rect x="33" y="75" width="12" height="9" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
      <rect x="36" y="77" width="6" height="5" fill="#67E8F9" />
      <rect x="61" y="87" width="12" height="9" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
      <rect x="64" y="89" width="6" height="5" fill="#67E8F9" />

      {/* Sleek Cockpit Canopy */}
      <polygon points="62,42 71,47 65,60 56,55" fill="#0F172A" />
      <polygon points="63,44 69,48 64,57 58,53" fill="#1D4ED8" />
      <rect x="63" y="45" width="3" height="3" fill="#93C5FD" />
    </svg>
  )
}

// Bottom Arcade Red & Gold Brick Strip (Exact Homage to ARCADE LIFE Footer Border!)
function ArcadeBrickFloor() {
  return (
    <div className="w-full overflow-hidden leading-none select-none border-t-[3px] border-[#0F172A]" aria-hidden="true">
      <svg viewBox="0 0 640 28" preserveAspectRatio="none" className="w-full h-7 sm:h-8 block pixelated">
        <rect x="0" y="0" width="640" height="28" fill="#7F1D1D" />
        {Array.from({ length: 16 }).map((_, i) => {
          const isGoldBlock = i === 2 || i === 3 || i === 7 || i === 8 || i === 12 || i === 13
          const x = i * 40
          return isGoldBlock ? (
            <g key={i}>
              <rect x={x + 1} y="1" width="38" height="26" fill="#D97706" stroke="#0F172A" strokeWidth="2" />
              <rect x={x + 4} y="4" width="32" height="20" fill="#FACC15" />
              <rect x={x + 4} y="4" width="32" height="4" fill="#FEF08A" />
              <rect x={x + 7} y="7" width="3" height="3" fill="#92400E" />
              <rect x={x + 30} y="7" width="3" height="3" fill="#92400E" />
              <rect x={x + 7} y="19" width="3" height="3" fill="#92400E" />
              <rect x={x + 30} y="19" width="3" height="3" fill="#92400E" />
            </g>
          ) : (
            <g key={i}>
              <rect x={x + 1} y="1" width="38" height="12" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
              <rect x={x + 3} y="3" width="34" height="3" fill="#F87171" />
              <rect x={x + 1} y="15" width="18" height="12" fill="#B91C1C" stroke="#0F172A" strokeWidth="2" />
              <rect x={x + 21} y="15" width="18" height="12" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function AstroLeadership() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [boostPulse, setBoostPulse] = useState(0)
  const [isBoosting, setIsBoosting] = useState(false)
  const boostTimerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const activeMission = LEADERSHIP_MISSIONS[activeIdx]

  useEffect(() => {
    return () => {
      if (boostTimerRef.current) clearTimeout(boostTimerRef.current)
    }
  }, [])

  const triggerJetBoost = (playSound = true) => {
    setBoostPulse((p) => p + 1)
    setIsBoosting(true)
    if (boostTimerRef.current) clearTimeout(boostTimerRef.current)
    boostTimerRef.current = setTimeout(() => setIsBoosting(false), 520)
    if (playSound) {
      playJumpSfx()
      setTimeout(() => playCoinSfx(), 80)
    }
  }

  const selectMission = (idx) => {
    setActiveIdx(idx)
    triggerJetBoost(true)
  }

  const stepMission = (delta) => {
    setActiveIdx((prev) => (prev + delta + LEADERSHIP_MISSIONS.length) % LEADERSHIP_MISSIONS.length)
    triggerJetBoost(true)
  }

  const handlePortalPointerMove = (e) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-ny * 22).toFixed(2)),
      ry: Number((nx * 24).toFixed(2)),
    })
  }

  return (
    <div>
      <PixelReveal variant="up" className="pixel-window-dark bg-[#1D1F23] text-white overflow-hidden">
        {/* TOP ARCADE LIFE HEADER BAR (Gold Coin Title Left + Crimson Red Nav Strip Right) */}
        <div className="px-5 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b-2 border-white/10">
          <div className="flex items-center gap-3">
            <ArcadeCoin size={30} className={isBoosting && !prefersReducedMotion ? 'animate-hud-coin' : ''} />
            <div>
              <span className="block font-pixel text-xs text-slate-300 leading-none tracking-widest">
                ARCADE ARCHIVE
              </span>
              <h3 className="font-arcade text-2xl sm:text-3xl text-[#FACC15] leading-none mt-0.5">
                LEADERSHIP ROLES
              </h3>
            </div>
          </div>

          {/* Signature Crimson Red Arcade Nav Bar (Reference ARCADE LIFE!) */}
          <div
            role="tablist"
            aria-label="Pilih jabatan kepemimpinan"
            className="flex flex-wrap items-center bg-[#B91C1C] border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] p-1 gap-1"
          >
            {LEADERSHIP_MISSIONS.map((m, idx) => {
              const selected = idx === activeIdx
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectMission(idx)}
                  className={`min-h-[44px] px-3.5 py-1.5 font-pixel text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                    selected
                      ? 'bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A]'
                      : 'text-white hover:bg-[#991B1B]'
                  }`}
                >
                  {m.shortTab}
                </button>
              )
            })}
          </div>
        </div>

        {/* MAIN ARCADE LIFE SPLIT STAGE: STEPPED PIXEL CIRCLE 3D CRUISING JET (LEFT) + ROLE DISPLAY (RIGHT) */}
        <div className="px-5 sm:px-9 lg:px-12 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT (5 Cols): Jagged Pixel Circle Portal + Interactive 3D Tilting Cruiser Jet + Coins/Hearts */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="relative w-[264px] h-[264px] sm:w-[304px] sm:h-[304px]">
              {/* Crisp Offset Pixel-Circle Drop Shadow Silhouette (Exact ARCADE LIFE Left Shape!) */}
              <div
                aria-hidden="true"
                style={{ clipPath: PIXEL_CIRCLE_CLIP }}
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 bg-[#9CA3AF]/55"
              />

              {/* Interactive 3D Perspective Portal Button */}
              <button
                type="button"
                onClick={() => triggerJetBoost(true)}
                onPointerMove={handlePortalPointerMove}
                onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
                aria-label="Pesawat 3D interaktif. Arahkan kursor untuk memiringkan atau klik untuk boost"
                style={{
                  clipPath: PIXEL_CIRCLE_CLIP,
                  perspective: '900px',
                }}
                className="group relative w-full h-full bg-[#060B1E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15] overflow-hidden cursor-pointer"
              >
                {/* Inner Crisp White Stepped Rim Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border-[6px] border-white/15"
                />

                {/* 3D Layered Parallax Cosmos + Cruising Starfighter */}
                <motion.div
                  key={boostPulse}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotateX: tilt.rx,
                          rotateY: tilt.ry,
                          scale: isBoosting ? 1.07 : 1,
                          y: isBoosting ? -10 : 0,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  {/* Back Z-Layer: Deep Starfield & Diagonal Cosmic Comets */}
                  <svg
                    viewBox="0 0 120 120"
                    style={{ transform: 'translateZ(-24px)' }}
                    className="absolute inset-0 w-full h-full pixelated pointer-events-none"
                    aria-hidden="true"
                  >
                    <rect x="16" y="18" width="2" height="2" fill="#FFFFFF" />
                    <rect x="92" y="16" width="2" height="2" fill="#67E8F9" />
                    <rect x="26" y="88" width="2" height="2" fill="#FDE047" />
                    <rect x="96" y="84" width="2" height="2" fill="#F472B6" />
                    <rect x="84" y="42" width="2" height="2" fill="#FFFFFF" />
                    <rect x="20" y="54" width="2" height="2" fill="#38BDF8" />
                    <rect x="52" y="14" width="2" height="2" fill="#FDE047" />
                    {/* Diagonal pixel comet streaks (Astro Warrior cosmic feel) */}
                    <rect x="84" y="22" width="3" height="2" fill="#E879F9" />
                    <rect x="88" y="26" width="3" height="2" fill="#C084FC" />
                    <rect x="92" y="30" width="3" height="2" fill="#67E8F9" />
                    <rect x="14" y="70" width="3" height="2" fill="#38BDF8" />
                    <rect x="18" y="74" width="3" height="2" fill="#E879F9" />
                  </svg>

                  {/* Hero Z-Layer: 3D-Angled Cruising Cyan Pixel Starfighter (Zero Combat!) */}
                  <div
                    style={{ transform: 'translateZ(42px)' }}
                    className={`w-[78%] h-[78%] ${prefersReducedMotion ? '' : 'animate-pixel-bob'}`}
                  >
                    <Pixel3DCruiseShip isBoosting={isBoosting} />
                  </div>
                </motion.div>

                <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-[#0F172A]/85 border border-[#67E8F9]/60 font-pixel text-xs text-[#67E8F9] whitespace-nowrap">
                  {isBoosting ? 'TURBO BOOST!' : '3D JET · KLIK / GERAK'}
                </span>
              </button>

              {/* Floating Pixel Coins & Pixel Hearts Orbiting Right Side of Portal (ARCADE LIFE Signature!) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 sm:-right-7 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-20"
              >
                <ArcadeCoin size={28} className={prefersReducedMotion ? '' : 'animate-pixel-bob'} />
                <div className="flex items-center gap-2 -ml-4">
                  <ArcadeHeart size={28} half />
                  <ArcadeHeart size={24} className={prefersReducedMotion ? '' : 'animate-pixel-hop'} />
                </div>
                <ArcadeCoin size={26} />
              </div>
            </div>
          </div>

          {/* RIGHT (7 Cols): ARCADE LIFE Typographic Mission Display */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end text-left lg:text-right">
            {/* Top Row of 5 Crimson Circular Quick-Jump Badges (Homage to ARCADE LIFE Red Dots!) */}
            <div className="flex items-center gap-2.5 mb-5" role="group" aria-label="Nomor urutan jabatan">
              {LEADERSHIP_MISSIONS.map((m, idx) => {
                const selected = idx === activeIdx
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectMission(idx)}
                    aria-pressed={selected}
                    aria-label={`Jabatan ${m.num}: ${m.title}`}
                    className={`w-11 h-11 rounded-full border-2 font-pixel text-sm flex items-center justify-center transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                      selected
                        ? 'bg-[#FACC15] text-[#0F172A] border-[#0F172A] scale-110 shadow-[2px_2px_0px_#0F172A]'
                        : 'bg-[#B91C1C] text-white border-[#0F172A] hover:bg-[#DC2626]'
                    }`}
                  >
                    {m.num}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMission.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10, transition: { duration: 0.1 } }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex flex-col items-start lg:items-end"
              >
                <p className="font-pixel text-sm sm:text-base text-slate-300 tracking-widest uppercase">
                  {activeMission.org} · {activeMission.period}
                </p>

                {/* Signature Arcade Yellow Headline (Matching LOADING... in ARCADE LIFE!) */}
                <h4 className="font-arcade text-4xl xs:text-5xl sm:text-6xl text-[#FACC15] leading-[0.98] mt-2 tracking-wide">
                  {activeMission.title.toUpperCase()}
                </h4>

                <p className="font-pixel text-lg sm:text-xl text-white mt-2.5 tracking-wide">
                  {activeMission.scale}
                </p>

                {/* Signature Crisp Light-Ivory Highlight Strip (Matching "...RETRO GAME DAY" in ARCADE LIFE!) */}
                <div className="mt-4 inline-block bg-[#E5E7EB] text-[#111827] border-2 border-[#0F172A] px-4 py-1.5 shadow-[3px_3px_0px_#0F172A]">
                  <span className="font-pixel text-base sm:text-lg tracking-wider">
                    ... {activeMission.code} · {activeMission.tag}
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                  {activeMission.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Arcade Controls */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => stepMission(-1)}
                aria-label="Jabatan sebelumnya"
                className="pixel-btn inline-flex items-center justify-center w-11 h-11 bg-[#2B2E35] hover:bg-[#FACC15] hover:text-[#0F172A] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => stepMission(1)}
                aria-label="Jabatan berikutnya"
                className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#FACC15] hover:bg-white text-[#0F172A] font-pixel text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>NEXT ROLE</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerJetBoost(true)
                  playSwipeSfx()
                }}
                className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#B91C1C] hover:bg-[#DC2626] text-white font-pixel text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <Rocket className="w-4 h-4" aria-hidden="true" />
                <span>BOOST 3D JET</span>
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM RED & GOLD ARCADE BRICK FLOOR (Exact Homage to ARCADE LIFE Footer!) */}
        <ArcadeBrickFloor />
      </PixelReveal>
    </div>
  )
}
