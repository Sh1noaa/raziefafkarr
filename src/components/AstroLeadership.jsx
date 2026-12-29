import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { playCoinSfx, playJumpSfx, playSwipeSfx } from '../utils/retroSfx'
import { PixelReveal } from './PixelMotion'

const LEADERSHIP_MISSIONS = [
  {
    id: 'pasusja',
    num: '01',
    shortTab: 'PASUSJA',
    code: 'CADET-01',
    title: 'Ketua Umum PASUSJA',
    org: 'PASUSJA · Ketarunaan SMKN 2 Purwakarta',
    scale: 'Ketarunaan & Komando Utama',
    period: '2026',
    tag: 'KETARUNAAN LEAD',
    detail:
      'Memimpin ketarunaan 1.600 siswa di lingkungan sekolah, mengelola sistem kedisiplinan, alur operasional, serta komando lapangan PASUSJA.',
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
    org: 'Pramuka Garuda Penegak · Purwakarta',
    scale: 'Se-Kecamatan hingga Se-Kabupaten',
    period: '2026',
    tag: 'KAB. PURWAKARTA',
    detail:
      'Memegang amanah ketua Pramuka Garuda Penegak tingkat Kecamatan Purwakarta hingga Kabupaten Purwakarta dengan standar keteladanan, kepemimpinan, dan pengabdian.',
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
      <rect x="2" y="2" width="1" height="1" fill="#FFFFFF" />
      <rect x="3" y="3" width="1" height="1" fill="#FFFFFF" />
    </svg>
  )
}

