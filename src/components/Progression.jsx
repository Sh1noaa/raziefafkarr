import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Check, Download, ExternalLink, RotateCw, Folder, Search } from 'lucide-react'
import { PixelReveal, StaggerGroup, StaggerItem } from './PixelMotion'

// Retro Pixel Browser Journey & Education Profile Window (Zero Photos: Pure Emblem & Speech Bubbles)
const EDUCATION_STAGES = [
  {
    id: 'smk',
    tabLabel: 'SMKN 2',
    code: 'STAGE 03',
    school: 'SMK Negeri 2 Purwakarta',
    major: 'Rekayasa Perangkat Lunak (RPL)',
    period: '2024 - Sekarang',
    city: 'Purwakarta',
    stars: 5,
    emblemBg: '#1D4ED8',
    desc: 'Fokus mendalam pada Rekayasa Perangkat Lunak, pengembangan aplikasi web full-stack, mobile Flutter, eksperimen Raspberry Pi IoT, serta PKL resmi di Diskominfo Purwakarta.',
    bubbles: [
      { label: 'JURUSAN', value: 'RPL FULL-STACK', bg: '#E2F93B' },
      { label: 'MAGANG', value: 'PKL DISKOMINFO', bg: '#4ADE80' },
      { label: 'SKOR', value: 'TOEFL 557', bg: '#7DD3FC' },
    ],
  },
  {
    id: 'smp',
    tabLabel: 'SMPN 1',
    code: 'STAGE 02',
    school: 'SMP Negeri 1 Purwakarta',
    major: 'Pendidikan Menengah & Organisasi',
    period: '2021 - 2024',
    city: 'Purwakarta',
    stars: 4,
    emblemBg: '#0369A1',
    desc: 'Mulai aktif dalam dinamika organisasi kesiswaan, public speaking, manajemen kegiatan sekolah, serta fondasi kuat kerja sama tim dan logika.',
    bubbles: [
      { label: 'FOKUS', value: 'PUBLIC SPEAKING', bg: '#E2F93B' },
      { label: 'AKTIF', value: 'ORGANISASI SISWA', bg: '#4ADE80' },
      { label: 'KOTA', value: 'PURWAKARTA', bg: '#7DD3FC' },
    ],
  },
  {
    id: 'sd',
    tabLabel: 'SDIT',
    code: 'STAGE 01',
    school: 'SDIT Al-Manar Purwakarta',
    major: 'Pendidikan Dasar & Karakter',
    period: '2015 - 2021',
    city: 'Purwakarta',
    stars: 4,
    emblemBg: '#15803D',
    desc: 'Fondasi awal karakter, kedisiplinan belajar, kemandirian, dan pembentukan nilai budi pekerti yang kokoh sejak sekolah dasar.',
    bubbles: [
      { label: 'DASAR', value: 'KARAKTER & ADAB', bg: '#E2F93B' },
      { label: 'DISIPLIN', value: 'BELAJAR MANDIRI', bg: '#4ADE80' },
      { label: 'KOTA', value: 'PURWAKARTA', bg: '#7DD3FC' },
    ],
  },
  {
    id: 'next',
    tabLabel: 'NEXT',
    code: 'STAGE 04',
    school: 'Target Perguruan Tinggi & Karir',
    major: 'Software Engineering & CyberSec',
    period: '2027+',
    city: 'Nasional / Global',
    stars: 5,
    emblemBg: '#C2410C',
    desc: 'Mempersiapkan gerbang perguruan tinggi dan proyek rekayasa perangkat lunak berskala lebih luas dengan pondasi keamanan siber dan arsitektur bersih.',
    bubbles: [
      { label: 'TARGET', value: 'PTN / KEDINASAN', bg: '#E2F93B' },
      { label: 'BIDANG', value: 'SOFTWARE & IOT', bg: '#4ADE80' },
      { label: 'STATUS', value: 'SIAP BERKARYA', bg: '#7DD3FC' },
    ],
  },
]

