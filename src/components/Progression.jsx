import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Search,
  Check,
  X,
  Download,
  ExternalLink,
  RotateCcw,
} from 'lucide-react'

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
    badge: '3 Gold Medals',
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
    badge: 'Overall Winner',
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
    badge: '96% Accuracy',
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
    badge: 'Cadet Honor',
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

// Interactive 2D Pixel Overworld Quest Map SVG (Academic Journey 01 -> 04)
function PixelOverworldMap({ activeNodeId, onSelectNode }) {
  const activeNode = ACADEMIC_NODES.find((n) => n.id === activeNodeId) || ACADEMIC_NODES[2]

  return (
    <div className="pixel-card bg-[#DDF2FD] overflow-hidden mb-6">
      <div className="bg-[#111827] text-white px-4 py-2 flex items-center justify-between gap-2">
        <span className="font-pixel text-[10px] text-sky-200">
          OVERWORLD MAP · PURWAKARTA QUEST
        </span>
        <span className="font-pixel text-[9.5px] text-amber-300">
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
          {/* Sky & Clouds */}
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

          {/* Rolling Pixel Meadow Floor */}
          <rect x="0" y="114" width="900" height="62" fill="#64AD37" />
          <rect x="0" y="110" width="900" height="6" fill="#8BC93F" />
          <rect x="0" y="148" width="900" height="28" fill="#4B8E2C" />

          {/* Tiny Pixel Pine Trees */}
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

          {/* Stepped Pixel Cobblestone Trail connecting Stage 1 -> 2 -> 3 -> 4 */}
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

          {/* Interactive Pixel Landmarks */}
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
                {/* Selection Pedestal Halo */}
                <rect
                  x={node.mapX - 24}
                  y={node.mapY + 2}
                  width="48"
                  height="14"
                  fill={isSelected ? '#FEF08A' : '#E2E8F0'}
                  stroke="#111827"
                  strokeWidth="2"
                />

                {/* Distinct Pixel Landmark per Stage */}
                {node.id === 1 && (
                  <g>
                    {/* SDIT Pixel Schoolhouse */}
                    <rect x={node.mapX - 14} y={node.mapY - 22} width="28" height="22" fill="#FFFDF7" stroke="#111827" strokeWidth="2" />
                    <polygon points={`${node.mapX - 18},${node.mapY - 20} ${node.mapX},${node.mapY - 36} ${node.mapX + 18},${node.mapY - 20}`} fill="#E0532C" stroke="#111827" strokeWidth="2" />
                    <rect x={node.mapX - 4} y={node.mapY - 12} width="8" height="12" fill="#78350F" />
                    <rect x={node.mapX - 11} y={node.mapY - 16} width="5" height="5" fill="#7DD3FC" />
                    <rect x={node.mapX + 6} y={node.mapY - 16} width="5" height="5" fill="#7DD3FC" />
                  </g>
                )}

                {node.id === 2 && (
                  <g>
                    {/* SMPN 1 Pixel Hall */}
                    <rect x={node.mapX - 18} y={node.mapY - 24} width="36" height="24" fill="#EFF6FF" stroke="#111827" strokeWidth="2" />
                    <rect x={node.mapX - 20} y={node.mapY - 30} width="40" height="8" fill="#0284C7" stroke="#111827" strokeWidth="2" />
                    <rect x={node.mapX - 12} y={node.mapY - 18} width="6" height="6" fill="#38BDF8" />
                    <rect x={node.mapX + 6} y={node.mapY - 18} width="6" height="6" fill="#38BDF8" />
                    <rect x={node.mapX - 4} y={node.mapY - 12} width="8" height="12" fill="#1E3A8A" />
                  </g>
                )}

                {node.id === 3 && (
                  <g>
                    {/* SMKN 2 Pixel Tech Lab & Antenna */}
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
                    {/* Glowing Pixel Warp Portal ??? */}
                    <rect x={node.mapX - 16} y={node.mapY - 36} width="32" height="36" fill="#111827" />
                    <rect x={node.mapX - 12} y={node.mapY - 32} width="24" height="30" fill="#1D4ED8" />
                    <rect x={node.mapX - 8} y={node.mapY - 28} width="16" height="22" fill="#38BDF8" />
                    <rect x={node.mapX - 4} y={node.mapY - 24} width="8" height="14" fill="#FEF08A" />
                  </g>
                )}

                {/* Stage Number Tag */}
                <text
                  x={node.mapX}
                  y={node.mapY + 12}
                  textAnchor="middle"
                  fill="#111827"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.isPlaceholder ? 'NEXT ?' : `0${node.id}`}
                </text>
              </g>
            )
          })}

          {/* Hopping 8-bit Pixel Traveler standing right beside the selected stage */}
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
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#F3F1E8] text-[#111827] relative py-16 sm:py-24 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10 w-full">
        {/* Global Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <h2
            id="progression-heading"
            className="font-['Playfair_Display'] text-3xl xs:text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#111827] leading-[1.08]"
          >
            Journey, Leadership &amp; Credentials
          </h2>
          <p className="font-['Inter'] text-sm sm:text-base text-neutral-700 mt-3 leading-relaxed">
            Peta perjalanan akademik, amanah kepemimpinan organisasi, prestasi kompetisi nasional,
            pengalaman PKL di Diskominfo Purwakarta, dan sertifikasi TOEFL 557.
          </p>
        </div>

        {/* =================================================================
            PART 1: ACADEMIC JOURNEY (2D PIXEL OVERWORLD QUEST MAP)
           ================================================================= */}
        <div className="mb-20 sm:mb-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-[#111827]/12 mb-6">
            <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#111827]">
              Academic Journey
            </h3>
            <span className="font-pixel text-[10px] text-neutral-700">
              KLIK LOKASI DI PETA · STAGE 01-04
            </span>
          </div>

          <PixelOverworldMap activeNodeId={activeStageId} onSelectNode={setActiveStageId} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACADEMIC_NODES.map((node) => {
              const isSelected = node.id === activeStageId
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveStageId(node.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-4 sm:p-5 border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isSelected
                      ? 'bg-white border-[#111827] shadow-[4px_4px_0px_#111827] -translate-y-0.5'
                      : 'bg-[#FAF9F5] border-[#111827]/25 hover:border-[#111827]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="font-pixel text-[9.5px] px-2 py-0.5 text-white"
                      style={{ backgroundColor: node.accent }}
                    >
                      {node.stage}
                    </span>
                    <span className="font-mono text-[10.5px] text-neutral-600">{node.period}</span>
                  </div>

                  <h4 className="font-['Playfair_Display'] text-lg font-bold text-[#111827] leading-snug">
                    {node.school}
                  </h4>
                  <p className="font-mono text-[11px] text-[#1D4ED8] font-semibold mt-0.5 mb-2">
                    {node.level}
                  </p>
                  <p className="font-['Inter'] text-xs text-neutral-700 leading-relaxed">
                    {node.desc}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* =================================================================
            PART 2: LEADERSHIP MANDATES (SEARCHABLE GUILD ROSTER)
           ================================================================= */}
        <div className="mb-20 sm:mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-[#111827]/12 mb-7">
            <div>
              <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#111827]">
                Leadership Mandates
              </h3>
              <p className="font-['Inter'] text-xs sm:text-sm text-neutral-700 mt-1">
                Lima mandat kepemimpinan lintas organisasi siswa, taruna, dan pramuka.
              </p>
            </div>

            <div className="w-full md:w-80 flex items-center bg-white border-2 border-[#111827] shadow-[3px_3px_0px_#111827] px-3">
              <Search className="w-4 h-4 text-neutral-500 flex-none" aria-hidden="true" />
              <label htmlFor="leadership-search" className="sr-only">
                Cari mandat kepemimpinan
              </label>
              <input
                id="leadership-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari OSIS, Garuda, 2026..."
                className="flex-1 min-h-[42px] px-2.5 bg-transparent text-xs sm:text-sm text-[#111827] placeholder:text-neutral-500 focus:outline-none min-w-0"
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
          </div>

          {filteredMandates.length === 0 ? (
            <div role="status" className="pixel-card bg-white p-8 text-center">
              <p className="text-sm text-neutral-700 mb-3">
                Tidak ada mandat kepemimpinan untuk kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="pixel-btn inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 bg-[#111827] text-white text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tampilkan Semua</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {filteredMandates.map((card) => (
                <div
                  key={card.id}
                  className="pixel-card bg-white p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="w-3 h-3 flex-none border border-[#111827]"
                        style={{ backgroundColor: card.accent }}
                        aria-hidden="true"
                      />
                      <span className="font-pixel text-[9px] text-neutral-600">{card.code}</span>
                    </div>

                    <h4 className="font-['Inter'] font-bold text-sm text-[#111827] leading-snug">
                      {card.title}
                    </h4>
                    <p className="font-['Inter'] text-xs text-neutral-700 mt-1 leading-snug">
                      {card.sub}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#111827]/12 flex items-center justify-between text-[10px] font-mono">
                    <span className="font-bold text-[#111827]">{card.tag}</span>
                    <span className="text-neutral-600">{card.period}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* =================================================================
            PART 3: ACADEMIC & COMPETITION HONORS
           ================================================================= */}
        <div id="prestasi" aria-label="Prestasi dan Penghargaan Razief Afkar Rusli" className="mb-20 sm:mb-24 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-[#111827]/12 mb-7">
            <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#111827]">
              Academic &amp; Competition Honors
            </h3>
            <span className="font-pixel text-[10px] text-neutral-700">
              VERIFIED AWARDS · 01-04
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HONORS.map((item) => (
              <div
                key={item.id}
                className="pixel-card bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="font-pixel text-[10px] px-2 py-0.5 text-white border border-[#111827]"
                      style={{ backgroundColor: item.accent }}
                    >
                      #{item.num}
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold text-neutral-700">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="font-['Playfair_Display'] text-lg font-bold text-[#111827] leading-snug mb-1">
                    {item.title}
                  </h4>
                  <p className="font-['Inter'] text-xs text-neutral-600 leading-snug mb-3.5">
                    {item.subtitle}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[#111827]/10">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-xs text-neutral-700 leading-snug">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 bg-[#111827] flex-none"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-2.5 border-t border-[#111827]/10 flex items-center justify-between font-pixel text-[9px] text-[#15803D]">
                  <span>HONOR RECORD</span>
                  <span className="inline-flex items-center gap-1">
                    <Check className="w-3 h-3" aria-hidden="true" />
                    VERIFIED
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =================================================================
            PART 4: EXPERIENCE (PKL) & TOEFL 557 CERTIFICATE
            (Strictly NO AI-slop pill above titles; Central Course stays at bottom issuer block!)
           ================================================================= */}
        <div
          id="sertifikasi"
          aria-label="Pengalaman PKL dan Sertifikasi TOEFL Razief Afkar Rusli"
          className="scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-[#111827]/12 mb-8">
            <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#111827]">
              Experience &amp; Certifications
            </h3>
            <span className="font-pixel text-[10px] text-neutral-700">
              VERIFIED RECORD · 2026
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left (5 cols): Diskominfo Purwakarta Internship (PKL) */}
            <div className="lg:col-span-5 pixel-card bg-white p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3.5 mb-5 pb-5 border-b-2 border-[#111827]/10">
                  <div className="w-12 h-12 bg-[#EEF5FF] border-2 border-[#111827] p-1.5 flex items-center justify-center flex-none">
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
                  <div className="min-w-0">
                    <h4 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-[#111827] leading-tight">
                      Application Developer Intern
                    </h4>
                    <p className="text-xs sm:text-sm font-medium text-neutral-700 mt-1">
                      Diskominfo Kabupaten Purwakarta · PKL 2026
                    </p>
                  </div>
                </div>

                <p className="font-['Inter'] text-sm text-neutral-700 leading-relaxed">
                  Mengelola aplikasi internal pemerintahan daerah serta merancang dan membangun
                  proyek web resmi, termasuk portal direktori subdomain, katalog aplikasi layanan
                  digital, dan platform literasi publik DigiSafe Purwakarta.
                </p>

                <ul className="mt-5 pt-4 border-t border-[#111827]/10 space-y-2.5 text-xs sm:text-[13px] text-neutral-800">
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

              <div className="mt-6 pt-4 border-t border-[#111827]/10 flex items-center justify-between text-xs font-mono text-neutral-700">
                <span>Purwakarta, Jawa Barat</span>
                <span className="font-pixel text-[10px] text-[#15803D]">VERIFIED PKL</span>
              </div>
            </div>

            {/* Right (7 cols): TOEFL Prediction Test Certificate of Achievement */}
            <div className="lg:col-span-7 relative pixel-card bg-[#FFFDF7] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-dashed border-amber-800/25"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b-2 border-[#111827]/10">
                  <div>
                    <h4 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#111827] leading-tight">
                      TOEFL Prediction Test
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-700 mt-1.5">
                      Certificate of Achievement · Razief Afkar Rusli
                    </p>
                  </div>

                  <div className="px-4 py-3 bg-[#111827] text-white border-2 border-[#111827] shadow-[3px_3px_0px_#1D4ED8] text-right">
                    <span className="block font-pixel text-[9px] text-sky-200">
                      TOTAL SCORE
                    </span>
                    <span className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold tabular-nums leading-none mt-1 block">
                      557
                    </span>
                  </div>
                </div>

                {/* Score Breakdown Bars */}
                <div className="mt-6 space-y-4">
                  {TOEFL_SECTIONS.map((sec, idx) => {
                    const pct = Math.round((sec.score / sec.max) * 100)
                    return (
                      <div key={sec.label}>
                        <div className="flex items-baseline justify-between gap-2 mb-1.5">
                          <span className="font-['Inter'] text-xs sm:text-sm font-semibold text-neutral-800">
                            {sec.label}
                          </span>
                          <span className="font-mono text-xs sm:text-sm font-bold text-[#111827] tabular-nums">
                            {sec.score}
                          </span>
                        </div>
                        <div className="h-3 w-full bg-[#E5E3DC] border border-[#111827] overflow-hidden">
                          <motion.div
                            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.01 }
                                : {
                                    duration: 0.6,
                                    delay: idx * 0.08,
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

                {/* Official Verification Metadata */}
                <dl className="mt-6 pt-5 border-t border-[#111827]/12 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <dt className="font-pixel text-[9px] text-neutral-600">REG. NO</dt>
                    <dd className="font-mono font-bold text-[#111827] tabular-nums mt-0.5">
                      2609308576
                    </dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-[9px] text-neutral-600">NPSN</dt>
                    <dd className="font-mono font-bold text-[#111827] mt-0.5">K9998792</dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-[9px] text-neutral-600">TEST DATE</dt>
                    <dd className="font-semibold text-[#111827] mt-0.5">13 Sep 2026</dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-[9px] text-neutral-600">VALID UNTIL</dt>
                    <dd className="font-semibold text-[#15803D] mt-0.5">13 Sep 2028</dd>
                  </div>
                </dl>
              </div>

              {/* Bottom Issuer Footer + PDF Actions */}
              <div className="relative z-10 mt-6 pt-5 border-t-2 border-[#111827]/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-['Inter'] text-xs font-semibold text-neutral-900">
                    Central Course, Kampung Inggris, Pare, Kediri
                  </p>
                  <span className="font-mono text-[10.5px] text-neutral-600 block mt-0.5">
                    SK DIKNAS 421.9/7845/418.20/2024
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="/toefl-central-course-razief.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#111827] text-white text-xs sm:text-sm font-semibold hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <span>Lihat Sertifikat PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href="/toefl-central-course-razief.pdf"
                    download="TOEFL-Central-Course-Razief-Afkar-Rusli.pdf"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-white text-[#111827] text-xs sm:text-sm font-semibold hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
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
    </section>
  )
}