// 3D-Angled Isometric Cyan Pixel Starfighter (Hover-Only 3D Tilt & Thruster Flare, Zero Combat)
function Pixel3DCruiseShip({ isHovered }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-full h-full pixelated select-none drop-shadow-[6px_10px_0px_rgba(2,6,23,0.75)]"
      aria-hidden="true"
    >
      {/* Twin Blazing Golden-Orange Thruster Exhaust Plumes (Flare smoothly on hover!) */}
      <g className={isHovered ? 'opacity-100' : 'opacity-90'}>
        <polygon
          points={isHovered ? '34,82 44,88 12,120 2,114' : '34,82 44,88 19,115 10,109'}
          fill="#FACC15"
        />
        <polygon
          points={isHovered ? '36,83 42,87 17,114 11,110' : '36,83 42,87 23,108 17,104'}
          fill="#FEF9C3"
        />
        <polygon points="33,80 43,86 35,95 26,89" fill="#F97316" />

        <polygon
          points={isHovered ? '64,95 73,99 48,120 39,116' : '64,95 73,99 55,116 46,112'}
          fill="#FACC15"
        />
        <polygon
          points={isHovered ? '66,96 71,98 51,116 46,114' : '66,96 71,98 57,111 52,109'}
          fill="#FEF9C3"
        />
        <polygon points="62,93 71,97 64,105 56,101" fill="#F97316" />
      </g>

      {/* Far Right Swept Wing */}
      <polygon points="74,44 96,68 82,88 64,74" fill="#0F172A" />
      <polygon points="75,48 92,68 81,84 67,72" fill="#0284C7" />
      <polygon points="76,52 88,67 80,79 70,70" fill="#38BDF8" />

      {/* Tall Swept Left Hero Wing */}
      <polygon points="22,12 56,42 42,74 26,64" fill="#0F172A" />
      <polygon points="25,17 53,43 41,70 29,61" fill="#A5F3FC" />
      <polygon points="27,22 49,43 40,63 32,57" fill="#67E8F9" />
      <polygon points="31,34 40,42 36,52 29,46" fill="#64748B" />
      <rect x="20" y="10" width="9" height="4" fill="#E0F2FE" />
      <rect x="44" y="28" width="7" height="3" fill="#0284C7" />

      {/* Main 3D Angled Fuselage Body */}
      <polygon points="72,28 84,36 68,86 38,76 50,42" fill="#0F172A" />
      <polygon points="71,32 80,38 66,82 42,74 52,44" fill="#A5F3FC" />
      <polygon points="71,32 76,36 64,76 50,70 57,46" fill="#E0F2FE" />
      <polygon points="72,28 79,34 73,42 66,36" fill="#FFFFFF" />

      {/* Armored Belly & Twin Thruster Nacelles */}
      <polygon points="40,72 68,82 62,96 34,84" fill="#1E293B" />
      <polygon points="44,75 63,82 59,92 40,84" fill="#475569" />
      <rect x="47" y="79" width="5" height="5" fill="#7DD3FC" />
      <rect x="54" y="82" width="5" height="5" fill="#7DD3FC" />

      {/* Glowing Cyan Thruster Rings */}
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

// Mini Pixel Plumber Hero (Facing Right by Default; Flips via scaleX)
function PixelMarioSprite({ pose, frame }) {
  const isStartled = pose === 'startled'
  const isPunching = pose === 'fighting' && frame === 1
  const isRunning = pose === 'running' || pose === 'returning'

  return (
    <svg viewBox="0 0 16 18" className="w-10 h-11 sm:w-11 sm:h-12 pixelated block" aria-hidden="true">
      {/* Red Cap + White Emblem + Visor */}
      <rect x="4" y="1" width="7" height="2" fill="#DC2626" />
      <rect x="3" y="3" width="10" height="2" fill="#DC2626" />
      <rect x="7" y="2" width="2" height="1" fill="#FFFFFF" />
      <rect x="11" y="3" width="3" height="1" fill="#991B1B" />

      {/* Hair & Face */}
      <rect x="3" y="5" width="3" height="3" fill="#78350F" />
      <rect x="4" y="5" width="7" height="4" fill="#FDBA74" />
      <rect x="10" y="6" width="3" height="2" fill="#FDBA74" />
      <rect x="3" y="6" width="2" height="2" fill="#78350F" />

      {/* Eyes (Wide Shocked Upward Gaze when Startled!) */}
      {isStartled ? (
        <>
          <rect x="8" y="4" width="3" height="3" fill="#FFFFFF" />
          <rect x="9" y="4" width="1" height="2" fill="#0F172A" />
          <rect x="9" y="8" width="2" height="1" fill="#7F1D1D" />
        </>
      ) : (
        <>
          <rect x="9" y="5" width="1" height="2" fill="#0F172A" />
          {/* Iconic Mustache */}
          <rect x="8" y="8" width="4" height="1" fill="#451A03" />
          <rect x="9" y="7" width="1" height="1" fill="#451A03" />
        </>
      )}

      {/* Torso: Red Shirt + Blue Overalls + Gold Buttons */}
      <rect x="4" y="9" width="7" height="5" fill="#DC2626" />
      <rect x="5" y="10" width="5" height="4" fill="#2563EB" />
      <rect x="6" y="11" width="1" height="1" fill="#FACC15" />
      <rect x="9" y="11" width="1" height="1" fill="#FACC15" />

      {/* Arms / Gloves per Pose */}
      {isStartled ? (
        <>
          <rect x="1" y="6" width="3" height="3" fill="#DC2626" />
          <rect x="1" y="4" width="2" height="2" fill="#FFFFFF" />
          <rect x="11" y="6" width="3" height="3" fill="#DC2626" />
          <rect x="13" y="4" width="2" height="2" fill="#FFFFFF" />
        </>
      ) : isPunching ? (
        <>
          <rect x="3" y="10" width="2" height="2" fill="#DC2626" />
          <rect x="11" y="9" width="3" height="2" fill="#DC2626" />
          <rect x="13" y="8" width="3" height="3" fill="#FFFFFF" />
        </>
      ) : isRunning && frame === 0 ? (
        <>
          <rect x="2" y="10" width="2" height="2" fill="#FFFFFF" />
          <rect x="11" y="9" width="3" height="2" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <rect x="2" y="10" width="2" height="2" fill="#DC2626" />
          <rect x="11" y="10" width="2" height="2" fill="#FFFFFF" />
        </>
      )}

      {/* Legs & Brown Boots per Pose */}
      {isStartled ? (
        <>
          <rect x="4" y="14" width="3" height="2" fill="#1D4ED8" />
          <rect x="9" y="14" width="3" height="2" fill="#1D4ED8" />
          <rect x="3" y="15" width="3" height="2" fill="#78350F" />
          <rect x="10" y="15" width="3" height="2" fill="#78350F" />
        </>
      ) : isRunning ? (
        frame === 0 ? (
          <>
            <rect x="2" y="14" width="3" height="2" fill="#1D4ED8" />
            <rect x="10" y="14" width="3" height="2" fill="#1D4ED8" />
            <rect x="1" y="15" width="3" height="2" fill="#78350F" />
            <rect x="11" y="16" width="4" height="2" fill="#78350F" />
          </>
        ) : (
          <>
            <rect x="5" y="14" width="2" height="2" fill="#1D4ED8" />
            <rect x="8" y="14" width="2" height="2" fill="#1D4ED8" />
            <rect x="4" y="16" width="3" height="2" fill="#78350F" />
            <rect x="8" y="15" width="3" height="2" fill="#78350F" />
          </>
        )
      ) : isPunching ? (
        <>
          <rect x="4" y="14" width="3" height="2" fill="#1D4ED8" />
          <rect x="9" y="14" width="3" height="2" fill="#1D4ED8" />
          <rect x="3" y="16" width="4" height="2" fill="#78350F" />
          <rect x="10" y="15" width="4" height="2" fill="#78350F" />
        </>
      ) : (
        <>
          <rect x="4" y="14" width="3" height="2" fill="#1D4ED8" />
          <rect x="8" y="14" width="3" height="2" fill="#1D4ED8" />
          <rect x="3" y="16" width="4" height="2" fill="#78350F" />
          <rect x="8" y="16" width="4" height="2" fill="#78350F" />
        </>
      )}
    </svg>
  )
}

// Mini Spiky-Shell Koopa-Boss Pixel Rival (Facing Right by Default; Flips via scaleX)
function PixelRivalSprite({ pose, frame }) {
  const isStartled = pose === 'startled'
  const isSwiping = pose === 'fighting' && frame === 0
  const isRunning = pose === 'running' || pose === 'returning'

  return (
    <svg viewBox="0 0 18 18" className="w-11 h-11 sm:w-12 sm:h-12 pixelated block" aria-hidden="true">
      {/* Fiery Red Crest + Horns */}
      <rect x="6" y="1" width="4" height="2" fill="#EF4444" />
      <rect x="5" y="2" width="2" height="2" fill="#DC2626" />
      <rect x="10" y="2" width="2" height="2" fill="#FFFFFF" />

      {/* Spiky Green Boss Shell on Back */}
      <rect x="2" y="6" width="6" height="8" fill="#16A34A" />
      <rect x="3" y="7" width="4" height="6" fill="#22C55E" />
      <rect x="1" y="7" width="2" height="2" fill="#FEF3C7" />
      <rect x="0" y="10" width="2" height="2" fill="#FEF3C7" />
      <rect x="1" y="13" width="2" height="1" fill="#FEF3C7" />

      {/* Head & Golden Snout */}
      <rect x="7" y="3" width="6" height="5" fill="#15803D" />
      <rect x="11" y="5" width="5" height="4" fill="#F59E0B" />
      <rect x="12" y="6" width="3" height="2" fill="#FDE047" />

      {/* Eyes (Wide Shocked Upward Eyes when Startled, Fierce Red Brow when Fighting!) */}
      {isStartled ? (
        <>
          <rect x="9" y="4" width="3" height="3" fill="#FFFFFF" />
          <rect x="10" y="4" width="1" height="2" fill="#0F172A" />
          <rect x="12" y="8" width="3" height="2" fill="#991B1B" />
        </>
      ) : (
        <>
          <rect x="9" y="4" width="3" height="1" fill="#EF4444" />
          <rect x="10" y="5" width="2" height="2" fill="#FFFFFF" />
          <rect x="11" y="5" width="1" height="2" fill="#0F172A" />
          <rect x="13" y="8" width="2" height="1" fill="#FFFFFF" />
        </>
      )}

      {/* Armored Cream Belly + Gold Torso */}
      <rect x="7" y="8" width="6" height="6" fill="#F59E0B" />
      <rect x="9" y="9" width="4" height="5" fill="#FEF3C7" />
      <rect x="9" y="11" width="4" height="1" fill="#D97706" />

      {/* Claws per Pose */}
      {isStartled ? (
        <>
          <rect x="12" y="5" width="3" height="2" fill="#F59E0B" />
          <rect x="14" y="3" width="2" height="2" fill="#FFFFFF" />
          <rect x="5" y="4" width="2" height="2" fill="#FFFFFF" />
        </>
      ) : isSwiping ? (
        <>
          <rect x="12" y="9" width="4" height="2" fill="#F59E0B" />
          <rect x="15" y="8" width="3" height="3" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <rect x="12" y="10" width="3" height="2" fill="#F59E0B" />
          <rect x="14" y="10" width="2" height="2" fill="#FFFFFF" />
        </>
      )}

      {/* Feet / Stomping Stride */}
      {isStartled ? (
        <>
          <rect x="5" y="14" width="3" height="2" fill="#D97706" />
          <rect x="11" y="14" width="3" height="2" fill="#D97706" />
          <rect x="4" y="15" width="2" height="2" fill="#FFFFFF" />
          <rect x="13" y="15" width="2" height="2" fill="#FFFFFF" />
        </>
      ) : isRunning ? (
        frame === 0 ? (
          <>
            <rect x="3" y="14" width="4" height="2" fill="#D97706" />
            <rect x="11" y="15" width="4" height="3" fill="#D97706" />
            <rect x="14" y="16" width="2" height="2" fill="#FFFFFF" />
          </>
        ) : (
          <>
            <rect x="6" y="15" width="3" height="3" fill="#D97706" />
            <rect x="10" y="14" width="3" height="2" fill="#D97706" />
            <rect x="8" y="16" width="2" height="2" fill="#FFFFFF" />
          </>
        )
      ) : (
        <>
          <rect x="5" y="14" width="4" height="4" fill="#D97706" />
          <rect x="10" y="14" width="4" height="4" fill="#D97706" />
          <rect x="8" y="16" width="1" height="2" fill="#FFFFFF" />
          <rect x="13" y="16" width="1" height="2" fill="#FFFFFF" />
        </>
      )}
    </svg>
  )
}

// Crisp Pixel "!" Shock Bubble Appearing Above Startled Characters Looking at Clicked Button
function PixelShockBadge({ facing }) {
  return (
    <div
      className="pointer-events-none flex flex-col items-center mb-0.5"
      style={{ transform: `translateX(${facing * 4}px)` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 12 12" className="w-5 h-5 pixelated">
        <rect x="1" y="1" width="10" height="8" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
        <rect x="5" y="2" width="2" height="4" fill="#B91C1C" />
        <rect x="5" y="7" width="2" height="1.5" fill="#B91C1C" />
        <rect x={facing > 0 ? '7' : '3'} y="9" width="2" height="2" fill="#FACC15" />
      </svg>
    </div>
  )
}

// Comic Pixel Impact Sparks Between Mario & Rival During Play-Fight
function PixelClashBurst({ frame }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`w-6 h-6 pixelated transition-transform duration-75 ${frame === 1 ? 'scale-110' : 'scale-90'}`}
      aria-hidden="true"
    >
      <rect x="9" y="1" width="2" height="4" fill="#FACC15" />
      <rect x="9" y="15" width="2" height="4" fill="#FACC15" />
      <rect x="1" y="9" width="4" height="2" fill="#FACC15" />
      <rect x="15" y="9" width="4" height="2" fill="#FACC15" />
      <rect x="4" y="4" width="2" height="2" fill="#F97316" />
      <rect x="14" y="4" width="2" height="2" fill="#F97316" />
      <rect x="4" y="14" width="2" height="2" fill="#F97316" />
      <rect x="14" y="14" width="2" height="2" fill="#F97316" />
      <rect x="7" y="7" width="6" height="6" fill={frame === 1 ? '#FFFFFF' : '#FDE047'} />
    </svg>
  )
}

// Pixel Dust Puff Kicked Up Behind Sprinting Boots
function PixelDustPuff({ frame }) {
  return (
    <svg viewBox="0 0 10 8" className="w-3.5 h-3 pixelated opacity-80" aria-hidden="true">
      <rect x={frame === 0 ? '1' : '3'} y="3" width="4" height="3" fill="#CBD5E1" />
      <rect x={frame === 0 ? '5' : '0'} y="5" width="3" height="2" fill="#94A3B8" />
    </svg>
  )
}

// Interactive Brick-Floor Brawl Arena:
// - Idle: Mini Mario & Rival play-fighting on top of the bricks (*POW!* sparks)
// - On ANY button click: BOTH freeze right in place, startled hop with "!", look toward clicked button, then scatter running!
// - Clicking AGAIN while running: IMMEDIATELY stops their run, startled + look toward new button again, then run again!
function ArcadeFloorBrawl({ clickSignal, prefersReducedMotion }) {
  const stageRef = useRef(null)
  const lastSignalTickRef = useRef(0)
  const simRef = useRef({
    mode: 'fighting',
    marioX: 46,
    rivalX: 54,
    marioVx: 0,
    rivalVx: 0,
    marioFacing: 1,
    rivalFacing: -1,
    startleStart: 0,
    startleUntil: 0,
    runUntil: 0,
    runFlipParity: 1,
    animFrame: 0,
    marioJumpY: 0,
    rivalJumpY: 0,
    marioShiftX: 0,
    rivalShiftX: 0,
  })

  const [renderSnap, setRenderSnap] = useState({
    mode: 'fighting',
    marioX: 46,
    rivalX: 54,
    marioFacing: 1,
    rivalFacing: -1,
    animFrame: 0,
    marioJumpY: 0,
    rivalJumpY: 0,
    marioShiftX: 0,
    rivalShiftX: 0,
  })

  // React immediately whenever user clicks ANY button in the Leadership Arcade card
  useEffect(() => {
    if (!clickSignal.tick || clickSignal.tick === lastSignalTickRef.current) return
    lastSignalTickRef.current = clickSignal.tick

    const s = simRef.current
    const now = performance.now()

    // Stop any running motion instantly, turn BOTH toward the clicked button, and enter startled stare!
    s.mode = 'startled'
    s.marioVx = 0
    s.rivalVx = 0
    s.marioShiftX = 0
    s.rivalShiftX = 0
    s.marioFacing = clickSignal.targetX >= s.marioX ? 1 : -1
    s.rivalFacing = clickSignal.targetX >= s.rivalX ? 1 : -1
    s.startleStart = now
    s.startleUntil = now + 560
    s.runFlipParity *= -1

    setRenderSnap({
      mode: 'startled',
      marioX: s.marioX,
      rivalX: s.rivalX,
      marioFacing: s.marioFacing,
      rivalFacing: s.rivalFacing,
      animFrame: 0,
      marioJumpY: -10,
      rivalJumpY: -10,
      marioShiftX: 0,
      rivalShiftX: 0,
    })
  }, [clickSignal])

  useEffect(() => {
    if (prefersReducedMotion) return
    let rafId = 0
    let prevTime = performance.now()
    let lastCommit = 0

    const step = (now) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05)
      prevTime = now

      const s = simRef.current
      const stageW = stageRef.current?.clientWidth || 720
      const halfGap = Math.max(2.7, Math.min(8.5, (24 / stageW) * 100))

      if (s.mode === 'fighting') {
        const targetM = 50 - halfGap
        const targetR = 50 + halfGap
        s.marioX += (targetM - s.marioX) * Math.min(1, dt * 10)
        s.rivalX += (targetR - s.rivalX) * Math.min(1, dt * 10)
        s.marioFacing = 1
        s.rivalFacing = -1
        s.animFrame = Math.floor(now / 220) % 2
        s.marioJumpY = s.animFrame === 1 ? -3 : 0
        s.rivalJumpY = s.animFrame === 0 ? -3 : 0
        s.marioShiftX = s.animFrame === 1 ? 3 : -1
        s.rivalShiftX = s.animFrame === 0 ? -3 : 1
      } else if (s.mode === 'startled') {
        const hopProgress = Math.min(1, (now - s.startleStart) / 280)
        const hopY = -Math.sin(hopProgress * Math.PI) * 14
        s.marioJumpY = hopY
        s.rivalJumpY = hopY * 0.92
        s.marioShiftX = 0
        s.rivalShiftX = 0

        if (now >= s.startleUntil) {
          // Transition from startled stare -> panicked scatter run across the brick floor!
          const marioSpeed = Math.max(24, Math.min(58, (235 / stageW) * 100))
          const rivalSpeed = Math.max(22, Math.min(54, (215 / stageW) * 100))

          let mDir = s.marioX < 20 ? 1 : s.marioX > 80 ? -1 : -s.runFlipParity
          let rDir = s.rivalX < 20 ? 1 : s.rivalX > 80 ? -1 : s.runFlipParity
          if (mDir === rDir && Math.abs(s.marioX - s.rivalX) < 16) {
            rDir = -mDir
          }

          s.mode = 'running'
          s.marioVx = mDir * marioSpeed
          s.rivalVx = rDir * rivalSpeed
          s.marioFacing = mDir
          s.rivalFacing = rDir
          s.runUntil = now + 3600
        }
      } else if (s.mode === 'running') {
        s.marioX += s.marioVx * dt
        s.rivalX += s.rivalVx * dt

        if (s.marioX <= 6) {
          s.marioX = 6
          s.marioVx = Math.abs(s.marioVx)
        } else if (s.marioX >= 94) {
          s.marioX = 94
          s.marioVx = -Math.abs(s.marioVx)
        }

        if (s.rivalX <= 6) {
          s.rivalX = 6
          s.rivalVx = Math.abs(s.rivalVx)
        } else if (s.rivalX >= 94) {
          s.rivalX = 94
          s.rivalVx = -Math.abs(s.rivalVx)
        }

        s.marioFacing = s.marioVx >= 0 ? 1 : -1
        s.rivalFacing = s.rivalVx >= 0 ? 1 : -1
        s.animFrame = Math.floor(now / 95) % 2
        s.marioJumpY = s.animFrame === 0 ? -2.5 : 0
        s.rivalJumpY = s.animFrame === 1 ? -2.5 : 0
        s.marioShiftX = 0
        s.rivalShiftX = 0

        if (now >= s.runUntil) {
          s.mode = 'returning'
        }
      } else if (s.mode === 'returning') {
        const returnSpeed = Math.max(16, Math.min(36, (145 / stageW) * 100))
        const targetM = 50 - halfGap
        const targetR = 50 + halfGap
        const diffM = targetM - s.marioX
        const diffR = targetR - s.rivalX

        if (Math.abs(diffM) > 0.5) {
          const stepM = Math.sign(diffM) * Math.min(Math.abs(diffM), returnSpeed * dt)
          s.marioX += stepM
          s.marioFacing = diffM >= 0 ? 1 : -1
        }
        if (Math.abs(diffR) > 0.5) {
          const stepR = Math.sign(diffR) * Math.min(Math.abs(diffR), returnSpeed * dt)
          s.rivalX += stepR
          s.rivalFacing = diffR >= 0 ? 1 : -1
        }

        s.animFrame = Math.floor(now / 130) % 2
        s.marioJumpY = s.animFrame === 0 ? -1.5 : 0
        s.rivalJumpY = s.animFrame === 1 ? -1.5 : 0

        if (Math.abs(targetM - s.marioX) <= 0.6 && Math.abs(targetR - s.rivalX) <= 0.6) {
          s.marioX = targetM
          s.rivalX = targetR
          s.marioFacing = 1
          s.rivalFacing = -1
          s.mode = 'fighting'
        }
      }

      const commitInterval = s.mode === 'fighting' ? 90 : 28
      if (now - lastCommit >= commitInterval) {
        lastCommit = now
        setRenderSnap({
          mode: s.mode,
          marioX: Number(s.marioX.toFixed(2)),
          rivalX: Number(s.rivalX.toFixed(2)),
          marioFacing: s.marioFacing,
          rivalFacing: s.rivalFacing,
          animFrame: s.animFrame,
          marioJumpY: Number(s.marioJumpY.toFixed(1)),
          rivalJumpY: Number(s.rivalJumpY.toFixed(1)),
          marioShiftX: s.marioShiftX,
          rivalShiftX: s.rivalShiftX,
        })
      }

      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [prefersReducedMotion])

  const isFighting = renderSnap.mode === 'fighting'
  const isStartled = renderSnap.mode === 'startled'
  const isRunning = renderSnap.mode === 'running'

  return (
    <div
      ref={stageRef}
      data-floor-state={renderSnap.mode}
      data-mario-facing={renderSnap.marioFacing}
      data-rival-facing={renderSnap.rivalFacing}
      className="relative w-full h-16 sm:h-[74px] overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Center Comic Clash Spark Only While Play-Fighting */}
      {isFighting && (
        <div
          className="absolute bottom-4 -translate-x-1/2 z-20"
          style={{ left: `${((renderSnap.marioX + renderSnap.rivalX) / 2).toFixed(2)}%` }}
        >
          <PixelClashBurst frame={renderSnap.animFrame} />
        </div>
      )}

      {/* Mini Pixel Mario Standing on Brick Floor */}
      <div
        className="absolute bottom-0 z-10 flex flex-col items-center"
        style={{
          left: `${renderSnap.marioX}%`,
          transform: `translate(-50%, ${renderSnap.marioJumpY}px) translateX(${renderSnap.marioShiftX}px)`,
        }}
      >
        {isStartled && <PixelShockBadge facing={renderSnap.marioFacing} />}
        <div className="relative flex items-end">
          {isRunning && renderSnap.marioFacing === 1 && (
            <div className="absolute -left-3.5 bottom-0.5">
              <PixelDustPuff frame={renderSnap.animFrame} />
            </div>
          )}
          <div style={{ transform: `scaleX(${renderSnap.marioFacing})` }}>
            <PixelMarioSprite pose={renderSnap.mode} frame={renderSnap.animFrame} />
          </div>
          {isRunning && renderSnap.marioFacing === -1 && (
            <div className="absolute -right-3.5 bottom-0.5">
              <PixelDustPuff frame={renderSnap.animFrame} />
            </div>
          )}
        </div>
      </div>

      {/* Mini Pixel Spiky-Shell Rival Standing on Brick Floor */}
      <div
        className="absolute bottom-0 z-10 flex flex-col items-center"
        style={{
          left: `${renderSnap.rivalX}%`,
          transform: `translate(-50%, ${renderSnap.rivalJumpY}px) translateX(${renderSnap.rivalShiftX}px)`,
        }}
      >
        {isStartled && <PixelShockBadge facing={renderSnap.rivalFacing} />}
        <div className="relative flex items-end">
          {isRunning && renderSnap.rivalFacing === 1 && (
            <div className="absolute -left-3.5 bottom-0.5">
              <PixelDustPuff frame={renderSnap.animFrame} />
            </div>
          )}
          <div style={{ transform: `scaleX(${renderSnap.rivalFacing})` }}>
            <PixelRivalSprite pose={renderSnap.mode} frame={renderSnap.animFrame} />
          </div>
          {isRunning && renderSnap.rivalFacing === -1 && (
            <div className="absolute -right-3.5 bottom-0.5">
              <PixelDustPuff frame={renderSnap.animFrame} />
            </div>
          )}
        </div>
      </div>
    </div>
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
  const [isJetHovered, setIsJetHovered] = useState(false)
  const [floorSignal, setFloorSignal] = useState({ tick: 0, targetX: 65 })
  const cardRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const activeMission = LEADERSHIP_MISSIONS[activeIdx]

  const notifyFloorButtonClick = (e) => {
    let targetX = 65
    if (cardRef.current && e?.currentTarget) {
      const cardRect = cardRef.current.getBoundingClientRect()
      const btnRect = e.currentTarget.getBoundingClientRect()
      if (cardRect.width > 0) {
        const raw = ((btnRect.left + btnRect.width / 2 - cardRect.left) / cardRect.width) * 100
        targetX = Math.max(5, Math.min(95, Number(raw.toFixed(1))))
      }
    }
    setFloorSignal((prev) => ({ tick: prev.tick + 1, targetX }))
  }

  const selectMission = (idx, e) => {
    setActiveIdx(idx)
    notifyFloorButtonClick(e)
    playJumpSfx()
    setTimeout(() => playCoinSfx(), 80)
  }

  const stepMission = (delta, e) => {
    setActiveIdx((prev) => (prev + delta + LEADERSHIP_MISSIONS.length) % LEADERSHIP_MISSIONS.length)
    notifyFloorButtonClick(e)
    playSwipeSfx()
  }

  const handlePortalPointerMove = (e) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-ny * 24).toFixed(2)),
      ry: Number((nx * 26).toFixed(2)),
    })
  }

  return (
    <div ref={cardRef}>
      <PixelReveal variant="up" className="pixel-window-dark bg-[#1D1F23] text-white overflow-hidden">
        {/* TOP ARCADE LIFE HEADER BAR (Gold Coin Title Left + Crimson Red Nav Strip Right) */}
        <div className="px-5 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b-2 border-white/10">
          <div className="flex items-center gap-3">
            <ArcadeCoin size={30} className={isJetHovered && !prefersReducedMotion ? 'animate-hud-coin' : ''} />
            <div>
              <span className="block font-pixel text-xs text-slate-300 leading-none tracking-widest">
                ARCADE ARCHIVE
              </span>
              <h3 className="font-arcade text-2xl sm:text-3xl text-[#FACC15] leading-none mt-0.5">
                LEADERSHIP ROLES
              </h3>
            </div>
          </div>

          {/* Signature Crimson Red Arcade Nav Bar */}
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
                  onClick={(e) => selectMission(idx, e)}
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

        {/* MAIN ARCADE LIFE SPLIT STAGE: HOVER-ONLY 3D JET (LEFT) + ROLE DISPLAY (RIGHT) */}
        <div className="px-5 sm:px-9 lg:px-12 pt-9 sm:pt-12 pb-3 sm:pb-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT (5 Cols): Jagged Pixel Circle Portal + Hover-Only 3D Tilting Cruiser Jet + Coins/Hearts */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="relative w-[264px] h-[264px] sm:w-[304px] sm:h-[304px]">
              {/* Crisp Offset Pixel-Circle Drop Shadow Silhouette */}
              <div
                aria-hidden="true"
                style={{ clipPath: PIXEL_CIRCLE_CLIP }}
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 bg-[#9CA3AF]/55"
              />

              {/* Strictly Non-Clickable Hover-Only 3D Perspective Portal */}
              <div
                onPointerEnter={() => setIsJetHovered(true)}
                onPointerMove={handlePortalPointerMove}
                onPointerLeave={() => {
                  setIsJetHovered(false)
                  setTilt({ rx: 0, ry: 0 })
                }}
                style={{
                  clipPath: PIXEL_CIRCLE_CLIP,
                  perspective: '900px',
                }}
                className="relative w-full h-full bg-[#060B1E] overflow-hidden select-none"
                aria-hidden="true"
              >
                <div className="pointer-events-none absolute inset-0 border-[6px] border-white/15" />

                {/* 3D Layered Parallax Cosmos + Hover-Reactive Cruising Starfighter */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotateX: tilt.rx,
                          rotateY: tilt.ry,
                          scale: isJetHovered ? 1.06 : 1,
                          y: isJetHovered ? -6 : 0,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 210, damping: 18 }}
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
                    <rect x="84" y="22" width="3" height="2" fill="#E879F9" />
                    <rect x="88" y="26" width="3" height="2" fill="#C084FC" />
                    <rect x="92" y="30" width="3" height="2" fill="#67E8F9" />
                    <rect x="14" y="70" width="3" height="2" fill="#38BDF8" />
                    <rect x="18" y="74" width="3" height="2" fill="#E879F9" />
                  </svg>

                  {/* Hero Z-Layer: 3D-Angled Cruising Cyan Pixel Starfighter (Hover-Only!) */}
                  <div
                    style={{ transform: 'translateZ(42px)' }}
                    className={`w-[78%] h-[78%] ${prefersReducedMotion ? '' : 'animate-pixel-bob'}`}
                  >
                    <Pixel3DCruiseShip isHovered={isJetHovered} />
                  </div>
                </motion.div>

                <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-[#0F172A]/85 border border-[#67E8F9]/60 font-pixel text-xs text-[#67E8F9] whitespace-nowrap">
                  {isJetHovered ? '3D FLIGHT · ACTIVE' : '3D JET · HOVER'}
                </span>
              </div>

              {/* Floating Pixel Coins & Pixel Hearts Orbiting Right Side of Portal */}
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
            {/* Top Row of 5 Crimson Circular Quick-Jump Badges */}
            <div className="flex items-center gap-2.5 mb-5" role="group" aria-label="Nomor urutan jabatan">
              {LEADERSHIP_MISSIONS.map((m, idx) => {
                const selected = idx === activeIdx
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={(e) => selectMission(idx, e)}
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

                <h4 className="font-arcade text-4xl xs:text-5xl sm:text-6xl text-[#FACC15] leading-[0.98] mt-2 tracking-wide">
                  {activeMission.title.toUpperCase()}
                </h4>

                <p className="font-pixel text-lg sm:text-xl text-white mt-2.5 tracking-wide">
                  {activeMission.scale}
                </p>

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

            {/* Interactive Arcade Navigation Controls */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={(e) => stepMission(-1, e)}
                aria-label="Jabatan sebelumnya"
                className="pixel-btn inline-flex items-center justify-center w-11 h-11 bg-[#2B2E35] hover:bg-[#FACC15] hover:text-[#0F172A] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={(e) => stepMission(1, e)}
                aria-label="Jabatan berikutnya"
                className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#FACC15] hover:bg-white text-[#0F172A] font-pixel text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>NEXT ROLE</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* MINI PIXEL MARIO VS RIVAL PLAY-FIGHTING ON THE BRICK GROUND */}
        <ArcadeFloorBrawl clickSignal={floorSignal} prefersReducedMotion={prefersReducedMotion} />

        {/* BOTTOM RED & GOLD ARCADE BRICK FLOOR */}
        <ArcadeBrickFloor />
      </PixelReveal>
    </div>
  )
}