const LEADERSHIP_MANDATES = [
  {
    id: 'pasusja',
    code: 'CADET-01',
    title: 'Leadership Coordinator',
    sub: 'School Cadet Program (~1.600 siswa)',
    period: '2026',
    tag: 'SYSTEMS',
    accent: '#C2410C',
  },
  {
    id: 'osis',
    code: 'OSIS-02',
    title: 'Sekretaris Umum OSIS',
    sub: 'SMKN 2 Purwakarta',
    period: '2025 - 2026',
    tag: 'GOVERN',
    accent: '#1D4ED8',
  },
  {
    id: 'gpw',
    code: 'GPW-03',
    title: 'Battalion Leader',
    sub: 'Gapura Panca Waluya (~200 peserta)',
    period: '2025',
    tag: 'COMMAND',
    accent: '#B45309',
  },
  {
    id: 'scout',
    code: 'SCOUT-04',
    title: 'Scout Secretary & Pradana',
    sub: 'Admin Records & Correspondence',
    period: '2025 - 2026',
    tag: 'FIELD OPS',
    accent: '#0369A1',
  },
  {
    id: 'garuda',
    code: 'GARUDA-05',
    title: 'Ketua Garuda Penegak',
    sub: 'Highest Scout Rank 2026',
    period: '2026',
    tag: 'HONOR RANK',
    accent: '#15803D',
  },
]

// Accessible WCAG AA/AAA badge colors (Fixed F34!)
const HONORS = [
  {
    id: 'arjuna',
    num: '01',
    title: 'Juara Umum Arjuna',
    subtitle: 'Olimpiade Prestasi Pelajar Nasional',
    accent: '#F59E0B',
    badgeText: '#0F172A',
    badge: '3 GOLD',
    bullets: [
      'Medali Emas: Bidang Informatika & Logika',
      'Medali Emas: Bidang Bahasa Inggris',
      'Medali Emas: Pengetahuan Umum Nasional',
    ],
  },
  {
    id: 'logicfest',
    num: '02',
    title: 'Juara Umum LOGICFEST',
    subtitle: 'Kompetisi Teknologi Informasi & AI',
    accent: '#1D4ED8',
    badgeText: '#FFFFFF',
    badge: 'WINNER',
    bullets: [
      'Medali Perak: AI Implementation & Solution',
      'Medali Perunggu: Bahasa Pemrograman',
      'Juara Umum Kategori SMK/Sederajat',
    ],
  },
  {
    id: 'quick-math',
    num: '03',
    title: 'Juara Harapan 2 Quick Math Vol 2',
    subtitle: 'Speed Arithmetic & Problem Solving',
    accent: '#0369A1',
    badgeText: '#FFFFFF',
    badge: '96% ACC',
    bullets: [
      'Menyelesaikan 100 soal dalam 10 menit',
      'Tingkat akurasi kalkulasi 96%',
      'Kecepatan & daya ingat berhitung cepat',
    ],
  },
  {
    id: 'marinir',
    num: '04',
    title: 'Purna Gapura Pancawaluya VII',
    subtitle: 'Ksatrian Marinir Cilandak, Korps Marinir TNI AL',
    accent: '#15803D',
    badgeText: '#FFFFFF',
    badge: 'CADET',
    bullets: [
      'Latihan dasar kepemimpinan & ketahanan fisik',
      'Kedisiplinan lapangan & mental tangguh',
      'Pendidikan karakter & kerja sama pasukan',
    ],
  },
]

const TOEFL_SECTIONS = [
  { label: 'Listening Comprehension', score: 54, max: 68 },
  { label: 'Structure & Written Expression', score: 54, max: 68 },
  { label: 'Reading Comprehension', score: 59, max: 67 },
]

