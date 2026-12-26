import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  GraduationCap,
  Search,
  Sparkles,
  Trophy,
  Star,
  Flag,
  FileText,
  Laptop,
  Compass,
  ShieldCheck,
  Check,
  Droplets,
  Flame,
  X,
  Briefcase,
  Award,
  Download,
  ExternalLink,
} from 'lucide-react'

// Lightweight zero-dependency IntersectionObserver reveal (replaces ~140KB framer-motion)
function Reveal({ children, className = '', delayMs = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

// =========================================================================
// COBALT BLUE FROSTED GLASSMORPHISM UI WIDGETS
// =========================================================================
function FrostedFolderIcon({ className = 'w-7 h-7' }) {
  return (
    <div className={`relative ${className} select-none flex-none`} aria-hidden="true">
      <div className="absolute inset-0 bg-[#0052FF] rounded-lg shadow-xs">
        <div className="absolute -top-1 left-1.5 w-3.5 h-1.5 bg-[#0052FF] rounded-t-sm" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[72%] bg-blue-100/55 border border-white/80 rounded-b-lg rounded-t-sm shadow-xs" />
    </div>
  )
}

function FrostedCalendarIcon({ className = 'w-7 h-7' }) {
  return (
    <div className={`relative ${className} select-none flex-none`} aria-hidden="true">
      <div className="absolute -top-1 left-1.5 w-1.5 h-2 bg-[#0052FF] rounded-full z-10" />
      <div className="absolute -top-1 right-1.5 w-1.5 h-2 bg-[#0052FF] rounded-full z-10" />
      <div className="absolute inset-0 bg-blue-100/55 border border-white/80 rounded-lg shadow-xs flex items-center justify-center pt-1">
        <span className="font-['Inter'] font-extrabold text-[10px] text-[#0052FF] leading-none">31</span>
      </div>
    </div>
  )
}

function FrostedMathIcon({ className = 'w-7 h-7' }) {
  return (
    <div className={`relative ${className} select-none flex-none`} aria-hidden="true">
      <div className="absolute inset-0 bg-[#0052FF] rounded-lg shadow-xs" />
      <div className="absolute -top-0.5 -left-0.5 inset-0 bg-blue-100/60 border border-white/80 rounded-lg shadow-xs grid grid-cols-2 p-1 items-center justify-items-center">
        <span className="text-[7.5px] font-mono font-bold text-[#0052FF] leading-none">×</span>
        <span className="text-[7.5px] font-mono font-bold text-[#0052FF] leading-none">+</span>
        <span className="text-[7.5px] font-mono font-bold text-[#0052FF] leading-none">−</span>
        <span className="text-[7.5px] font-mono font-bold text-[#0052FF] leading-none">=</span>
      </div>
    </div>
  )
}

function FrostedLocationIcon({ className = 'w-7 h-7' }) {
  return (
    <div className={`relative ${className} select-none flex-none`} aria-hidden="true">
      <div className="absolute bottom-0 inset-x-1 h-2.5 bg-[#0052FF] rounded-xs" />
      <div className="absolute -top-1 inset-x-1 bottom-1 bg-blue-100/60 border border-white/80 rounded-t-full rounded-b-md shadow-xs flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-full bg-[#0052FF]" />
      </div>
    </div>
  )
}

function FrostedCommandWidget() {
  return (
    <div className="relative w-20 h-9 select-none pointer-events-none drop-shadow-sm" aria-hidden="true">
      <div className="absolute right-0 top-0 w-12 h-7 bg-[#0052FF] rounded-lg shadow-xs" />
      <div className="absolute left-0 bottom-0 w-15 h-7 bg-blue-100/60 backdrop-blur-sm border border-white/80 rounded-lg shadow-xs flex flex-col justify-center px-2">
        <span className="text-[9px] font-mono font-bold text-[#0052FF] leading-none">⌘</span>
        <span className="text-[7.5px] font-mono text-[#0052FF] font-medium leading-none mt-0.5">command</span>
      </div>
    </div>
  )
}

function FrostedCirclesWidget() {
  return (
    <div className="relative w-12 h-7 select-none pointer-events-none flex items-center drop-shadow-xs" aria-hidden="true">
      <div className="absolute right-0.5 w-5 h-5 rounded-full bg-[#0052FF] shadow-xs" />
      <div className="absolute left-0.5 w-5 h-5 rounded-full bg-blue-100/60 backdrop-blur-sm border border-white/80 shadow-xs" />
    </div>
  )
}

function FrostedCloudSunWidget() {
  return (
    <div className="relative w-14 h-8 select-none pointer-events-none drop-shadow-xs" aria-hidden="true">
      <div className="absolute right-2 top-0.5 w-4 h-4 rounded-full bg-[#0052FF]" />
      <div className="absolute left-0 bottom-0 w-11 h-5.5 bg-blue-100/60 backdrop-blur-sm border border-white/80 rounded-full shadow-xs" />
    </div>
  )
}

// =========================================================================
// REALISTIC OFFICE STATIONERY SVG COMPONENTS
// =========================================================================
function PaperclipIcon({ color = '#EC4899', className = 'w-6 h-12', rotate = 0 }) {
  return (
    <svg
      viewBox="0 0 32 64"
      fill="none"
      className={className}
      style={{ transform: `rotate(${rotate}deg)`, filter: 'drop-shadow(1px 3px 3px rgba(0,0,0,0.16))' }}
      aria-hidden="true"
    >
      <path
        d="M 10 24 L 10 46 C 10 53, 22 53, 22 46 L 22 14 C 22 5, 6 5, 6 14 L 6 48 C 6 59, 26 59, 26 48 L 26 22"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 9.5 24 L 9.5 46 C 9.5 52, 21.5 52, 21.5 46 L 21.5 14 C 21.5 6, 6.5 6, 6.5 14"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function PushPinIcon({ color = '#EC4899', needleColor = '#64748B', className = 'w-7 h-9', rotate = -25 }) {
  const gradId = `pinGrad-${color.replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg
      viewBox="0 0 36 44"
      fill="none"
      className={className}
      style={{ transform: `rotate(${rotate}deg)`, filter: 'drop-shadow(2px 4px 5px rgba(0,0,0,0.2))' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="40%" stopColor={color} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <line x1="18" y1="28" x2="6" y2="42" stroke={needleColor} strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="6,42 8,39 5,40" fill="#334155" />
      <ellipse cx="18" cy="27" rx="9" ry="3.5" fill={color} />
      <path d="M 12 14 C 13 20, 11 25, 10 27 L 26 27 C 25 25, 23 20, 24 14 Z" fill={`url(#${gradId})`} />
      <rect x="11" y="7" width="14" height="7" rx="2" fill={color} />
      <ellipse cx="18" cy="7" rx="7" ry="2.5" fill="#FFFFFF" fillOpacity="0.5" />
      <ellipse cx="17" cy="6.5" rx="5" ry="1.5" fill="#FFFFFF" fillOpacity="0.8" />
    </svg>
  )
}

function BulldogClipIcon({ className = 'w-9 h-9', rotate = 0 }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      style={{ transform: `rotate(${rotate}deg)`, filter: 'drop-shadow(1px 3px 4px rgba(0,0,0,0.18))' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="metalChrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#E2E8F0" />
          <stop offset="70%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="11" r="6.5" fill="none" stroke="url(#metalChrome)" strokeWidth="2.5" />
      <circle cx="20" cy="11" r="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
      <path d="M 17 17 L 15 26 M 23 17 L 25 26" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <path d="M 6 26 L 34 26 C 36 26, 36 33, 34 33 L 6 33 C 4 33, 4 26, 6 26 Z" fill="url(#metalChrome)" stroke="#64748B" strokeWidth="1" />
      <line x1="8" y1="28" x2="32" y2="28" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  )
}

function StationeryPin({ pinType, compact = false }) {
  if (pinType === 'pink-pin') {
    return (
      <div className={`absolute ${compact ? '-top-3 -left-1.5' : '-top-4 -left-2'} z-30 pointer-events-none`}>
        <PushPinIcon color="#FF4081" className={compact ? 'w-6 h-7' : 'w-7 h-9'} rotate={-20} />
      </div>
    )
  }
  if (pinType === 'silver-clip') {
    return (
      <div className={`absolute ${compact ? '-top-3 -left-1' : '-top-4 -left-1'} z-30 pointer-events-none`}>
        <PaperclipIcon color="#94A3B8" className={compact ? 'w-4 h-8' : 'w-5 h-10'} rotate={-10} />
      </div>
    )
  }
  if (pinType === 'green-clip') {
    return (
      <div className={`absolute ${compact ? '-top-3 -left-1' : '-top-4 -left-1'} z-30 pointer-events-none`}>
        <PaperclipIcon color="#84CC16" className={compact ? 'w-4 h-8' : 'w-5 h-10'} rotate={12} />
      </div>
    )
  }
  if (pinType === 'bulldog-clip') {
    return (
      <div className={`absolute ${compact ? '-top-3.5 -left-2' : '-top-4.5 -left-2.5'} z-30 pointer-events-none`}>
        <BulldogClipIcon className={compact ? 'w-6 h-6' : 'w-8 h-8'} rotate={-8} />
      </div>
    )
  }
  return (
    <div className={`absolute ${compact ? '-top-3 -left-1.5' : '-top-4 -left-2'} z-30 pointer-events-none`}>
      <PushPinIcon color="#64748B" needleColor="#334155" className={compact ? 'w-6 h-7' : 'w-7 h-9'} rotate={-25} />
    </div>
  )
}

// =========================================================================
// DATA: SUB-SECTION 1 - ACADEMIC JOURNEY
// =========================================================================
const ACADEMIC_NODES = [
  {
    id: 1,
    position: 'below',
    number: '1',
    school: 'SDIT Al-Manar',
    level: 'Early Education',
    period: '2015 - 2021',
    desc: 'Fondasi dasar karakter, kedisiplinan belajar, dan pembentukan nilai budi pekerti yang kokoh.',
    isPlaceholder: false,
    FrostedWidget: FrostedFolderIcon,
  },
  {
    id: 2,
    position: 'above',
    number: '2',
    school: 'SMP Negeri 1 Purwakarta',
    level: 'Middle School',
    period: '2021 - 2024',
    desc: 'Mulai aktif dalam dinamika organisasi kesiswaan, public speaking, dan kerja sama tim.',
    isPlaceholder: false,
    FrostedWidget: FrostedCalendarIcon,
  },
  {
    id: 3,
    position: 'below',
    number: '3',
    school: 'SMK Negeri 2 Purwakarta',
    level: 'Software Engineering',
    period: '2024 - Present',
    desc: 'Fokus mendalam pada Rekayasa Perangkat Lunak, pengembangan full-stack web dan mobile, serta PKL di Diskominfo Purwakarta.',
    isPlaceholder: false,
    FrostedWidget: FrostedMathIcon,
  },
  {
    id: 4,
    position: 'above',
    number: '4',
    school: '???',
    level: 'Next Chapter',
    period: 'Future Horizon',
    desc: 'Pintu gerbang perguruan tinggi dan eksplorasi skala nasional/internasional yang sedang dipersiapkan.',
    isPlaceholder: true,
    FrostedWidget: FrostedLocationIcon,
  },
]

// =========================================================================
// DATA: PART 1 - LEADERSHIP ORBIT CARDS (Mathematically Non-Overlapping at xl+)
// =========================================================================
const SGE_LEADERSHIP_CARDS = [
  {
    id: 'pasusja',
    code: 'CADET-01',
    title: 'Leadership Coordinator',
    sub: 'School Cadet Program (~1,600 siswa)',
    period: '2026',
    pinType: 'pink-pin',
    icon: Flag,
    keywords: 'pasusja ketua umum cadet leadership coordinator 1600 organisasi 2026',
    theme: {
      outerBg: 'bg-[#FF4D4D]',
      outerBorder: 'border-red-300',
      codeColor: 'text-[#D32F2F]',
      pocketBg: 'bg-[#FF8A80]/75',
      shadow: 'shadow-[0_12px_28px_rgba(255,77,77,0.22)]',
      iconBoxBg: 'bg-red-50 text-red-600 border-red-200/80',
    },
    mark: (
      <div className="flex items-center gap-1 text-[#8B0000]">
        <Droplets className="w-3.5 h-3.5 fill-current" />
        <span className="text-[10px] font-mono font-bold">SYSTEMS</span>
      </div>
    ),
    desktopStyle: 'top-[40%] left-[2.5%] 2xl:left-[4%]',
    delayMs: 120,
  },
  {
    id: 'osis',
    code: 'OSIS-02',
    title: 'Sekretaris Umum OSIS',
    sub: 'SMKN 2 Purwakarta',
    period: '2025 - 2026',
    pinType: 'silver-clip',
    icon: FileText,
    keywords: 'osis sekretaris umum administration governance smkn 2 purwakarta 2025 2026',
    theme: {
      outerBg: 'bg-[#38B6FF]',
      outerBorder: 'border-blue-300',
      codeColor: 'text-[#0284C7]',
      pocketBg: 'bg-[#7DD3FC]/75',
      shadow: 'shadow-[0_12px_28px_rgba(56,182,255,0.22)]',
      iconBoxBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
    },
    mark: (
      <div className="flex items-center gap-1 text-[#0369A1]">
        <Sparkles className="w-3.5 h-3.5 fill-current" />
        <span className="text-[10px] font-mono font-bold">GOVERN</span>
      </div>
    ),
    desktopStyle: 'top-[40%] right-[2.5%] 2xl:right-[4%]',
    delayMs: 160,
  },
  {
    id: 'xtik',
    code: 'GPW-03',
    title: 'Battalion Leader',
    sub: 'Gapura Panca Waluya (~200 peserta)',
    period: '2025',
    pinType: 'green-clip',
    icon: Laptop,
    keywords: 'battalion leader gapura panca waluya jawa barat 200 xtik tech 2025',
    theme: {
      outerBg: 'bg-[#FFD600]',
      outerBorder: 'border-yellow-400',
      codeColor: 'text-[#B45309]',
      pocketBg: 'bg-[#FDE047]/80',
      shadow: 'shadow-[0_12px_28px_rgba(255,214,0,0.25)]',
      iconBoxBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
    },
    mark: (
      <div className="flex items-center gap-1 text-[#78350F]">
        <Flame className="w-3.5 h-3.5 fill-current text-emerald-600" />
        <span className="text-[10px] font-mono font-bold">DEV SPRINT</span>
      </div>
    ),
    desktopStyle: 'top-[6%] left-[6%] 2xl:left-[9%]',
    delayMs: 80,
  },
  {
    id: 'gajah-mada',
    code: 'SCOUT-04',
    title: 'Scout Secretary & Pradana',
    sub: 'Admin Records & Correspondence',
    period: '2025 - 2026',
    pinType: 'bulldog-clip',
    icon: Compass,
    keywords: 'pramuka scout secretary pradana krani gajah mada field ops 2025 2026',
    theme: {
      outerBg: 'bg-[#C084FC]',
      outerBorder: 'border-purple-300',
      codeColor: 'text-[#7E22CE]',
      pocketBg: 'bg-[#E9D5FF]/80',
      shadow: 'shadow-[0_12px_28px_rgba(192,132,252,0.22)]',
      iconBoxBg: 'bg-purple-50 text-purple-700 border-purple-200/80',
    },
    mark: (
      <div className="flex items-center gap-1 text-[#6B21A8]">
        <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
        <span className="text-[10px] font-mono font-bold">FIELD OPS</span>
      </div>
    ),
    desktopStyle: 'top-[6%] right-[6%] 2xl:right-[9%]',
    delayMs: 200,
  },
  {
    id: 'garuda',
    code: 'GARUDA-05',
    title: 'Ketua Garuda Penegak',
    sub: 'Highest Scout Rank 2026',
    period: '2026',
    pinType: 'chrome-pin',
    icon: ShieldCheck,
    keywords: 'garuda penegak pramuka scout honor rank ketua 2026',
    theme: {
      outerBg: 'bg-[#34D399]',
      outerBorder: 'border-emerald-300',
      codeColor: 'text-[#065F46]',
      pocketBg: 'bg-[#A7F3D0]/80',
      shadow: 'shadow-[0_12px_28px_rgba(52,211,153,0.22)]',
      iconBoxBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    },
    mark: (
      <div className="flex items-center gap-1 text-[#047857]">
        <ShieldCheck className="w-3.5 h-3.5 fill-current" />
        <span className="text-[10px] font-mono font-bold">HONOR RANK</span>
      </div>
    ),
    desktopStyle: 'bottom-[6%] left-1/2 -translate-x-1/2',
    delayMs: 240,
  },
]

const AI_LEADERSHIP_INSIGHTS = [
  '5 mandat kepemimpinan aktif, mulai dari Sekretaris Umum OSIS, Koordinator Taruna (~1.600 siswa), Komandan Batalyon Gapura Panca Waluya (~200 peserta), hingga Pramuka Garuda Penegak.',
  'Fokus utama: membangun sistem kerja organisasi yang tertata, kolaboratif, dan berdampak nyata lintas generasi siswa.',
  'Coba ketik "OSIS", "Battalion", "Scout", atau "2026" di kotak pencarian untuk menyaring kartu kepemimpinan.',
]

const TOEFL_SECTIONS = [
  { label: 'Listening Comprehension', score: 54, max: 68 },
  { label: 'Structure & Written Expression', score: 54, max: 68 },
  { label: 'Reading Comprehension', score: 59, max: 67 },
]

// =========================================================================
// DATA: PART 2 - ACADEMIC ACHIEVEMENTS
// =========================================================================
const WASHI_ACHIEVEMENTS = [
  {
    id: 'arjuna',
    num: '{1}',
    tapeColor: 'bg-[#84CC16]/90',
    tapeRotation: 'rotate-2',
    cardRotation: 'sm:-rotate-1',
    numColor: 'text-[#65A30D]',
    title: 'Juara Umum Arjuna',
    subtitle: 'Olimpiade Prestasi Pelajar Nasional',
    bullets: [
      'Medali Emas: Bidang Informatika & Logika',
      'Medali Emas: Bidang Bahasa Inggris',
      'Medali Emas: Pengetahuan Umum Nasional',
    ],
    badge: 'Gold Medalist',
  },
  {
    id: 'logicfest',
    num: '{2}',
    tapeColor: 'bg-[#EC4899]/90',
    tapeRotation: '-rotate-3',
    cardRotation: 'sm:rotate-1.5',
    numColor: 'text-[#DB2777]',
    title: 'Juara Umum LOGICFEST',
    subtitle: 'Kompetisi Teknologi Informasi & AI',
    bullets: [
      'Medali Perak: AI Implementation & Solution',
      'Medali Perunggu: Bahasa Pemrograman',
      'Juara Umum Kategori SMK/Sederajat',
    ],
    badge: 'Overall Winner',
  },
  {
    id: 'quick-math',
    num: '{3}',
    tapeColor: 'bg-[#06B6D4]/90',
    tapeRotation: 'rotate-1',
    cardRotation: 'sm:-rotate-1',
    numColor: 'text-[#0891B2]',
    title: 'Juara Harapan 2 Quick Math Vol 2',
    subtitle: 'Speed Arithmetic & Problem Solving',
    bullets: [
      'Menyelesaikan 100 soal dalam 10 menit',
      'Tingkat Akurasi Kalkulasi 96%',
      'Kecepatan & Daya Ingat Berhitung Cepat',
    ],
    badge: 'Speed Champ',
  },
  {
    id: 'marinir',
    num: '{4}',
    tapeColor: 'bg-[#F59E0B]/90',
    tapeRotation: '-rotate-2',
    cardRotation: 'sm:rotate-2',
    numColor: 'text-[#D97706]',
    title: 'Purna Gapura Pancawaluya VII',
    subtitle: 'Ksatrian Marinir Cilandak, Korps Marinir TNI AL',
    bullets: [
      'Latihan Dasar Kepemimpinan & Ketahanan Fisik',
      'Kedisiplinan Lapangan & Mental Tangguh',
      'Pendidikan Karakter & Kerja Sama Pasukan',
    ],
    badge: 'Cadet Honor',
  },
]

export default function Progression() {
  const [searchQuery, setSearchQuery] = useState('')
  const [aiInsightIndex, setAiInsightIndex] = useState(null)
  const prefersReducedMotion = useReducedMotion()

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const isCardMatched = (card) => {
    if (!normalizedQuery) return true
    return (
      card.title.toLowerCase().includes(normalizedQuery) ||
      card.sub.toLowerCase().includes(normalizedQuery) ||
      card.code.toLowerCase().includes(normalizedQuery) ||
      card.period.toLowerCase().includes(normalizedQuery) ||
      card.keywords.includes(normalizedQuery)
    )
  }

  const matchedCount = SGE_LEADERSHIP_CARDS.filter(isCardMatched).length

  const handleToggleAiMode = () => {
    setAiInsightIndex((prev) =>
      prev === null ? 0 : (prev + 1) % AI_LEADERSHIP_INSIGHTS.length
    )
  }

  return (
    <section
      id="progression"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#F9F9F9] text-[#111111] relative py-16 sm:py-24 lg:py-28 overflow-x-clip"
    >
      {/* Subtle architectural dot grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.25]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(17, 17, 17, 0.12) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 w-full">
        {/* GLOBAL SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-black/[0.08] shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-neutral-800" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
              Progression &amp; Milestones
            </span>
          </div>

          <h2 className="font-['Playfair_Display'] text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#111111] mb-4">
            A Journey of Growth &amp; Leadership
          </h2>

          <p className="font-['Inter'] text-sm sm:text-base md:text-lg text-neutral-500 font-normal leading-relaxed text-balance">
            Rekam jejak pendidikan, kepemimpinan organisasi, dan prestasi nasional Razief Afkar Rusli (Razief F. Afkar).
          </p>
        </div>

        {/* Academy Journey*/}
        <div className="mb-20 sm:mb-28 relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-black/[0.08] mb-10 sm:mb-14">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-neutral-900 text-white flex items-center justify-center flex-none">
                <GraduationCap className="w-3.5 h-3.5 text-neutral-100" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-neutral-900">
                Academic Journey
              </h3>
            </div>
            <span className="text-[11px] font-mono font-medium text-neutral-600 uppercase tracking-widest">
              Process 01 - 04 · Glass Edition
            </span>
          </div>

          {/* A. DESKTOP HORIZONTAL TIMELINE (lg+ only so tablets never squish or clip!) */}
          <div className="hidden lg:block relative w-full h-[520px] xl:h-[540px]">
            {/* Ambient Refraction Glows */}
            <div aria-hidden="true" className="absolute top-1/4 left-[15%] w-64 h-64 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
            <div aria-hidden="true" className="absolute bottom-1/4 right-[20%] w-72 h-72 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

            {/* Floating Decorative Tokens safely placed in guaranteed open whitespace */}
            <div className="absolute top-6 left-[8%] z-10 opacity-80">
              <FrostedCirclesWidget />
            </div>
            <div className="absolute bottom-6 left-[34%] z-10 opacity-85">
              <FrostedCommandWidget />
            </div>
            <div className="absolute bottom-6 right-[8%] z-10 opacity-80">
              <FrostedCloudSunWidget />
            </div>

            {/* Smooth Slightly Wavy SVG Line */}
            <div aria-hidden="true" className="absolute inset-0 flex items-center pointer-events-none">
              <svg
                viewBox="0 0 1000 120"
                fill="none"
                preserveAspectRatio="none"
                className="w-full h-32 overflow-visible"
              >
                <defs>
                  <linearGradient id="academicLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0052FF" stopOpacity="0.3" />
                    <stop offset="35%" stopColor="#0052FF" stopOpacity="0.85" />
                    <stop offset="70%" stopColor="#0052FF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
                  </linearGradient>
                </defs>

                <path
                  d="M 40 60 C 90 60, 100 60, 125 60 C 200 46, 300 46, 375 60 C 450 74, 550 74, 625 60 C 700 46, 800 46, 875 60 C 910 60, 940 60, 970 60"
                  stroke="#E2E8F0"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 40 60 C 90 60, 100 60, 125 60 C 200 46, 300 46, 375 60 C 450 74, 550 74, 625 60 C 700 46, 800 46, 875 60"
                  stroke="url(#academicLineGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 875 60 C 910 60, 940 60, 970 60"
                  stroke="#8B5CF6"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  className="opacity-60"
                />
              </svg>
            </div>

            {/* 4 Alternating Nodes (Spacious & Zero Overlap) */}
            <div className="relative w-full h-full">
              {ACADEMIC_NODES.map((node, index) => {
                const isAbove = node.position === 'above'
                const leftPercent = `${12.5 + index * 25}%`
                const FrostedWidget = node.FrostedWidget

                return (
                  <div
                    key={node.id}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center"
                    style={{ left: leftPercent, width: '23.5%' }}
                  >
                    <div
                      className={`absolute w-full px-1.5 ${
                        isAbove
                          ? 'bottom-[calc(50%+26px)] text-center flex flex-col items-center'
                          : 'top-[calc(50%+26px)] text-center flex flex-col items-center'
                      }`}
                    >
                      <Reveal delayMs={index * 90} className="w-full">
                        <div
                          className={`relative w-full group ${
                            node.isPlaceholder
                              ? 'rounded-2xl p-4 bg-white/95 border-2 border-dashed border-purple-300 shadow-[0_6px_25px_rgba(168,85,247,0.14)]'
                              : 'rounded-2xl p-4 bg-white/95 border border-neutral-200/90 shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,82,255,0.08)] hover:border-blue-200 hover:-translate-y-1'
                          } transition-all duration-300`}
                        >
                          <span
                            className="absolute -top-3 left-3 font-['Playfair_Display'] text-7xl font-black text-neutral-900/[0.05] select-none pointer-events-none leading-none z-0 transition-colors group-hover:text-blue-600/[0.08]"
                            aria-hidden="true"
                          >
                            {node.number}
                          </span>

                          <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="flex items-center gap-2 mb-2 justify-center flex-wrap">
                              <div className="transition-transform group-hover:scale-110 duration-200">
                                <FrostedWidget className="w-6 h-6" />
                              </div>
                              <span
                                className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                  node.isPlaceholder
                                    ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                    : 'bg-blue-50 text-blue-700 border border-blue-100'
                                }`}
                              >
                                {node.level}
                              </span>
                            </div>

                            <span className="text-[10px] font-mono text-neutral-400 mb-1">
                              {node.period}
                            </span>

                            <h4
                              className={`font-['Playfair_Display'] text-base xl:text-lg font-bold tracking-tight mb-1.5 ${
                                node.isPlaceholder
                                  ? 'text-purple-950'
                                  : 'text-neutral-900 group-hover:text-[#0052FF] transition-colors'
                              }`}
                            >
                              {node.school}
                            </h4>

                            <p className="font-['Inter'] text-xs text-neutral-500 leading-relaxed">
                              {node.desc}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    </div>

                    {/* Node Dot on Line */}
                    <div className="relative z-20 flex items-center justify-center">
                      {node.isPlaceholder ? (
                        <div className="relative flex items-center justify-center">
                          <span className="absolute w-10 h-10 rounded-full bg-purple-500/20 animate-ping pointer-events-none" />
                          <div className="w-9 h-9 rounded-full bg-white border-2 border-dashed border-purple-500 flex items-center justify-center shadow-[0_0_18px_rgba(168,85,247,0.4)]">
                            <span className="w-3 h-3 rounded-full bg-purple-600" />
                          </div>
                        </div>
                      ) : (
                        <div className="relative flex items-center justify-center">
                          <span className="absolute w-7 h-7 rounded-full bg-blue-500/15 pointer-events-none" />
                          <div className="w-8 h-8 rounded-full bg-white border-2 border-[#0052FF] flex items-center justify-center shadow-md">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#0052FF]" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* B. MOBILE & TABLET VERTICAL PROCESS TIMELINE (< lg) — Pixel-perfect centered dots */}
          <div className="lg:hidden relative pl-8 border-l-2 border-dashed border-neutral-300 ml-3.5 space-y-6">
            {ACADEMIC_NODES.map((node) => {
              const FrostedWidget = node.FrostedWidget

              return (
                <div key={node.id} className="relative">
                  {/* Exact centered dot: pl-8 (32px) + half border (1px) + half dot width (12px/14px) */}
                  <div
                    className={`absolute top-5 ${
                      node.isPlaceholder ? '-left-[47px]' : '-left-[45px]'
                    }`}
                  >
                    {node.isPlaceholder ? (
                      <div className="w-7 h-7 rounded-full bg-white border-2 border-dashed border-purple-500 flex items-center justify-center shadow-[0_0_12px_rgba(168,85,247,0.3)]">
                        <span className="w-2 h-2 rounded-full bg-purple-600" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-white border-2 border-[#0052FF] flex items-center justify-center shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-[#0052FF]" />
                      </div>
                    )}
                  </div>

                  <div
                    className={`relative rounded-2xl p-4 sm:p-5 overflow-hidden ${
                      node.isPlaceholder
                        ? 'bg-white/95 border-2 border-dashed border-purple-300 shadow-sm'
                        : 'bg-white border border-neutral-200/90 shadow-sm'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 right-3 font-['Playfair_Display'] text-6xl font-black text-neutral-900/[0.05] select-none pointer-events-none"
                    >
                      {node.number}
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <FrostedWidget className="w-5 h-5" />
                        <span
                          className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            node.isPlaceholder
                              ? 'bg-purple-100 text-purple-800 border border-purple-200'
                              : 'bg-blue-50 text-blue-700 border border-blue-100'
                          }`}
                        >
                          {node.level}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-400">
                          {node.period}
                        </span>
                      </div>

                      <h4
                        className={`font-['Playfair_Display'] text-lg font-bold mb-1 ${
                          node.isPlaceholder ? 'text-purple-950' : 'text-neutral-900'
                        }`}
                      >
                        {node.school}
                      </h4>

                      <p className="font-['Inter'] text-xs sm:text-[13px] text-neutral-500 leading-relaxed">
                        {node.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* =========================================================================
            SUB-SECTION 2: LEADERSHIP & ACHIEVEMENTS
            ========================================================================= */}
        <div>
          {/* PART 1: LEADERSHIP ORBIT (Zero-overlap XL Constellation + Interactive Search) */}
          <div className="mb-20 sm:mb-28">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-black/[0.08] mb-10 sm:mb-14">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-md bg-neutral-900 text-white flex items-center justify-center flex-none">
                  <Flame className="w-3.5 h-3.5 text-neutral-100" />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-neutral-900">
                  Leadership Orbit
                </h3>
              </div>
              <span className="text-[11px] font-mono font-medium text-neutral-400 uppercase tracking-widest">
                SGE Constellation • 5 Appointments
              </span>
            </div>

            {/* XL+ Desktop SGE Constellation Canvas (Guaranteed Zero Overlap!) */}
            <div className="hidden xl:block relative w-full h-[700px] rounded-3xl bg-[#F9F9F9] border border-neutral-200/70 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] bg-gradient-to-tr from-purple-200/25 via-sky-200/25 to-amber-100/20 rounded-full blur-3xl pointer-events-none"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-[0.3]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, rgba(17, 17, 17, 0.08) 1px, transparent 0)',
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Stationery Sticky Notes placed strictly in open whitespace */}
              <div aria-hidden="true" className="absolute top-7 left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none">
                <div className="relative p-3 bg-[#DBEAFE] rounded-md border border-blue-200/70 shadow-[0_6px_18px_rgba(59,130,246,0.12)] w-44 rotate-[1.5deg]">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-4 bg-yellow-200/90 border border-yellow-300/60 rounded-[1px] rotate-[-2deg] shadow-xs" />
                  <div className="text-[9px] font-mono text-blue-900/70 font-bold uppercase tracking-wider">
                    Executive Log
                  </div>
                  <p className="font-serif italic text-[11px] text-blue-950 leading-tight mt-1">
                    &ldquo;Build systems that outlast the mandate.&rdquo;
                  </p>
                </div>
              </div>

              <div aria-hidden="true" className="absolute bottom-7 left-7 z-10 pointer-events-none select-none">
                <div className="relative p-3 bg-[#DCFCE7] rounded-md border border-emerald-200/70 shadow-[0_6px_18px_rgba(16,185,129,0.12)] w-36 rotate-[-3deg]">
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                    <PushPinIcon color="#0284C7" className="w-5 h-7" rotate={8} />
                  </div>
                  <div className="text-[9px] font-mono text-emerald-900/70 font-bold uppercase tracking-wider mt-1">
                    Focus Note
                  </div>
                  <p className="font-['Inter'] text-[10px] text-emerald-950 font-medium leading-tight mt-0.5">
                    Lead with empathy, execute with speed.
                  </p>
                </div>
              </div>

              <div aria-hidden="true" className="absolute bottom-7 right-7 z-10 pointer-events-none select-none">
                <div className="relative p-3.5 bg-white rounded-xl border border-black/10 shadow-[2px_8px_20px_rgba(0,0,0,0.06)] w-36 rotate-[3deg]">
                  <div className="absolute inset-0 bg-neutral-100/90 rounded-xl -rotate-2 -z-10 shadow-xs" />
                  <div className="absolute -top-3.5 left-3.5 z-20">
                    <PaperclipIcon color="#D97706" className="w-5 h-9" rotate={-5} />
                  </div>
                  <div className="pt-2 text-[9px] font-mono text-neutral-400 font-bold uppercase tracking-wider">
                    Sprint Ops
                  </div>
                  <p className="font-['Inter'] text-[10px] text-neutral-700 font-medium leading-tight mt-1">
                    5 Student Bodies &amp; Directorships
                  </p>
                </div>
              </div>

              {/* Dashed SVG Connecting Lines */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                viewBox="0 0 1000 700"
                preserveAspectRatio="none"
                fill="none"
              >
                <line x1="420" y1="320" x2="210" y2="145" stroke="#D4D4D8" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle cx="210" cy="145" r="2.5" fill="#94A3B8" />
                <line x1="580" y1="320" x2="790" y2="145" stroke="#D4D4D8" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle cx="790" cy="145" r="2.5" fill="#94A3B8" />
                <line x1="310" y1="350" x2="185" y2="350" stroke="#D4D4D8" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle cx="185" cy="350" r="2.5" fill="#94A3B8" />
                <line x1="690" y1="350" x2="815" y2="350" stroke="#D4D4D8" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle cx="815" cy="350" r="2.5" fill="#94A3B8" />
                <line x1="500" y1="390" x2="500" y2="545" stroke="#D4D4D8" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle cx="500" cy="545" r="2.5" fill="#94A3B8" />
              </svg>

              {/* Central Interactive SGE Search Bar */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[450px] 2xl:w-[490px]">
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-full bg-white border border-neutral-200/90 shadow-md transition-all focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
                  <div className="flex items-center gap-1.5 flex-none pl-1">
                    <Search className="w-4 h-4 text-neutral-400" />
                  </div>

                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari organisasi, peran, atau tahun (mis. OSIS, 2026)..."
                    aria-label="Filter kartu kepemimpinan"
                    className="flex-1 px-2.5 bg-transparent text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none min-w-0"
                  />

                  <div className="flex items-center gap-1.5 flex-none">
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Hapus pencarian"
                        className="w-6 h-6 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleToggleAiMode}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors cursor-pointer select-none ${
                        aiInsightIndex !== null
                          ? 'bg-neutral-900 text-white border-neutral-900'
                          : 'bg-neutral-100 hover:bg-neutral-200/80 border-neutral-200/60 text-neutral-800'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span className="font-['Inter'] text-[11px] font-semibold tracking-tight">
                        AI Mode
                      </span>
                    </button>
                  </div>
                </div>

                {/* Live AI Insight / Filter Pill beneath Search Bar */}
                {(aiInsightIndex !== null || normalizedQuery) && (
                  <div className="mt-2.5 px-4 py-2 rounded-2xl bg-white/95 border border-neutral-200/90 shadow-sm text-[11px] text-neutral-600 text-center animate-fadeIn">
                    {normalizedQuery ? (
                      <span>
                        Menampilkan <strong className="text-neutral-900">{matchedCount}</strong> dari{' '}
                        {SGE_LEADERSHIP_CARDS.length} mandat untuk &ldquo;{searchQuery}&rdquo;
                      </span>
                    ) : (
                      <span>{AI_LEADERSHIP_INSIGHTS[aiInsightIndex]}</span>
                    )}
                  </div>
                )}
              </div>

              {/* The 5 Non-Overlapping Constellation Cards */}
              {SGE_LEADERSHIP_CARDS.map((card) => {
                const RoleIcon = card.icon
                const matched = isCardMatched(card)

                return (
                  <div
                    key={card.id}
                    className={`absolute z-10 transition-all duration-300 ${card.desktopStyle} ${
                      matched ? 'opacity-100 scale-100' : 'opacity-25 scale-95'
                    }`}
                  >
                    <Reveal delayMs={card.delayMs}>
                      <div className="relative group transition-transform duration-200 hover:-translate-y-1">
                        <StationeryPin pinType={card.pinType} />

                        <div
                          className={`p-1.5 rounded-3xl ${card.theme.outerBg} ${card.theme.shadow} border-2 border-dashed ${card.theme.outerBorder}`}
                        >
                          <div className="relative bg-white rounded-2xl p-3.5 overflow-hidden w-[224px] shadow-xs">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-1.5">
                                <div
                                  className={`w-6 h-6 rounded-lg ${card.theme.iconBoxBg} border flex items-center justify-center`}
                                >
                                  <RoleIcon className="w-3.5 h-3.5" />
                                </div>
                                <span className="w-4 h-1 rounded-full bg-neutral-200" />
                              </div>
                              <div className="text-right">
                                <span className={`font-mono text-[11px] font-bold ${card.theme.codeColor}`}>
                                  {card.code}
                                </span>
                                <span className="text-[8.5px] font-mono text-neutral-400 block -mt-0.5">
                                  *Mandate
                                </span>
                              </div>
                            </div>

                            <h4 className="font-['Inter'] font-bold text-neutral-900 text-[13px] leading-snug tracking-tight mb-0.5 truncate">
                              {card.title}
                            </h4>
                            <p className="font-['Inter'] text-neutral-500 text-[10.5px] leading-snug truncate">
                              {card.sub}
                            </p>

                            <div
                              className={`mt-2.5 -mx-3.5 -mb-3.5 py-2 px-3.5 ${card.theme.pocketBg} flex items-center justify-between relative`}
                            >
                              <div className="flex items-center gap-1">{card.mark}</div>
                              <span className="text-[9.5px] font-mono font-semibold text-neutral-800">
                                {card.period}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                )
              })}
            </div>

            {/* Mobile, Tablet & Laptop View (< xl) with Working Interactive Filter */}
            <div className="xl:hidden flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 w-full px-3.5 py-2 rounded-full bg-white border border-neutral-200/90 shadow-sm focus-within:border-neutral-900">
                <div className="flex items-center gap-2 pl-1 flex-1 min-w-0">
                  <Search className="w-4 h-4 text-neutral-400 flex-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari organisasi (OSIS, X-TIK, 2026)..."
                    aria-label="Filter kartu kepemimpinan"
                    className="w-full bg-transparent font-['Inter'] text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none min-w-0"
                  />
                </div>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="p-1 text-neutral-400 hover:text-neutral-800 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleToggleAiMode}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border flex-none cursor-pointer transition-colors ${
                    aiInsightIndex !== null
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-neutral-100 border-neutral-200/60 text-neutral-800'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span className="font-['Inter'] text-[10.5px] font-semibold">AI Mode</span>
                </button>
              </div>

              {aiInsightIndex !== null && (
                <div className="px-4 py-2.5 rounded-2xl bg-white border border-neutral-200/80 text-xs text-neutral-600 shadow-xs animate-fadeIn">
                  {AI_LEADERSHIP_INSIGHTS[aiInsightIndex]}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                {SGE_LEADERSHIP_CARDS.filter(isCardMatched).map((card) => {
                  const RoleIcon = card.icon

                  return (
                    <div key={card.id} className="relative">
                      <StationeryPin pinType={card.pinType} compact />

                      <div
                        className={`p-1.5 rounded-3xl ${card.theme.outerBg} border-2 border-dashed ${card.theme.outerBorder}`}
                      >
                        <div className="bg-white rounded-2xl p-3.5 overflow-hidden shadow-xs">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5">
                              <div
                                className={`w-6 h-6 rounded-md ${card.theme.iconBoxBg} border flex items-center justify-center`}
                              >
                                <RoleIcon className="w-3.5 h-3.5" />
                              </div>
                              <span className={`text-[10.5px] font-mono font-bold ${card.theme.codeColor}`}>
                                {card.code}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-neutral-500">
                              {card.period}
                            </span>
                          </div>
                          <h4 className="font-['Inter'] font-bold text-neutral-900 text-xs sm:text-[13px] leading-snug">
                            {card.title}
                          </h4>
                          <p className="font-['Inter'] text-neutral-500 text-[11px] leading-snug mt-0.5">
                            {card.sub}
                          </p>
                          <div
                            className={`mt-2.5 -mx-3.5 -mb-3.5 py-1.5 px-3.5 ${card.theme.pocketBg} flex items-center justify-between`}
                          >
                            {card.mark}
                            <span className="text-[9.5px] font-mono font-semibold text-neutral-800">
                              *Mandate
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {matchedCount === 0 && (
                <div className="text-center py-8 px-4 rounded-2xl bg-white border border-neutral-200 text-xs text-neutral-500">
                  Tidak ada mandat kepemimpinan yang cocok dengan &ldquo;{searchQuery}&rdquo;.
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="ml-2 font-semibold text-neutral-900 underline cursor-pointer"
                  >
                    Tampilkan semua
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* PART 2: ACADEMIC & COMPETITION HONORS */}
          <div id="prestasi" aria-label="Prestasi dan Penghargaan Razief F. Afkar" className="relative scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-10 sm:mb-14 pb-5 border-b border-black/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-md bg-neutral-900 text-white flex items-center justify-center flex-none">
                  <Trophy className="w-3.5 h-3.5 text-neutral-100" />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-neutral-900">
                  Academic &amp; Competition Honors
                </h3>
              </div>
              <span className="text-[11px] font-mono font-medium text-neutral-600 uppercase tracking-widest">
                Washi Note Portfolio · {'{1} - {4}'}
              </span>
            </div>

            <svg
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 1000 360"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M 160 140 C 260 80, 340 180, 420 120 C 500 70, 580 180, 680 120 C 760 80, 840 160, 900 130"
                stroke="#D1D5DB"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 relative z-10 pt-4">
              {WASHI_ACHIEVEMENTS.map((item, index) => (
                <Reveal key={item.id} delayMs={index * 80} className="h-full">
                  <div
                    className={`relative h-full ${item.cardRotation} transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 ${item.tapeColor} ${item.tapeRotation} shadow-xs border-t border-b border-white/50 rounded-[1px] z-30 pointer-events-none`}
                    >
                      <div className="absolute left-0 inset-y-0 w-1 bg-white/25" />
                      <div className="absolute right-0 inset-y-0 w-1 bg-white/25" />
                    </div>

                    <div className="h-full bg-white rounded-2xl p-5 border border-black/[0.06] shadow-[0_10px_25px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_35px_rgba(0,0,0,0.08)] transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3 pt-1">
                          <span className={`font-mono text-sm font-bold ${item.numColor}`}>
                            {item.num}
                          </span>
                          <span className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200/60">
                            {item.badge}
                          </span>
                        </div>

                        <h4 className="font-['Inter'] font-bold text-neutral-900 text-sm sm:text-[14.5px] leading-snug tracking-tight mb-1">
                          {item.title}
                        </h4>

                        <p className="font-['Inter'] text-neutral-500 text-[11px] leading-tight mb-3">
                          {item.subtitle}
                        </p>

                        <div className="space-y-1.5 pt-2 border-t border-neutral-100">
                          {item.bullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-1.5">
                              <span className="text-neutral-300 text-xs flex-none mt-0.5">→</span>
                              <span className="font-['Inter'] text-xs text-neutral-600 leading-snug">
                                {bullet}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-2.5 border-t border-neutral-100 flex items-center justify-between text-[10px] font-mono text-neutral-400">
                        <span>Honors</span>
                        <span className="text-emerald-600 font-semibold flex items-center gap-1">
                          <Check className="w-3 h-3" /> Verified
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Bottom Summary Pill Bar */}
            <div className="mt-12 pt-6 border-t border-black/[0.05] flex items-center justify-center flex-wrap gap-2 text-xs font-mono text-neutral-600">
              <span className="px-3 py-1 rounded-full bg-white border border-black/[0.07] shadow-xs">
                ( Honors &amp; Awards )
              </span>
              <span className="text-neutral-400 hidden xs:inline" aria-hidden="true">/</span>
              <span className="px-3 py-1 rounded-full bg-white border border-black/[0.07] shadow-xs">
                ( Informatics &amp; Leadership )
              </span>
              <span className="text-neutral-400 hidden xs:inline" aria-hidden="true">/</span>
              <span className="px-3 py-1 rounded-full bg-neutral-900 text-white font-medium shadow-xs">
                ( 4 Major Titles )
              </span>
            </div>
          </div>

          {/* PART 3: EXPERIENCE (PKL) & TOEFL CERTIFICATION */}
          <div
            id="sertifikasi"
            aria-label="Pengalaman PKL dan Sertifikasi TOEFL Razief Afkar Rusli"
            className="mt-20 sm:mt-28 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-10 pb-5 border-b border-black/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-md bg-neutral-900 text-white flex items-center justify-center flex-none">
                  <Award className="w-3.5 h-3.5 text-neutral-100" aria-hidden="true" />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-neutral-900">
                  Experience &amp; Certifications
                </h3>
              </div>
              <span className="text-[11px] font-mono font-medium text-neutral-600 uppercase tracking-widest">
                Verified Record · 2026
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              {/* Left (5 cols): Diskominfo Purwakarta Internship (PKL) */}
              <div className="lg:col-span-5 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(17,17,17,0.08)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-blue-200 text-xs font-medium text-blue-900">
                      <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pengalaman PKL</span>
                    </span>
                    <span className="font-mono text-xs text-neutral-600">2026</span>
                  </div>

                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF5FF] border border-blue-200/70 p-2 flex items-center justify-center flex-none">
                      <img
                        src="/projects/purwakarta-icon.webp"
                        alt="Logo Diskominfo Kabupaten Purwakarta"
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-[#111111] leading-tight">
                        Application Developer Intern
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-neutral-700 mt-0.5">
                        Diskominfo Kabupaten Purwakarta
                      </p>
                    </div>
                  </div>

                  <p className="font-['Inter'] text-sm text-neutral-600 leading-relaxed">
                    Mengelola aplikasi internal pemerintahan daerah serta merancang dan membangun
                    proyek web resmi, termasuk portal direktori subdomain, katalog aplikasi layanan
                    digital, dan platform literasi publik DigiSafe Purwakarta.
                  </p>

                  <ul className="mt-5 pt-4 border-t border-black/[0.06] space-y-2.5 text-xs sm:text-[13px] text-neutral-700">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 flex-none" aria-hidden="true" />
                      <span>Pengelolaan dan pemeliharaan aplikasi internal instansi pemerintah.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 flex-none" aria-hidden="true" />
                      <span>Pengembangan portal direktori publik purwakartakab.go.id dan desa.id.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 flex-none" aria-hidden="true" />
                      <span>Pengembangan platform edukasi keamanan siber DigiSafe Purwakarta.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs font-mono text-neutral-600">
                  <span>Purwakarta, Jawa Barat</span>
                  <span className="text-emerald-700 font-semibold">Verified PKL</span>
                </div>
              </div>

              {/* Right (7 cols): TOEFL Prediction Test Certificate of Achievement */}
              <div className="lg:col-span-7 relative rounded-3xl bg-[#FFFDF8] border border-amber-900/15 p-6 sm:p-8 shadow-[0_14px_38px_-16px_rgba(17,17,17,0.1)] overflow-hidden flex flex-col justify-between">
                {/* Tactile paper inner border frame evoking real official certificate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-amber-700/15"
                />

                <div className="relative z-10">
                  {/* Top Header Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-black/[0.08]">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-900">
                        Central Course · Kampung Inggris, Pare, Kediri
                      </span>
                      <h4 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#111111] mt-1 leading-tight">
                        TOEFL Prediction Test
                      </h4>
                      <p className="text-xs sm:text-sm text-neutral-700 mt-1">
                        Certificate of Achievement · Razief Afkar Rusli
                      </p>
                    </div>

                    {/* Focal Score Stamp */}
                    <div className="px-4 py-3 rounded-2xl bg-[#111111] text-white text-right shadow-sm">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                        Total Score
                      </span>
                      <span className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold tabular-nums leading-none mt-0.5 block">
                        557
                      </span>
                    </div>
                  </div>

                  {/* Animated Score Breakdown Bars (Scroll-Triggered with Reduced Motion Safe Default) */}
                  <div className="mt-6 space-y-4">
                    {TOEFL_SECTIONS.map((sec, idx) => {
                      const pct = Math.round((sec.score / sec.max) * 100)
                      return (
                        <div key={sec.label}>
                          <div className="flex items-baseline justify-between gap-2 mb-1.5">
                            <span className="font-['Inter'] text-xs sm:text-sm font-medium text-neutral-800">
                              {sec.label}
                            </span>
                            <span className="font-mono text-xs sm:text-sm font-bold text-[#111111] tabular-nums">
                              {sec.score}
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-neutral-200/80 overflow-hidden">
                            <motion.div
                              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0.01 }
                                  : {
                                      duration: 0.65,
                                      delay: idx * 0.09,
                                      ease: [0.16, 1, 0.3, 1],
                                    }
                              }
                              style={{ width: `${pct}%`, transformOrigin: 'left center' }}
                              className="h-full rounded-full bg-[#111111]"
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Official Verification Metadata Grid */}
                  <dl className="mt-6 pt-5 border-t border-black/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                        Reg. No
                      </dt>
                      <dd className="font-mono font-semibold text-[#111111] tabular-nums mt-0.5">
                        2609308576
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                        NPSN
                      </dt>
                      <dd className="font-mono font-semibold text-[#111111] mt-0.5">
                        K9998792
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                        Test Date
                      </dt>
                      <dd className="font-medium text-[#111111] mt-0.5">
                        13 Sep 2026
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                        Valid Until
                      </dt>
                      <dd className="font-medium text-emerald-800 mt-0.5">
                        13 Sep 2028
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Actions: Open or Download Official Certificate PDF */}
                <div className="relative z-10 mt-6 pt-5 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-neutral-600">
                    SK DIKNAS 421.9/7845/418.20/2024
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href="/toefl-central-course-razief.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                    >
                      <span>Lihat Sertifikat PDF</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href="/toefl-central-course-razief.pdf"
                      download="TOEFL-Central-Course-Razief-Afkar-Rusli.pdf"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white border border-neutral-300 text-neutral-900 text-xs sm:text-sm font-medium hover:border-[#111111] hover:bg-neutral-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Unduh PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
