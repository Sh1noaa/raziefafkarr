import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Search, Check, X, Download, ExternalLink, RotateCcw } from 'lucide-react'
import { PixelReveal, StaggerGroup, StaggerItem } from './PixelMotion'

const ACADEMIC_NODES = [
  {
    id: 1,
    stage: 'STAGE 01',
    school: 'SDIT Al-Manar',
    level: 'Early Education',
    period: '2015 - 2021',
    desc: 'Fondasi dasar karakter, kedisiplinan belajar, dan pembentukan nilai budi pekerti yang kokoh.',
    isPlaceholder: false,
    mapX: 120,
    mapY: 112,
    accent: '#4D9E3F',
  },
  {
    id: 2,
    stage: 'STAGE 02',
    school: 'SMP Negeri 1 Purwakarta',
    level: 'Middle School',
    period: '2021 - 2024',
    desc: 'Mulai aktif dalam dinamika organisasi kesiswaan, public speaking, dan kerja sama tim.',
    isPlaceholder: false,
    mapX: 335,
    mapY: 78,
    accent: '#0284C7',
  },
  {
    id: 3,
    stage: 'STAGE 03',
    school: 'SMK Negeri 2 Purwakarta',
    level: 'Software Engineering (RPL)',
    period: '2024 - Present',
    desc: 'Fokus mendalam pada Rekayasa Perangkat Lunak, pengembangan full-stack web, mobile, IoT Raspberry Pi, serta PKL di Diskominfo Purwakarta.',
    isPlaceholder: false,
    mapX: 565,
    mapY: 108,
    accent: '#1D4ED8',
  },
  {
    id: 4,
    stage: 'NEXT WARP',
    school: '???',
    level: 'Next Chapter',
    period: 'Future Horizon',
    desc: 'Gerbang perguruan tinggi dan eksplorasi teknologi berskala nasional maupun internasional yang sedang dipersiapkan.',
    isPlaceholder: true,
    mapX: 780,
    mapY: 74,
    accent: '#E0532C',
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
    accent: '#E0532C',
    keywords: 'pasusja ketua umum cadet leadership coordinator 1600 organisasi 2026',
  },
  {
    id: 'osis',
    code: 'OSIS-02',
    title: 'Sekretaris Umum OSIS',
    sub: 'SMKN 2 Purwakarta',
    period: '2025 - 2026',
    tag: 'GOVERN',
    accent: '#1D4ED8',
    keywords: 'osis sekretaris umum administration governance smkn 2 purwakarta 2025 2026',
  },
  {
    id: 'gpw',
    code: 'GPW-03',
    title: 'Battalion Leader',
    sub: 'Gapura Panca Waluya (~200 peserta)',
    period: '2025',
    tag: 'COMMAND',
    accent: '#D97706',
    keywords: 'battalion leader gapura panca waluya jawa barat 200 xtik tech 2025',
  },
  {
    id: 'scout',
    code: 'SCOUT-04',
    title: 'Scout Secretary & Pradana',
    sub: 'Admin Records & Correspondence',
    period: '2025 - 2026',
    tag: 'FIELD OPS',
    accent: '#0284C7',
    keywords: 'pramuka scout secretary pradana krani gajah mada field ops 2025 2026',
  },
  {
    id: 'garuda',
    code: 'GARUDA-05',
    title: 'Ketua Garuda Penegak',
    sub: 'Highest Scout Rank 2026',
    period: '2026',
    tag: 'HONOR RANK',
    accent: '#15803D',
    keywords: 'garuda penegak pramuka scout honor rank ketua 2026',
  },
]