// Pure Pixel School Stage Emblem (Zero Photos in Education Browser!)
function PixelEducationEmblem({ stageId }) {
  if (stageId === 'smk') {
    return (
      <svg width="96" height="96" viewBox="0 0 24 24" className="pixelated select-none" aria-hidden="true">
        {/* Retro Dev Computer Monitor */}
        <rect x="2" y="3" width="20" height="14" fill="#0F172A" />
        <rect x="4" y="5" width="16" height="10" fill="#1D4ED8" />
        <rect x="6" y="7" width="6" height="2" fill="#FDE047" />
        <rect x="6" y="10" width="10" height="2" fill="#4ADE80" />
        <rect x="6" y="13" width="5" height="1" fill="#93C5FD" />
        <rect x="9" y="17" width="6" height="2" fill="#475569" />
        <rect x="6" y="19" width="12" height="2" fill="#0F172A" />
      </svg>
    )
  }
  if (stageId === 'smp') {
    return (
      <svg width="96" height="96" viewBox="0 0 24 24" className="pixelated select-none" aria-hidden="true">
        {/* Open Study Book & Sparkle */}
        <rect x="2" y="6" width="20" height="13" fill="#0F172A" />
        <rect x="3" y="7" width="8" height="11" fill="#FEF9C3" />
        <rect x="13" y="7" width="8" height="11" fill="#FFFFFF" />
        <rect x="11" y="7" width="2" height="11" fill="#0369A1" />
        <rect x="5" y="9" width="4" height="1" fill="#0F172A" />
        <rect x="5" y="12" width="5" height="1" fill="#0369A1" />
        <rect x="15" y="9" width="4" height="1" fill="#0F172A" />
        <rect x="15" y="12" width="4" height="1" fill="#0369A1" />
        <rect x="11" y="2" width="2" height="3" fill="#FDE047" />
        <rect x="10" y="3" width="4" height="1" fill="#FDE047" />
      </svg>
    )
  }
  if (stageId === 'sd') {
    return (
      <svg width="96" height="96" viewBox="0 0 24 24" className="pixelated select-none" aria-hidden="true">
        {/* Cozy Pixel Schoolhouse & Sprout */}
        <polygon points="12,3 3,11 21,11" fill="#E0532C" stroke="#0F172A" strokeWidth="1.5" />
        <rect x="5" y="11" width="14" height="9" fill="#FFFDF7" stroke="#0F172A" strokeWidth="1.5" />
        <rect x="10" y="14" width="4" height="6" fill="#78350F" />
        <rect x="7" y="13" width="2" height="2" fill="#38BDF8" />
        <rect x="15" y="13" width="2" height="2" fill="#38BDF8" />
      </svg>
    )
  }
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" className="pixelated select-none" aria-hidden="true">
      {/* Pixel Rocket Launching to Next Chapter */}
      <rect x="10" y="3" width="4" height="2" fill="#E0532C" />
      <rect x="9" y="5" width="6" height="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="11" y="8" width="2" height="2" fill="#38BDF8" />
      <rect x="6" y="12" width="3" height="4" fill="#1D4ED8" />
      <rect x="15" y="12" width="3" height="4" fill="#1D4ED8" />
      <rect x="10" y="16" width="4" height="3" fill="#F59E0B" />
      <rect x="11" y="19" width="2" height="2" fill="#FDE047" />
    </svg>
  )
}

function PixelTrophyIcon({ accent }) {
  return (
    <svg width="26" height="26" viewBox="0 0 12 12" className="pixelated flex-none" aria-hidden="true">
      <rect x="3" y="1" width="6" height="5" fill={accent} />
      <rect x="2" y="2" width="1" height="3" fill="#111827" />
      <rect x="9" y="2" width="1" height="3" fill="#111827" />
      <rect x="4" y="2" width="2" height="2" fill="#FEF08A" />
      <rect x="5" y="6" width="2" height="3" fill="#111827" />
      <rect x="3" y="9" width="6" height="2" fill="#111827" />
    </svg>
  )
}

// Retro Pixel Sunflower sprouting on bottom-left of Retro Browser Portrait (Ref Image 1!)
function PixelSunflower() {
  return (
    <svg width="32" height="44" viewBox="0 0 12 16" className="pixelated select-none" aria-hidden="true">
      <rect x="5" y="9" width="2" height="7" fill="#15803D" />
      <rect x="3" y="12" width="2" height="2" fill="#22C55E" />
      <rect x="7" y="11" width="2" height="2" fill="#22C55E" />
      {/* Petals */}
      <rect x="4" y="1" width="4" height="2" fill="#FACC15" />
      <rect x="4" y="7" width="4" height="2" fill="#FACC15" />
      <rect x="2" y="3" width="2" height="4" fill="#FACC15" />
      <rect x="8" y="3" width="2" height="4" fill="#FACC15" />
      <rect x="3" y="2" width="6" height="6" fill="#FDE047" />
      {/* Brown center */}
      <rect x="4" y="3" width="4" height="4" fill="#78350F" />
      <rect x="5" y="4" width="2" height="2" fill="#92400E" />
    </svg>
  )
}

// Retro Pixel Clouds & Glowing Moon Tucked Bottom-Right of Browser Window (Ref Image 1!)
function PixelBrowserCloudsMoon() {
  return (
    <svg
      width="220"
      height="78"
      viewBox="0 0 110 39"
      className="pixelated select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Glowing Golden Pixel Moon */}
      <rect x="76" y="4" width="16" height="20" fill="#FDE047" />
      <rect x="72" y="8" width="24" height="12" fill="#FDE047" />
      <rect x="78" y="7" width="10" height="8" fill="#FEF9C3" />
      <rect x="84" y="14" width="4" height="4" fill="#FACC15" />

      {/* Fluffy Layered Sky-Blue & White Pixel Clouds */}
      <rect x="14" y="22" width="90" height="17" fill="#BFDBFE" />
      <rect x="6" y="28" width="102" height="11" fill="#DBEAFE" />
      <rect x="22" y="16" width="28" height="12" fill="#FFFFFF" />
      <rect x="28" y="12" width="16" height="6" fill="#FFFFFF" />
      <rect x="56" y="20" width="24" height="10" fill="#FFFFFF" />
      <rect x="82" y="22" width="20" height="10" fill="#FFFFFF" />
      <rect x="14" y="28" width="38" height="7" fill="#EFF6FF" />
      <rect x="64" y="30" width="36" height="6" fill="#EFF6FF" />
    </svg>
  )
}

// Retro Pixel Speech Bubble with Pointer Tail (Ref Image 1: TAURUS / 169 CM / PURPLE)
function PixelSpeechBubble({ bg, children }) {
  return (
    <span className="relative inline-block">
      <span
        style={{ backgroundColor: bg }}
        className="inline-block px-3.5 py-1 border-[3px] border-[#0F172A] shadow-[3px_3px_0px_#0F172A] font-pixel text-sm sm:text-base text-[#0F172A] leading-tight"
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        style={{ backgroundColor: bg }}
        className="absolute -bottom-1.5 right-4 w-2.5 h-2.5 border-r-[3px] border-b-[3px] border-[#0F172A] rotate-45"
      />
    </span>
  )
}