const HONORS = [
  {
    id: 'arjuna',
    num: '01',
    title: 'Juara Umum Arjuna',
    subtitle: 'Olimpiade Prestasi Pelajar Nasional',
    accent: '#F59E0B',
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
    accent: '#0284C7',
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

function PixelOverworldMap({ activeNodeId, onSelectNode }) {
  const activeNode = ACADEMIC_NODES.find((n) => n.id === activeNodeId) || ACADEMIC_NODES[2]

  return (
    <div className="pixel-window bg-[#DDF2FD] overflow-hidden mb-8">
      <div className="bg-[#111827] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[#111827]">
        <span className="font-pixel text-[10px] text-sky-200">
          OVERWORLD MAP · PURWAKARTA QUEST
        </span>
        <span className="font-pixel text-[10px] text-[#FEF08A]">
          {activeNode.stage}: {activeNode.school}
        </span>
      </div>

      <div className="w-full overflow-x-auto scrollbar-none">
        <svg
          viewBox="0 0 900 176"
          className="w-full min-w-[640px] h-auto block pixelated select-none"
          role="img"
          aria-label="Peta perjalanan akademik pixel dari SDIT Al-Manar sampai SMK Negeri 2 Purwakarta dan gerbang berikutnya"
        >
          <rect x="0" y="0" width="900" height="176" fill="#BAE6FD" />
          <rect x="0" y="0" width="900" height="46" fill="#7DD3FC" />
          <g fill="#FFFDF7">
            <rect x="48" y="18" width="44" height="10" />
            <rect x="58" y="10" width="24" height="8" />
            <rect x="260" y="14" width="54" height="10" />
            <rect x="274" y="6" width="26" height="8" />
            <rect x="615" y="20" width="48" height="10" />
            <rect x="628" y="12" width="22" height="8" />
          </g>

          <rect x="0" y="114" width="900" height="62" fill="#64AD37" />
          <rect x="0" y="110" width="900" height="6" fill="#8BC93F" />
          <rect x="0" y="148" width="900" height="28" fill="#4B8E2C" />

          {[42, 224, 448, 672, 856].map((tx, idx) => {
            const ty = idx % 2 === 0 ? 104 : 96
            return (
              <g key={tx}>
                <rect x={tx + 4} y={ty + 14} width="4" height="8" fill="#78350F" />
                <rect x={tx} y={ty + 8} width="12" height="6" fill="#166534" />
                <rect x={tx + 2} y={ty + 2} width="8" height="6" fill="#15803D" />
                <rect x={tx + 4} y={ty - 2} width="4" height="4" fill="#22C55E" />
              </g>
            )
          })}

          <path
            d="M 120 124 L 220 124 L 220 92 L 335 92 L 455 92 L 455 120 L 565 120 L 680 120 L 680 86 L 780 86"
            fill="none"
            stroke="#92400E"
            strokeWidth="12"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M 120 124 L 220 124 L 220 92 L 335 92 L 455 92 L 455 120 L 565 120 L 680 120 L 680 86 L 780 86"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="6"
            strokeDasharray="8 6"
            strokeLinecap="square"
          />

          {ACADEMIC_NODES.map((node) => {
            const isSelected = node.id === activeNodeId
            return (
              <g
                key={node.id}
                onClick={() => onSelectNode(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Pilih ${node.school} (${node.period})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectNode(node.id)
                  }
                }}
              >
                <rect
                  x={node.mapX - 24}
                  y={node.mapY + 2}
                  width="48"
                  height="14"
                  fill={isSelected ? '#FEF08A' : '#E2E8F0'}
                  stroke="#111827"
                  strokeWidth="2"
                />

                {node.id === 1 && (
                  <g>
                    <rect x={node.mapX - 14} y={node.mapY - 22} width="28" height="22" fill="#FFFDF7" stroke="#111827" strokeWidth="2" />
                    <polygon points={`${node.mapX - 18},${node.mapY - 20} ${node.mapX},${node.mapY - 36} ${node.mapX + 18},${node.mapY - 20}`} fill="#E0532C" stroke="#111827" strokeWidth="2" />
                    <rect x={node.mapX - 4} y={node.mapY - 12} width="8" height="12" fill="#78350F" />
                    <rect x={node.mapX - 11} y={node.mapY - 16} width="5" height="5" fill="#7DD3FC" />
                    <rect x={node.mapX + 6} y={node.mapY - 16} width="5" height="5" fill="#7DD3FC" />
                  </g>
                )}

                {node.id === 2 && (
                  <g>
                    <rect x={node.mapX - 18} y={node.mapY - 24} width="36" height="24" fill="#EFF6FF" stroke="#111827" strokeWidth="2" />
                    <rect x={node.mapX - 20} y={node.mapY - 30} width="40" height="8" fill="#0284C7" stroke="#111827" strokeWidth="2" />
                    <rect x={node.mapX - 12} y={node.mapY - 18} width="6" height="6" fill="#38BDF8" />
                    <rect x={node.mapX + 6} y={node.mapY - 18} width="6" height="6" fill="#38BDF8" />
                    <rect x={node.mapX - 4} y={node.mapY - 12} width="8" height="12" fill="#1E3A8A" />
                  </g>
                )}

                {node.id === 3 && (
                  <g>
                    <rect x={node.mapX - 18} y={node.mapY - 32} width="36" height="32" fill="#1E293B" stroke="#111827" strokeWidth="2" />
                    <rect x={node.mapX - 2} y={node.mapY - 44} width="4" height="12" fill="#111827" />
                    <rect x={node.mapX - 3} y={node.mapY - 48} width="6" height="4" fill="#4ADE80" />
                    <rect x={node.mapX - 12} y={node.mapY - 26} width="24" height="12" fill="#1D4ED8" />
                    <rect x={node.mapX - 8} y={node.mapY - 22} width="6" height="2" fill="#FEF08A" />
                    <rect x={node.mapX - 8} y={node.mapY - 18} width="12" height="2" fill="#93C5FD" />
                    <rect x={node.mapX - 5} y={node.mapY - 10} width="10" height="10" fill="#94A3B8" />
                  </g>
                )}

                {node.id === 4 && (
                  <g>
                    <rect x={node.mapX - 16} y={node.mapY - 36} width="32" height="36" fill="#111827" />
                    <rect x={node.mapX - 12} y={node.mapY - 32} width="24" height="30" fill="#1D4ED8" />
                    <rect x={node.mapX - 8} y={node.mapY - 28} width="16" height="22" fill="#38BDF8" />
                    <rect x={node.mapX - 4} y={node.mapY - 24} width="8" height="14" fill="#FEF08A" />
                  </g>
                )}

                <text
                  x={node.mapX}
                  y={node.mapY + 12}
                  textAnchor="middle"
                  fill="#111827"
                  fontSize="8.5"
                  fontFamily="Silkscreen, monospace"
                  fontWeight="bold"
                >
                  {node.isPlaceholder ? 'NEXT ?' : `0${node.id}`}
                </text>
              </g>
            )
          })}

          <g
            transform={`translate(${activeNode.mapX - 34}, ${activeNode.mapY - 18})`}
            className="transition-all duration-300"
          >
            <g className="animate-pixel-hop">
              <rect x="3" y="0" width="8" height="3" fill="#1E293B" />
              <rect x="3" y="3" width="8" height="6" fill="#FDE4C8" />
              <rect x="5" y="5" width="1.5" height="1.5" fill="#111827" />
              <rect x="8.5" y="5" width="1.5" height="1.5" fill="#111827" />
              <rect x="2" y="9" width="10" height="7" fill="#E0532C" />
              <rect x="3" y="16" width="3" height="5" fill="#1E3A8A" />
              <rect x="8" y="16" width="3" height="5" fill="#1E3A8A" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}

export default function Progression() {
  const [activeStageId, setActiveStageId] = useState(3)
  const [searchQuery, setSearchQuery] = useState('')
  const prefersReducedMotion = useReducedMotion()

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredMandates = LEADERSHIP_MANDATES.filter((card) => {
    if (!normalizedQuery) return true
    return (
      card.title.toLowerCase().includes(normalizedQuery) ||
      card.sub.toLowerCase().includes(normalizedQuery) ||
      card.code.toLowerCase().includes(normalizedQuery) ||
      card.period.toLowerCase().includes(normalizedQuery) ||
      card.keywords.includes(normalizedQuery)
    )
  })

  return (
    <section
      id="progression"
      aria-labelledby="progression-heading"
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#F7F2E6] text-[#111827] relative py-24 sm:py-32 lg:py-36 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 relative z-10 w-full space-y-24 sm:space-y-32">
        {/* Global Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <PixelReveal variant="down">
            <span className="font-pixel text-[11px] text-[#1D4ED8] tracking-widest block mb-3">
              WORLD 05 · ADVENTURE LOG
            </span>
          </PixelReveal>

          <PixelReveal variant="pop" delay={0.06}>
            <h2
              id="progression-heading"
              className="font-arcade text-xl xs:text-2xl sm:text-3xl md:text-4xl text-[#111827] leading-snug"
            >
              QUEST &amp; CREDENTIALS
            </h2>
          </PixelReveal>

          <PixelReveal variant="up" delay={0.12}>
            <p className="text-sm sm:text-base text-neutral-700 mt-4 leading-relaxed">
              Peta perjalanan akademik, amanah kepemimpinan organisasi, lemari trofi prestasi
              nasional, pengalaman PKL Diskominfo Purwakarta, dan sertifikasi TOEFL 557.
            </p>
          </PixelReveal>
        </div>

        {/* =================================================================
            CHAPTER 01: ACADEMIC OVERWORLD (Spacious 2x2 Grid beneath Map!)
           ================================================================= */}
        <div>
          <PixelReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-8">
            <h3 className="font-pixel text-base sm:text-lg text-[#111827]">
              01 · ACADEMIC OVERWORLD
            </h3>
            <span className="font-pixel text-[10px] text-[#1D4ED8]">
              KLIK LOKASI DI PETA · STAGE 01-04
            </span>
          </PixelReveal>

          <PixelReveal variant="pop">
            <PixelOverworldMap activeNodeId={activeStageId} onSelectNode={setActiveStageId} />
          </PixelReveal>

          <StaggerGroup stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {ACADEMIC_NODES.map((node) => {
              const isSelected = node.id === activeStageId
              return (
                <StaggerItem key={node.id} variant="up">
                  <button
                    type="button"
                    onClick={() => setActiveStageId(node.id)}
                    aria-pressed={isSelected}
                    className={`w-full h-full text-left p-5 sm:p-6 border-[3px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isSelected
                        ? 'bg-[#FEF08A] border-[#111827] shadow-[5px_5px_0px_#111827] -translate-y-1'
                        : 'bg-white border-[#111827]/35 hover:border-[#111827]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="font-pixel text-[9.5px] px-2.5 py-0.5 text-white border border-[#111827]"
                        style={{ backgroundColor: node.accent }}
                      >
                        {node.stage}
                      </span>
                      <span className="font-pixel text-[9.5px] text-neutral-700">{node.period}</span>
                    </div>

                    <h4 className="font-pixel text-sm sm:text-base text-[#111827] leading-snug">
                      {node.school}
                    </h4>
                    <p className="text-xs sm:text-sm font-bold text-[#1D4ED8] mt-1 mb-2.5">
                      {node.level}
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                      {node.desc}
                    </p>
                  </button>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>

        {/* =================================================================
            CHAPTER 02: GUILD LEADERSHIP (Spacious 3-Col Grid instead of cramped 5-col!)
           ================================================================= */}
        <div>
          <PixelReveal variant="up" className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 mb-8">
            <div>
              <h3 className="font-pixel text-base sm:text-lg text-[#111827]">
                02 · GUILD LEADERSHIP
              </h3>
              <p className="text-sm text-neutral-700 mt-1.5">
                Lima mandat kepemimpinan lintas organisasi siswa, taruna, dan pramuka.
              </p>
            </div>

            <div className="w-full md:w-80 flex items-center bg-white border-[3px] border-[#111827] shadow-[4px_4px_0px_#111827] px-3">
              <Search className="w-4 h-4 text-neutral-600 flex-none" aria-hidden="true" />
              <label htmlFor="leadership-search" className="sr-only">
                Cari mandat kepemimpinan
              </label>
              <input
                id="leadership-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari OSIS, Garuda, 2026..."
                className="flex-1 min-h-[44px] px-2.5 bg-transparent text-xs sm:text-sm text-[#111827] placeholder:text-neutral-500 focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian kepemimpinan"
                  className="p-1.5 text-neutral-600 hover:text-[#111827]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </PixelReveal>

          {filteredMandates.length === 0 ? (
            <div role="status" className="pixel-window bg-white p-10 text-center">
              <p className="text-sm text-neutral-700 mb-4">
                Tidak ada mandat kepemimpinan untuk kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="pixel-btn inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 bg-[#111827] text-white font-pixel text-[10px]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>TAMPILKAN SEMUA</span>
              </button>
            </div>
          ) : (
            <StaggerGroup stagger={0.075} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMandates.map((card, idx) => (
                <StaggerItem key={card.id} variant={idx % 2 === 0 ? 'left' : 'right'}>
                  <div className="h-full pixel-window bg-white p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className="w-4 h-4 flex-none border-2 border-[#111827]"
                          style={{ backgroundColor: card.accent }}
                          aria-hidden="true"
                        />
                        <span className="font-pixel text-[9.5px] text-neutral-600">{card.code}</span>
                      </div>

                      <h4 className="font-pixel text-sm text-[#111827] leading-snug">
                        {card.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-neutral-700 mt-2 leading-relaxed">
                        {card.sub}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t-2 border-[#111827]/12 flex items-center justify-between font-pixel text-[9px]">
                      <span className="text-[#1D4ED8]">{card.tag}</span>
                      <span className="text-neutral-700">{card.period}</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>

        {/* =================================================================
            CHAPTER 03: TROPHY CABINET (Generous 2x2 Medium-Large Cards!)
           ================================================================= */}
        <div id="prestasi" aria-label="Prestasi dan Penghargaan Razief Afkar Rusli" className="scroll-mt-20">
          <PixelReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-8">
            <h3 className="font-pixel text-base sm:text-lg text-[#111827]">
              03 · TROPHY CABINET
            </h3>
            <span className="font-pixel text-[10px] text-neutral-700">
              VERIFIED AWARDS · 01-04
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
                        className="font-pixel text-[10px] px-2.5 py-1 text-white border-2 border-[#111827]"
                        style={{ backgroundColor: item.accent }}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="font-pixel text-sm sm:text-base text-[#111827] leading-snug mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-snug mb-4">
                      {item.subtitle}
                    </p>

                    <ul className="space-y-2 pt-3.5 border-t-2 border-[#111827]/10">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 leading-snug">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-1.5 h-1.5 bg-[#111827] flex-none"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-3 border-t-2 border-[#111827]/10 flex items-center justify-between font-pixel text-[9px] text-[#15803D]">
                    <span>RECORD #{item.num}</span>
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3 h-3" aria-hidden="true" />
                      VERIFIED
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* =================================================================
            CHAPTER 04: PKL DISKOMINFO & TOEFL 557 CERTIFICATE
            (No AI-slop pill above titles; Central Course cleanly at bottom issuer footer!)
           ================================================================= */}
        <div
          id="sertifikasi"
          aria-label="Pengalaman PKL dan Sertifikasi TOEFL Razief Afkar Rusli"
          className="scroll-mt-20"
        >
          <PixelReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-8">
            <h3 className="font-pixel text-base sm:text-lg text-[#111827]">
              04 · EXPERIENCE &amp; CERTIFICATIONS
            </h3>
            <span className="font-pixel text-[10px] text-neutral-700">
              VERIFIED RECORD · 2026
            </span>
          </PixelReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left (5 cols): Diskominfo PKL sliding smoothly from left */}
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
                    <h4 className="font-pixel text-sm sm:text-base text-[#111827] leading-snug">
                      Application Developer Intern
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8] mt-1">
                      Diskominfo Kabupaten Purwakarta · PKL 2026
                    </p>
                  </div>
                </div>

                <p className="text-sm text-neutral-800 leading-relaxed">
                  Mengelola aplikasi internal pemerintahan daerah serta merancang dan membangun
                  proyek web resmi, termasuk portal direktori subdomain, katalog aplikasi layanan
                  digital, dan platform literasi publik DigiSafe Purwakarta.
                </p>

                <ul className="mt-6 pt-5 border-t-2 border-[#111827]/10 space-y-3 text-xs sm:text-sm text-neutral-800">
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

              <div className="mt-7 pt-4 border-t-2 border-[#111827]/10 flex items-center justify-between text-xs text-neutral-700">
                <span className="font-semibold">Purwakarta, Jawa Barat</span>
                <span className="font-pixel text-[9.5px] text-[#15803D]">VERIFIED PKL</span>
              </div>
            </PixelReveal>

            {/* Right (7 cols): TOEFL 557 Certificate sliding smoothly from right */}
            <PixelReveal variant="right" delay={0.08} className="lg:col-span-7 relative pixel-window bg-[#FFFDF7] p-6 sm:p-9 flex flex-col justify-between overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border-2 border-dashed border-amber-800/25"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b-2 border-[#111827]/12">
                  <div>
                    <h4 className="font-arcade text-sm sm:text-base text-[#111827] leading-snug">
                      TOEFL Prediction Test
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold text-neutral-700 mt-2">
                      Certificate of Achievement · Razief Afkar Rusli
                    </p>
                  </div>

                  <div className="px-4 py-3 bg-[#111827] text-white border-[3px] border-[#111827] shadow-[4px_4px_0px_#1D4ED8] text-right">
                    <span className="block font-pixel text-[8.5px] text-sky-300">
                      TOTAL SCORE
                    </span>
                    <span className="font-arcade text-xl sm:text-2xl text-[#FEF08A] tabular-nums leading-none mt-1.5 block">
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
                          <span className="text-xs sm:text-sm font-bold text-[#111827]">
                            {sec.label}
                          </span>
                          <span className="font-pixel text-xs sm:text-sm text-[#1D4ED8] tabular-nums">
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

                <dl className="mt-7 pt-5 border-t-2 border-[#111827]/12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <dt className="font-pixel text-[8.5px] text-neutral-600">REG. NO</dt>
                    <dd className="font-pixel text-[11px] text-[#111827] tabular-nums mt-1">
                      2609308576
                    </dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-[8.5px] text-neutral-600">NPSN</dt>
                    <dd className="font-pixel text-[11px] text-[#111827] mt-1">K9998792</dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-[8.5px] text-neutral-600">TEST DATE</dt>
                    <dd className="font-bold text-[#111827] mt-1">13 Sep 2026</dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-[8.5px] text-neutral-600">VALID UNTIL</dt>
                    <dd className="font-bold text-[#15803D] mt-1">13 Sep 2028</dd>
                  </div>
                </dl>
              </div>

              {/* Bottom Issuer Block + PDF Actions */}
              <div className="relative z-10 mt-7 pt-5 border-t-2 border-[#111827]/12 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#111827]">
                    Central Course, Kampung Inggris, Pare, Kediri
                  </p>
                  <span className="font-pixel text-[9px] text-neutral-600 block mt-0.5">
                    SK DIKNAS 421.9/7845/418.20/2024
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/toefl-central-course-razief.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#111827] text-white font-pixel text-[10px] hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <span>LIHAT PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href="/toefl-central-course-razief.pdf"
                    download="TOEFL-Central-Course-Razief-Afkar-Rusli.pdf"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-white text-[#111827] font-pixel text-[10px] hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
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