function RetroJourneyBrowser() {
  const [activeId, setActiveId] = useState(EDUCATION_STAGES[0].id)
  const prefersReducedMotion = useReducedMotion()
  const activeStage =
    EDUCATION_STAGES.find((s) => s.id === activeId) || EDUCATION_STAGES[0]

  return (
    <div className="pixel-window bg-[#5874F4] overflow-hidden">
      {/* 1. Retro Browser Top Tab Chrome (Ref Image 1) */}
      <div className="bg-[#435EE0] px-4 pt-3 flex flex-wrap items-end justify-between gap-3 border-b-[3px] border-[#0F172A]">
        <div className="flex items-end gap-3">
          {/* 3 Traffic Light Dots */}
          <div className="flex items-center gap-1.5 pb-2.5" aria-hidden="true">
            <span className="w-3.5 h-3.5 rounded-full bg-[#EF4444] border-2 border-[#0F172A]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#FDE047] border-2 border-[#0F172A]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#4ADE80] border-2 border-[#0F172A]" />
          </div>

          {/* Stepped Active Browser Tab */}
          <div className="bg-[#FAF9F5] border-t-[3px] border-x-[3px] border-[#0F172A] px-5 py-1.5 -mb-[3px] relative z-10">
            <span className="font-pixel text-sm sm:text-base text-[#0F172A]">
              EDUCATION.LOG
            </span>
          </div>
        </div>

        {/* Fake Retro Search Bar & Window Controls */}
        <div className="hidden sm:flex items-center gap-2 pb-2">
          <div className="flex items-center gap-1.5 px-3 py-0.5 bg-[#FEF3C7] border-2 border-[#0F172A] text-xs font-pixel text-[#0F172A]">
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>purwakarta.dev</span>
          </div>
          <span className="w-6 h-6 bg-[#FEF08A] border-2 border-[#0F172A] text-[#0F172A] font-pixel text-xs flex items-center justify-center" aria-hidden="true">
            -
          </span>
          <span className="w-6 h-6 bg-[#EF4444] border-2 border-[#0F172A] text-white font-pixel text-xs flex items-center justify-center" aria-hidden="true">
            x
          </span>
        </div>
      </div>

      {/* 2. Classic URL Address Bar Row */}
      <div className="bg-[#FAF9F5] px-4 py-2.5 border-b-[3px] border-[#0F172A] flex items-center gap-3">
        <RotateCw className="w-4 h-4 text-[#0F172A] flex-none" aria-hidden="true" />
        <div className="flex-1 bg-[#2C241E] text-[#FEF9C3] border-2 border-[#0F172A] px-3.5 py-1 text-xs sm:text-sm truncate">
          https://www.raziefafkar.my.id/journey/{activeStage.id}
        </div>
        <div className="w-8 h-7 bg-[#FEF08A] border-2 border-[#0F172A] flex items-center justify-center flex-none" aria-hidden="true">
          <Folder className="w-4 h-4 text-[#0F172A]" />
        </div>
      </div>

      {/* 3. Main Interactive Retro Browser Canvas (Ref Image 1 Layout + High Contrast) */}
      <div className="relative p-5 sm:p-8 lg:p-10">
        {/* Stage Selector Pills Inside Browser */}
        <div
          role="tablist"
          aria-label="Pilih riwayat pendidikan"
          className="flex flex-wrap items-center gap-2.5 mb-7"
        >
          {EDUCATION_STAGES.map((stage) => {
            const selected = stage.id === activeStage.id
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(stage.id)}
                className={`min-h-[44px] px-4 py-1.5 border-[3px] border-[#0F172A] font-pixel text-sm sm:text-base transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  selected
                    ? 'bg-[#FDE047] text-[#0F172A] shadow-[4px_4px_0px_#0F172A] -translate-y-0.5'
                    : 'bg-[#FAF9F5] text-[#0F172A] shadow-[2px_2px_0px_#0F172A] hover:bg-[#FEF9C3]'
                }`}
              >
                {stage.tabLabel} · {stage.period}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start relative z-10"
          >
            {/* LEFT (4 Cols): Zero-Photo Pixel Stage Emblem Card + Pixel Sunflower */}
            <div className="lg:col-span-4 relative">
              <div className="bg-[#FFEAD7] border-[3px] border-[#0F172A] shadow-[5px_5px_0px_#0F172A] p-4">
                <div className="bg-[#FAF9F5] border-2 border-[#0F172A] px-3 py-1.5 flex items-center justify-between gap-2 mb-3">
                  <span className="font-pixel text-sm text-[#0F172A]">
                    {activeStage.code}
                  </span>
                  <span className="px-2 py-0.5 bg-[#FDE047] border-2 border-[#0F172A] font-pixel text-xs text-[#0F172A]">
                    ★ {activeStage.stars}/5
                  </span>
                </div>

                {/* Pure Pixel Emblem Display (Zero Photos Here!) */}
                <div className="relative aspect-[4/3.6] pixel-checker-bg border-2 border-[#0F172A] flex flex-col items-center justify-center p-5 text-center">
                  <div
                    className="w-28 h-28 border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] flex items-center justify-center mb-3"
                    style={{ backgroundColor: activeStage.emblemBg }}
                  >
                    <PixelEducationEmblem stageId={activeStage.id} />
                  </div>
                  <span className="px-3 py-1 bg-[#FAF9F5] border-2 border-[#0F172A] font-pixel text-sm text-[#0F172A]">
                    {activeStage.period}
                  </span>
                </div>
              </div>

              {/* Cute Sprouting Pixel Sunflower Bottom-Left */}
              <div className="hidden sm:block absolute -bottom-3 -left-3 z-20">
                <PixelSunflower />
              </div>
            </div>

            {/* RIGHT (8 Cols): Tactile Identity Rows + Selection Marquee with Pixel Speech-Bubble Pills */}
            <div className="lg:col-span-8 flex flex-col gap-6 pb-8 sm:pb-12">
              {/* Top Profile Info Card */}
              <div className="bg-[#FAF9F5] border-[3px] border-[#0F172A] shadow-[5px_5px_0px_#0F172A] p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 mb-4 border-b-2 border-[#0F172A]/15">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#E0E7FF] border-2 border-[#0F172A] font-pixel text-xs text-[#0F172A] mb-1">
                      INSTITUSI
                    </span>
                    <h4 className="font-arcade text-xl sm:text-2xl text-[#0F172A] leading-tight">
                      {activeStage.school}
                    </h4>
                  </div>

                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#FEF08A] border-2 border-[#0F172A] font-pixel text-xs text-[#0F172A] mb-1">
                      FOKUS
                    </span>
                    <p className="text-sm text-[#1D4ED8] leading-snug mt-0.5">
                      {activeStage.major}
                    </p>
                  </div>

                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#DCFCE7] border-2 border-[#0F172A] font-pixel text-xs text-[#0F172A] mb-1">
                      PERIODE &amp; KOTA
                    </span>
                    <p className="text-sm text-[#0F172A] leading-snug mt-0.5">
                      {activeStage.period} · {activeStage.city}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed">
                  {activeStage.desc}
                </p>
              </div>

              {/* Selection Marquee Box with 4 White Resize Handles + Speech-Bubble Pills (Ref Image 1!) */}
              <div className="relative border-2 border-dashed border-white/85 bg-[#1E3A8A]/45 p-5 sm:p-6">
                {/* 4 White Pixel Resize Handles on Corners */}
                <span aria-hidden="true" className="w-2.5 h-2.5 bg-white border border-[#0F172A] absolute -top-1.5 -left-1.5" />
                <span aria-hidden="true" className="w-2.5 h-2.5 bg-white border border-[#0F172A] absolute -top-1.5 -right-1.5" />
                <span aria-hidden="true" className="w-2.5 h-2.5 bg-white border border-[#0F172A] absolute -bottom-1.5 -left-1.5" />
                <span aria-hidden="true" className="w-2.5 h-2.5 bg-white border border-[#0F172A] absolute -bottom-1.5 -right-1.5" />

                <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                  {activeStage.bubbles.map((b) => (
                    <div key={b.label} className="flex items-center gap-2.5">
                      <span className="font-pixel text-sm text-white tracking-wide">
                        {b.label}
                      </span>
                      <PixelSpeechBubble bg={b.bg}>{b.value}</PixelSpeechBubble>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom-Right Pixel Clouds & Golden Pixel Moon Decoration (Ref Image 1!) */}
        <div className="hidden sm:block absolute bottom-0 right-2 z-0 opacity-95">
          <PixelBrowserCloudsMoon />
        </div>
      </div>
    </div>
  )
}

export default function Progression() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="progression"
      aria-labelledby="progression-heading"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#F7F2E6] text-[#111827] relative py-24 sm:py-32 lg:py-36 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 relative z-10 w-full space-y-24 sm:space-y-32">
        {/* Global Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <PixelReveal variant="pop">
            <h2
              id="progression-heading"
              className="font-arcade text-4xl xs:text-5xl sm:text-6xl text-[#111827] leading-none"
            >
              JOURNEY &amp; CREDENTIALS
            </h2>
          </PixelReveal>

          <PixelReveal variant="up" delay={0.08}>
            <p className="text-sm sm:text-base text-neutral-800 mt-4 leading-relaxed">
              Riwayat pendidikan, amanah kepemimpinan organisasi, prestasi nasional, pengalaman PKL
              Diskominfo Purwakarta, serta sertifikasi TOEFL 557.
            </p>
          </PixelReveal>
        </div>

        {/* CHAPTER: RETRO BROWSER EDUCATION & PROFILE WINDOW */}
        <div>
          <PixelReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-8">
            <h3 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
              EDUCATION &amp; PROFILE BROWSER
            </h3>
            <span className="font-pixel text-sm text-[#1D4ED8]">
              PILIH TAB PENDIDIKAN
            </span>
          </PixelReveal>

          <PixelReveal variant="pop">
            <RetroJourneyBrowser />
          </PixelReveal>
        </div>

        {/* CHAPTER: GUILD LEADERSHIP (Clean 3-Col Grid, zero unnecessary search bar!) */}
        <div>
          <PixelReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-8">
            <div>
              <h3 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
                LEADERSHIP MANDATES
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 mt-2">
                Lima mandat kepemimpinan lintas organisasi siswa, taruna, dan pramuka.
              </p>
            </div>
            <span className="font-pixel text-sm text-[#1D4ED8]">
              5 ACTIVE &amp; PAST ROLES
            </span>
          </PixelReveal>

          <StaggerGroup stagger={0.075} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP_MANDATES.map((card, idx) => (
              <StaggerItem key={card.id} variant={idx % 2 === 0 ? 'left' : 'right'}>
                <div className="h-full pixel-window bg-white p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="w-4 h-4 flex-none border-2 border-[#111827]"
                        style={{ backgroundColor: card.accent }}
                        aria-hidden="true"
                      />
                      <span className="font-pixel text-sm text-neutral-700">{card.code}</span>
                    </div>

                    <h4 className="font-arcade text-xl text-[#111827] leading-snug">
                      {card.title}
                    </h4>
                    <p className="text-sm text-neutral-700 mt-2 leading-relaxed">
                      {card.sub}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t-2 border-[#111827]/12 flex items-center justify-between font-pixel text-sm">
                    <span className="text-[#1D4ED8]">{card.tag}</span>
                    <span className="text-neutral-700">{card.period}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* CHAPTER: TROPHY CABINET (WCAG AA/AAA Contrast Fixed!) */}
        <div id="prestasi" aria-label="Prestasi dan Penghargaan Razief Afkar Rusli" className="scroll-mt-20">
          <PixelReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-8">
            <h3 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
              TROPHY CABINET
            </h3>
            <span className="font-pixel text-sm text-neutral-700">
              VERIFIED AWARDS
            </span>
          </PixelReveal>

          <StaggerGroup stagger={0.09} className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {HONORS.map((item) => (
              <StaggerItem key={item.id} variant="pop">
                <div className="h-full pixel-window bg-white p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <PixelTrophyIcon accent={item.accent} />
                      <span
                        className="font-pixel text-sm px-2.5 py-0.5 border-2 border-[#111827]"
                        style={{ backgroundColor: item.accent, color: item.badgeText }}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="font-arcade text-xl sm:text-2xl text-[#111827] leading-snug mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-neutral-700 leading-snug mb-4">
                      {item.subtitle}
                    </p>

                    <ul className="space-y-2 pt-3.5 border-t-2 border-[#111827]/10">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-neutral-800 leading-snug">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 bg-[#111827] flex-none"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-3 border-t-2 border-[#111827]/10 flex items-center justify-between font-pixel text-sm text-[#15803D]">
                    <span>RECORD #{item.num}</span>
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      VERIFIED
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* CHAPTER: PKL DISKOMINFO & TOEFL 557 CERTIFICATE */}
        <div
          id="sertifikasi"
          aria-label="Pengalaman PKL dan Sertifikasi TOEFL Razief Afkar Rusli"
          className="scroll-mt-20"
        >
          <PixelReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-8">
            <h3 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
              EXPERIENCE &amp; CERTIFICATIONS
            </h3>
            <span className="font-pixel text-sm text-neutral-700">
              VERIFIED RECORD · 2026
            </span>
          </PixelReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left (5 cols): Diskominfo PKL */}
            <PixelReveal variant="left" className="lg:col-span-5 pixel-window bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-4 mb-6 pb-5 border-b-2 border-[#111827]/12">
                  <div className="w-13 h-13 bg-[#EEF5FF] border-[3px] border-[#111827] p-1.5 flex items-center justify-center flex-none">
                    <img
                      src="/projects/purwakarta-icon.webp"
                      alt="Logo Diskominfo Kabupaten Purwakarta"
                      width={52}
                      height={52}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-arcade text-xl sm:text-2xl text-[#111827] leading-snug">
                      Application Developer Intern
                    </h4>
                    <p className="text-sm text-[#1D4ED8] mt-1">
                      Diskominfo Kabupaten Purwakarta · PKL 2026
                    </p>
                  </div>
                </div>

                <p className="text-sm text-neutral-800 leading-relaxed">
                  Mengelola aplikasi internal pemerintahan daerah serta merancang dan membangun
                  proyek web resmi, termasuk portal direktori subdomain, katalog aplikasi layanan
                  digital, dan platform literasi publik DigiSafe Purwakarta.
                </p>

                <ul className="mt-6 pt-5 border-t-2 border-[#111827]/10 space-y-3 text-sm text-neutral-800">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#15803D] mt-0.5 flex-none" aria-hidden="true" />
                    <span>Pengelolaan dan pemeliharaan aplikasi internal instansi pemerintah.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#15803D] mt-0.5 flex-none" aria-hidden="true" />
                    <span>Pengembangan portal direktori publik purwakartakab.go.id dan desa.id.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#15803D] mt-0.5 flex-none" aria-hidden="true" />
                    <span>Pengembangan platform edukasi keamanan siber DigiSafe Purwakarta.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 pt-4 border-t-2 border-[#111827]/10 flex items-center justify-between text-sm text-neutral-700">
                <span>Purwakarta, Jawa Barat</span>
                <span className="font-pixel text-xs text-[#15803D]">VERIFIED PKL</span>
              </div>
            </PixelReveal>

            {/* Right (7 cols): TOEFL 557 Certificate */}
            <PixelReveal variant="right" delay={0.08} className="lg:col-span-7 relative pixel-window bg-[#FFFDF7] p-6 sm:p-9 flex flex-col justify-between overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border-2 border-dashed border-amber-800/25"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b-2 border-[#111827]/12">
                  <div>
                    <h4 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
                      TOEFL Prediction Test
                    </h4>
                    <p className="text-sm text-neutral-700 mt-2">
                      Certificate of Achievement · Razief Afkar Rusli
                    </p>
                  </div>

                  <div className="px-4 py-3 bg-[#111827] text-white border-[3px] border-[#111827] text-right">
                    <span className="block font-pixel text-xs text-sky-300">
                      TOTAL SCORE
                    </span>
                    <span className="font-arcade text-4xl sm:text-5xl text-[#FEF08A] tabular-nums leading-none mt-0.5 block">
                      557
                    </span>
                  </div>
                </div>

                {/* Animated Pixel Bars Filling Sequentially */}
                <div className="mt-7 space-y-5">
                  {TOEFL_SECTIONS.map((sec, idx) => {
                    const pct = Math.round((sec.score / sec.max) * 100)
                    return (
                      <div key={sec.label}>
                        <div className="flex items-baseline justify-between gap-2 mb-2">
                          <span className="text-sm text-[#111827]">
                            {sec.label}
                          </span>
                          <span className="font-pixel text-base text-[#1D4ED8] tabular-nums">
                            {sec.score}
                          </span>
                        </div>
                        <div className="h-4 w-full bg-[#E5E3DC] border-2 border-[#111827] overflow-hidden p-0.5">
                          <motion.div
                            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.01 }
                                : {
                                    duration: 0.65,
                                    delay: 0.1 + idx * 0.12,
                                    ease: [0.16, 1, 0.3, 1],
                                  }
                            }
                            style={{ width: `${pct}%`, transformOrigin: 'left center' }}
                            className="h-full bg-[#1D4ED8]"
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>

                <dl className="mt-7 pt-5 border-t-2 border-[#111827]/12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <dt className="font-pixel text-xs text-neutral-700">REG. NO</dt>
                    <dd className="font-pixel text-base text-[#111827] tabular-nums mt-0.5">
                      2609308576
                    </dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-xs text-neutral-700">NPSN</dt>
                    <dd className="font-pixel text-base text-[#111827] mt-0.5">K9998792</dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-xs text-neutral-700">TEST DATE</dt>
                    <dd className="text-[#111827] mt-0.5">13 Sep 2026</dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-xs text-neutral-700">VALID UNTIL</dt>
                    <dd className="text-[#15803D] mt-0.5">13 Sep 2028</dd>
                  </div>
                </dl>
              </div>

              {/* Bottom Issuer Block + PDF Actions */}
              <div className="relative z-10 mt-7 pt-5 border-t-2 border-[#111827]/12 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-[#111827]">
                    Central Course, Kampung Inggris, Pare, Kediri
                  </p>
                  <span className="font-pixel text-xs text-neutral-700 block mt-0.5">
                    SK DIKNAS 421.9/7845/418.20/2024
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/toefl-central-course-razief.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#111827] text-white font-pixel text-sm sm:text-base hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <span>LIHAT PDF</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="/toefl-central-course-razief.pdf"
                    download="TOEFL-Central-Course-Razief-Afkar-Rusli.pdf"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-white text-[#111827] font-pixel text-sm sm:text-base hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>UNDUH PDF</span>
                  </a>
                </div>
              </div>
            </PixelReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
