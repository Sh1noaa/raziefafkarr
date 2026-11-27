import React, { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  Maximize2,
  X,
  ShieldCheck,
  BookOpen,
  MessageSquare,
  TrendingUp,
  Lock,
  Sparkles,
  Check,
  Globe,
  Code2,
  Home,
  SlidersHorizontal,
  ArrowRight,
  GraduationCap,
  Clock,
  Award,
  Search,
  Calendar,
  Play,
  Pause,
  Square,
  Plus,
  BarChart3,
  Activity,
  FileText,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Users,
  PhoneCall,
  ShieldAlert,
  CreditCard,
  KeyRound,
} from 'lucide-react'

const DIGISAFE_URL = 'https://digisafepurwakarta.web.id'

const PROJECT_NAV_ITEMS = [
  {
    id: 'digisafe',
    label: '1. Platform Overview (Utama)',
    shortTitle: 'Platform Utama',
    icon: Home,
    tag: 'Ringkasan & Live Preview',
  },
  {
    id: 'edulearn',
    label: '2. Modul & Kurikulum Siber',
    shortTitle: 'Modul Edukasi',
    icon: GraduationCap,
    tag: 'LMS Literasi Warga',
  },
  {
    id: 'tasklab',
    label: '3. Analitik & Laporan Siber',
    shortTitle: 'Pusat Analitik',
    icon: BarChart3,
    tag: 'Metrik & Pengaduan Warga',
  },
]

const PROGRESS_POINTS = [
  { week: 'Mgg 1', value: 35, users: '4.2k Warga', label: 'Pengenalan Phishing', cx: 10, cy: 75 },
  { week: 'Mgg 2', value: 52, users: '7.8k Warga', label: 'Privasi Data Pribadi', cx: 90, cy: 60 },
  { week: 'Mgg 3', value: 68, users: '9.6k Warga', label: 'Keamanan Transaksi', cx: 190, cy: 45 },
  { week: 'Mgg 4', value: 78, users: '11.1k Warga', label: 'Etika & Anti-Hoaks', cx: 290, cy: 30 },
  { week: 'Mgg 5', value: 94, users: '12.4k Warga', label: 'Kesiapsiagaan Total', cx: 380, cy: 12 },
]

const EDU_CATEGORIES = [
  { name: 'Semua Topik', icon: Sparkles, bg: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
  { name: 'Anti-Phishing & Scam', icon: ShieldAlert, bg: 'bg-rose-50 border-rose-200 text-rose-800' },
  { name: 'Privasi Data Pribadi', icon: Lock, bg: 'bg-purple-50 border-purple-200 text-purple-800' },
  { name: 'Keamanan e-Wallet', icon: CreditCard, bg: 'bg-amber-50 border-amber-200 text-amber-800' },
  { name: 'Etika & Anti-Hoaks', icon: Globe, bg: 'bg-cyan-50 border-cyan-200 text-cyan-800' },
]

const EDU_COURSES = [
  {
    id: 'phishing',
    title: 'Mengenal Ciri-Ciri Pesan & Link Phishing',
    category: 'Anti-Phishing & Scam',
    badge: 'Anti-Phishing',
    icon: ShieldAlert,
    color: 'bg-rose-50 text-rose-700 border-rose-200',
    materials: '5 Materi Video',
    progress: 85,
    time: '15 mnt',
    action: 'Lanjutkan',
    actionClass: 'bg-[#111111] text-white hover:bg-neutral-800',
  },
  {
    id: 'pdp',
    title: 'Panduan UU PDP: Amankan KTP, NIK & Data Keluarga',
    category: 'Privasi Data Pribadi',
    badge: 'Data Privacy',
    icon: Lock,
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    materials: '6 Panduan Praktis',
    progress: 64,
    time: '20 mnt',
    action: 'Lanjutkan',
    actionClass: 'bg-[#111111] text-white hover:bg-neutral-800',
  },
  {
    id: '2fa',
    title: 'Aktivasi Verifikasi 2 Langkah (2FA) WhatsApp & e-Wallet',
    category: 'Keamanan e-Wallet',
    badge: 'Keamanan Akun',
    icon: KeyRound,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    materials: '4 Langkah Praktis',
    progress: 100,
    time: 'Selesai',
    action: 'Ulangi',
    actionClass: 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100',
  },
  {
    id: 'hoaks',
    title: 'Mendeteksi Berita Palsu & Hoaks di Media Sosial',
    category: 'Etika & Anti-Hoaks',
    badge: 'Literasi Digital',
    icon: Globe,
    color: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    materials: '4 Studi Kasus',
    progress: 48,
    time: '10 mnt',
    action: 'Mulai',
    actionClass: 'bg-neutral-100 hover:bg-neutral-900 hover:text-white text-neutral-800',
  },
]

const DONUT_SLICES = [
  { label: 'Anti-Scam & Phishing: 48%', color: '#10B981', dasharray: '108 118', dashoffset: '0' },
  { label: 'Privasi Data Pribadi: 26%', color: '#F59E0B', dasharray: '59 167', dashoffset: '-110' },
  { label: 'Keamanan Finansial: 16%', color: '#3B82F6', dasharray: '36 190', dashoffset: '-171' },
  { label: 'Etika & Anti-Hoaks: 10%', color: '#FB7185', dasharray: '23 203', dashoffset: '-209' },
]

const MONTHLY_CHART_DATA = [
  { month: 'Jan', thisYear: 2.1, lastYear: 1.0 },
  { month: 'Feb', thisYear: 2.3, lastYear: 3.2 },
  { month: 'Mar', thisYear: 3.2, lastYear: 1.5 },
  { month: 'Apr', thisYear: 1.8, lastYear: 0.4 },
  { month: 'May', thisYear: 2.2, lastYear: 1.8 },
  { month: 'Jun', thisYear: 2.0, lastYear: 0.8 },
  { month: 'Jul', thisYear: 2.4, lastYear: 1.2 },
  { month: 'Aug', thisYear: 3.1, lastYear: 0.6 },
  { month: 'Sep', thisYear: 0.7, lastYear: 0.4 },
  { month: 'Oct', thisYear: 3.8, lastYear: 0.5 },
  { month: 'Nov', thisYear: 1.9, lastYear: 0.6 },
  { month: 'Dec', thisYear: 2.6, lastYear: 1.1 },
]

const CYBER_AI_TIPS = [
  'Tips Siber: Jangan pernah menginstal file .APK dari pesan WhatsApp (undangan nikah/resi palsu).',
  'Tips Siber: Aktifkan Verifikasi 2 Langkah (PIN 6 digit) di WhatsApp & aplikasi e-Wallet Anda.',
  'Tips Siber: Selalu periksa alamat domain resmi sebelum memasukkan OTP atau data KTP.',
]

export default function Projects() {
  const [activeProjectTab, setActiveProjectTab] = useState('digisafe')
  const [hoveredNav, setHoveredNav] = useState(null)
  const [isProjectsVisible, setIsProjectsVisible] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMobileSelectOpen, setIsMobileSelectOpen] = useState(false)

  // Panel 1 state
  const [activeChartPoint, setActiveChartPoint] = useState(4)

  // Panel 2 states
  const [activeEduCategory, setActiveEduCategory] = useState('Semua Topik')
  const [activeDonutSlice, setActiveDonutSlice] = useState(DONUT_SLICES[0].label)
  const [registeredWorkshops, setRegisteredWorkshops] = useState({})
  const [aiTipIndex, setAiTipIndex] = useState(null)

  // Panel 3 states
  const [tasklabTimer, setTasklabTimer] = useState(9900)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [activeMonthBar, setActiveMonthBar] = useState('Oct')
  const [activeSidebarItem, setActiveSidebarItem] = useState('Monitoring Siber')

  const sectionRef = useRef(null)
  const modalCloseBtnRef = useRef(null)

  // Floating Right Nav visibility via IntersectionObserver (zero scroll overhead)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsProjectsVisible(entry.isIntersecting)
      },
      { threshold: 0.1, rootMargin: '-80px 0px -80px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Safe Modal Scroll Lock + Escape Listener (ONLY touches body overflow when modal is open!)
  useEffect(() => {
    if (!isModalOpen) return

    const focusTimer = setTimeout(() => {
      modalCloseBtnRef.current?.focus()
    }, 30)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false)
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isModalOpen])

  // Incident Response Time Tracker Interval
  useEffect(() => {
    if (!isTimerRunning) return
    const interval = setInterval(() => {
      setTasklabTimer((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [isTimerRunning])

  const formatTimer = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0')
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0')
    const seconds = (totalSeconds % 60).toString().padStart(2, '0')
    return `${hours}:${minutes}:${seconds}`
  }

  const currentTabIndex = Math.max(
    0,
    PROJECT_NAV_ITEMS.findIndex((item) => item.id === activeProjectTab)
  )

  const handlePrevTab = () => {
    const prevIdx = (currentTabIndex - 1 + PROJECT_NAV_ITEMS.length) % PROJECT_NAV_ITEMS.length
    setActiveProjectTab(PROJECT_NAV_ITEMS[prevIdx].id)
  }

  const handleNextTab = () => {
    const nextIdx = (currentTabIndex + 1) % PROJECT_NAV_ITEMS.length
    setActiveProjectTab(PROJECT_NAV_ITEMS[nextIdx].id)
  }

  const filteredCourses =
    activeEduCategory === 'Semua Topik'
      ? EDU_COURSES
      : EDU_COURSES.filter((c) => c.category === activeEduCategory)

  const activeMonthObj =
    MONTHLY_CHART_DATA.find((m) => m.month === activeMonthBar) || MONTHLY_CHART_DATA[9]

  const toggleWorkshop = (id) => {
    setRegisteredWorkshops((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const cycleAiTip = () => {
    setAiTipIndex((prev) => (prev === null ? 0 : (prev + 1) % CYBER_AI_TIPS.length))
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full bg-[#F9F9F9] text-[#111111] relative py-16 sm:py-24 lg:py-32 overflow-x-clip selection:bg-[#111111] selection:text-[#F9F9F9]"
    >
      {/* Subtle background ambient grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #E5E5E5 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* RIGHT-SIDE FLOATING VERTICAL ICON NAVIGATION (2XL+ only so it NEVER overlaps content on md/lg/xl) */}
      <div
        className={`hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 transition-all duration-500 ease-out ${
          isProjectsVisible
            ? 'translate-x-0 opacity-100 pointer-events-auto'
            : 'translate-x-32 opacity-0 pointer-events-none'
        }`}
        aria-label="Projects Section View Switcher"
      >
        <div className="bg-white/95 backdrop-blur-md border border-neutral-200/90 shadow-[0_12px_36px_rgba(0,0,0,0.08)] rounded-full p-2 flex flex-col items-center gap-2.5">
          {PROJECT_NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon
            const isActive = activeProjectTab === item.id
            const isHovered = hoveredNav === item.id

            return (
              <div key={item.id} className="relative flex items-center justify-center group">
                <button
                  type="button"
                  onClick={() => setActiveProjectTab(item.id)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onMouseLeave={() => setHoveredNav(null)}
                  className={`w-11 h-11 rounded-full flex flex-col items-center justify-center transition-all duration-200 relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                    isActive
                      ? 'bg-[#111111] text-white shadow-md scale-105'
                      : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
                  }`}
                  aria-label={item.label}
                  aria-pressed={isActive}
                >
                  <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                  <span className="text-[9px] font-bold font-mono mt-0.5 opacity-80 leading-none">
                    0{idx + 1}
                  </span>

                  {isActive && (
                    <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  )}
                </button>

                <div
                  className={`absolute right-14 px-3 py-1.5 rounded-xl bg-neutral-900 text-white text-xs font-medium tracking-wide whitespace-nowrap shadow-xl pointer-events-none transition-all duration-200 ${
                    isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
                  }`}
                >
                  <div className="font-semibold text-white">{item.label}</div>
                  <div className="text-[10px] text-neutral-400">{item.tag}</div>
                  <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-neutral-900 rotate-45" />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 w-full">
        {/* 1. SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-10 sm:pb-14 border-b border-neutral-200/80">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-3.5">
              <span className="text-xs font-semibold tracking-widest text-neutral-400 uppercase font-sans">
                ( 02 / SELECTED WORK )
              </span>
              <span className="h-px w-8 sm:w-10 bg-neutral-300" />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Interactive Showcase
              </span>
            </div>

            <h2 className="font-serif text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#111111] leading-[1.08]">
              Featured Projects<span className="text-neutral-400 font-serif">.</span>
            </h2>

            <p className="font-sans text-sm sm:text-base md:text-lg text-neutral-500 font-normal mt-3 max-w-xl leading-relaxed">
              Membangun ruang digital yang bermakna, fungsional, dan berdampak nyata.
            </p>
          </div>

          <div className="pt-1 md:pt-0">
            <a
              href="https://github.com/Sh1noaa"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-neutral-300 bg-white/90 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-200 text-sm font-medium text-neutral-800 shadow-sm"
              id="view-github-btn"
            >
              <svg
                className="w-4 h-4 fill-current group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"
                />
              </svg>
              <span>View GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* 2. TOP SEGMENTED TABS & RESPONSIVE MOBILE DROPDOWN (Fixed positioning!) */}
        <div className="mt-7 pb-1">
          {/* A. MOBILE (< md): Dropdown Trigger & Menu cleanly anchored together */}
          <div className="md:hidden w-full">
            <div className="relative w-full">
              <button
                type="button"
                onClick={() => setIsMobileSelectOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-2xl bg-white border border-neutral-300/90 shadow-sm text-neutral-900 active:bg-neutral-50 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                aria-expanded={isMobileSelectOpen}
                aria-label="Pilih panel data DigiSafe"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-none" />
                  <div className="w-7 h-7 rounded-xl bg-neutral-100 flex items-center justify-center flex-none text-neutral-800 border border-neutral-200/60">
                    {(() => {
                      const ActiveIcon = PROJECT_NAV_ITEMS[currentTabIndex].icon
                      return <ActiveIcon className="w-3.5 h-3.5" />
                    })()}
                  </div>
                  <div className="flex flex-col text-left min-w-0">
                    <span className="text-xs font-bold text-neutral-900 truncate">
                      {PROJECT_NAV_ITEMS[currentTabIndex].label}
                    </span>
                    <span className="text-[10px] text-neutral-500 truncate">
                      {PROJECT_NAV_ITEMS[currentTabIndex].tag}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-none pl-2 border-l border-neutral-200">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                    0{currentTabIndex + 1}/03
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                      isMobileSelectOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {isMobileSelectOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsMobileSelectOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-white rounded-2xl border border-neutral-200 shadow-2xl z-40 flex flex-col gap-1.5 animate-fadeIn">
                    <div className="px-3 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 border-b border-neutral-100">
                      Pilih Tampilan Data DigiSafe:
                    </div>
                    {PROJECT_NAV_ITEMS.map((item, idx) => {
                      const Icon = item.icon
                      const isActive = activeProjectTab === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveProjectTab(item.id)
                            setIsMobileSelectOpen(false)
                          }}
                          className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-neutral-900 text-white font-semibold shadow-xs'
                              : 'hover:bg-neutral-100 text-neutral-700 active:bg-neutral-200'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center flex-none ${
                                isActive ? 'bg-white/20 text-white' : 'bg-neutral-100 text-neutral-600'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">{item.label}</div>
                              <div
                                className={`text-[10px] truncate ${
                                  isActive ? 'text-neutral-300' : 'text-neutral-400'
                                }`}
                              >
                                {item.tag}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-full flex-none ${
                              isActive ? 'bg-white/20 text-white' : 'bg-neutral-100 text-neutral-600'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* B. DESKTOP (>= md): Full Segmented Bar + Navigation Arrows */}
          <div className="hidden md:flex items-center justify-between flex-wrap gap-4">
            <div
              role="tablist"
              aria-label="Panel Proyek DigiSafe"
              className="inline-flex items-center p-1.5 rounded-2xl bg-neutral-200/60 border border-neutral-300/60 shadow-inner"
            >
              {PROJECT_NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon
                const isActive = activeProjectTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProjectTab(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                      isActive
                        ? 'bg-white text-neutral-900 shadow-sm font-semibold'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-white/40'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-neutral-900' : 'text-neutral-400'}`} />
                    <span>{item.shortTitle}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-neutral-100 text-neutral-700' : 'text-neutral-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-neutral-200/90 shadow-xs text-xs text-neutral-600 font-sans">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-medium text-neutral-700">Data Panel:</span>
                <span className="text-[11px] font-mono text-neutral-500 font-semibold">
                  0{currentTabIndex + 1} / 03
                </span>
                <span className="h-3.5 w-px bg-neutral-200 mx-1" />

                <button
                  type="button"
                  onClick={handlePrevTab}
                  className="w-6 h-6 rounded-full hover:bg-neutral-100 active:bg-neutral-200 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
                  title="Data Sebelumnya"
                  aria-label="Previous data panel"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleNextTab}
                  className="w-6 h-6 rounded-full hover:bg-neutral-100 active:bg-neutral-200 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
                  title="Data Berikutnya"
                  aria-label="Next data panel"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            TAB CONTENT 1: DIGISAFE PURWAKARTA (Platform Overview — Full Mobile & Desktop!)
            ========================================================================= */}
        {activeProjectTab === 'digisafe' && (
          <div className="mt-6 sm:mt-8 animate-fadeIn">
            <div className="rounded-3xl border border-neutral-200/80 bg-gradient-to-br from-[#FFFDF9] via-[#FAF6F0] to-[#F5EFEB] p-4 xs:p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-shadow duration-300 relative overflow-hidden">
              <div aria-hidden="true" className="hidden sm:block absolute -top-32 -right-32 w-96 h-96 rounded-full bg-amber-200/20 blur-3xl pointer-events-none" />
              <div aria-hidden="true" className="hidden sm:block absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-emerald-200/20 blur-3xl pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
                {/* LEFT COLUMN */}
                <div className="lg:col-span-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-neutral-900 text-white shadow-xs">
                        <Sparkles className="w-3 h-3 text-amber-300" />
                        Featured Platform
                      </span>
                      <span className="text-xs font-semibold text-neutral-400">2024</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-white p-1.5 border border-neutral-200/90 shadow-sm shrink-0">
                        <picture>
                          <source srcSet="/digisafe-logo.webp" type="image/webp" />
                          <img
                            src="/digisafe-logo.png"
                            alt="DigiSafe Purwakarta Official Logo"
                            width={44}
                            height={44}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </picture>
                      </div>
                      <h3 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] leading-tight">
                        DigiSafe Purwakarta
                      </h3>
                    </div>

                    <h4 className="font-sans text-sm sm:text-lg font-medium text-neutral-600 mt-3">
                      Digital Literacy &amp; Cyber Security Platform.
                    </h4>

                    <p className="font-sans text-sm sm:text-base text-neutral-600 mt-4 leading-relaxed">
                      Platform edukasi interaktif untuk warga Purwakarta. Menyediakan 6 Modul
                      Edukasi, Video Pembelajaran, dan 5 Forum Diskusi untuk meningkatkan kesadaran
                      akan keamanan siber, perlindungan data pribadi, dan bahaya penipuan online.
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#E8F5E9] text-[#1B5E20] border border-[#C8E6C9] shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Web App
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#FFF3E0] text-[#B7410E] border border-[#FFE0B2] shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-orange-500" />
                        Community
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#FEF9C3] text-[#713F12] border border-[#FEF08A] shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        Education
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-7 sm:mt-10 pt-5 border-t border-neutral-200/80">
                    <a
                      href={DIGISAFE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#111111] text-white font-medium text-xs sm:text-sm hover:bg-neutral-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm"
                      id="digisafe-live-btn"
                    >
                      <Globe className="w-4 h-4 text-emerald-400" />
                      <span>View Live Site</span>
                      <ArrowUpRight className="w-4 h-4 opacity-75" />
                    </a>

                    <a
                      href="https://github.com/Sh1noaa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-neutral-300 bg-white/90 text-neutral-800 font-medium text-xs sm:text-sm hover:bg-neutral-900 hover:text-white hover:border-neutral-900 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm"
                      id="digisafe-source-btn"
                    >
                      <Code2 className="w-4 h-4" />
                      <span>View Source Code</span>
                    </a>
                  </div>
                </div>

                {/* RIGHT COLUMN: INTERACTIVE DASHBOARD MOCKUP (Fully Responsive on Mobile!) */}
                <div className="lg:col-span-6">
                  <div className="relative rounded-2xl bg-white border border-neutral-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.06)] overflow-hidden">
                    {/* Browser Chrome */}
                    <div className="bg-[#FAF9F6] border-b border-neutral-200 px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 overflow-hidden">
                      <div className="flex items-center gap-1.5 flex-none">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF605C] border border-[#E14844]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD44] border border-[#DF9F2D]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#00CA4E] border border-[#009E3D]" />
                      </div>

                      <div className="min-w-0 flex-1 max-w-[220px] sm:max-w-xs flex items-center justify-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full bg-white border border-neutral-200/90 text-[10px] sm:text-xs text-neutral-600 font-mono shadow-xs">
                        <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600 flex-none" />
                        <span className="truncate">digisafepurwakarta.web.id</span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-none">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[11px] font-medium text-neutral-400 hidden sm:inline">
                          Active
                        </span>
                      </div>
                    </div>

                    {/* Dashboard Body */}
                    <div className="p-4 sm:p-6 bg-gradient-to-b from-[#FAF9F6]/50 to-white flex flex-col gap-3.5 sm:gap-4">
                      {/* Mini Hero Header */}
                      <div className="flex items-center justify-between gap-2 p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-800 text-white shadow-xs">
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-xs shrink-0">
                            <picture>
                              <source srcSet="/digisafe-logo.webp" type="image/webp" />
                              <img
                                src="/digisafe-logo.png"
                                alt="DigiSafe Logo"
                                width={36}
                                height={36}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain"
                              />
                            </picture>
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold tracking-wide text-white truncate">
                              DigiSafe Purwakarta
                            </div>
                            <div className="text-[10.5px] sm:text-[11px] text-neutral-300 truncate">
                              Portal Warga Bijak &amp; Aman Siber
                            </div>
                          </div>
                        </div>
                        <span className="text-[9.5px] sm:text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex-none">
                          Aman
                        </span>
                      </div>

                      {/* Two Pastel Bubbles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-2xl p-4 bg-[#EBF7EE] border border-[#C5E8CE] shadow-xs flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <div className="w-8 h-8 rounded-xl bg-white/85 border border-emerald-200 flex items-center justify-center shadow-xs">
                              <BookOpen className="w-4 h-4 text-emerald-700" />
                            </div>
                            <span className="text-[10.5px] font-semibold text-emerald-800 bg-white/85 px-2 py-0.5 rounded-full border border-emerald-200">
                              100% Selesai
                            </span>
                          </div>
                          <div className="mt-3">
                            <div className="text-sm font-bold text-neutral-900">6 Modul Edukasi</div>
                            <div className="text-xs text-neutral-600 mt-0.5">
                              Dasar Siber, Data Pribadi, Anti-Scam
                            </div>
                          </div>
                          <div className="w-full bg-white/75 h-2 rounded-full overflow-hidden mt-3 border border-emerald-200">
                            <div className="bg-emerald-500 h-full w-full rounded-full" />
                          </div>
                        </div>

                        <div className="rounded-2xl p-4 bg-[#FFF5EB] border border-[#FEE0C2] shadow-xs flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <div className="w-8 h-8 rounded-xl bg-white/85 border border-orange-200 flex items-center justify-center shadow-xs">
                              <MessageSquare className="w-4 h-4 text-orange-700" />
                            </div>
                            <span className="text-[10.5px] font-semibold text-orange-800 bg-white/85 px-2 py-0.5 rounded-full border border-orange-200 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
                              Aktif
                            </span>
                          </div>
                          <div className="mt-3">
                            <div className="text-sm font-bold text-neutral-900">5 Forum Diskusi</div>
                            <div className="text-xs text-neutral-600 mt-0.5">
                              Lapor Scam, Tanya Pakar, Komunitas
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 mt-3 text-[11px] font-medium text-orange-800">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                            <span>140+ Diskusi Warga Baru</span>
                          </div>
                        </div>
                      </div>

                      {/* Pastel Bubble 3: Interactive Line Chart — Now Visible & Touch-Friendly on Mobile TOO! */}
                      <div className="rounded-2xl p-3.5 sm:p-4 bg-[#FEFCE8] border border-[#FEF08A] shadow-xs">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-white/85 border border-amber-200 flex items-center justify-center flex-none">
                              <TrendingUp className="w-3.5 h-3.5 text-amber-700" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-neutral-900">User Progress</div>
                              <div className="text-[10px] text-neutral-500 truncate">
                                Pemahaman Keamanan Siber Warga
                              </div>
                            </div>
                          </div>
                          <div className="text-right flex-none">
                            <div className="text-xs font-bold text-emerald-700">+84% Literasi</div>
                            <div className="text-[10px] text-neutral-500">12,480+ Warga</div>
                          </div>
                        </div>

                        <div className="relative pt-1">
                          <svg viewBox="0 0 400 90" className="w-full h-18 sm:h-20 overflow-visible">
                            <defs>
                              <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>

                            <line x1="0" y1="20" x2="400" y2="20" stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />
                            <line x1="0" y1="55" x2="400" y2="55" stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />
                            <line x1="0" y1="85" x2="400" y2="85" stroke="#E2E8F0" strokeWidth="1" />

                            <path
                              d="M 10,75 L 90,60 L 190,45 L 290,30 L 380,12 L 380,85 L 10,85 Z"
                              fill="url(#chartFill)"
                            />
                            <path
                              d="M 10,75 L 90,60 L 190,45 L 290,30 L 380,12"
                              fill="none"
                              stroke="#059669"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />

                            {PROGRESS_POINTS.map((pt, index) => {
                              const isSelected = activeChartPoint === index
                              return (
                                <g
                                  key={pt.week}
                                  className="cursor-pointer"
                                  onClick={() => setActiveChartPoint(index)}
                                >
                                  {/* Larger invisible touch target for mobile */}
                                  <circle cx={pt.cx} cy={pt.cy} r={16} fill="transparent" />
                                  <circle
                                    cx={pt.cx}
                                    cy={pt.cy}
                                    r={isSelected ? 6 : 4}
                                    fill={isSelected ? '#059669' : '#FFFFFF'}
                                    stroke="#059669"
                                    strokeWidth={isSelected ? 3 : 2}
                                    className="transition-all duration-200"
                                  />
                                  {isSelected && (
                                    <circle
                                      cx={pt.cx}
                                      cy={pt.cy}
                                      r={10}
                                      fill="none"
                                      stroke="#10B981"
                                      strokeWidth="1.5"
                                      opacity="0.6"
                                    />
                                  )}
                                </g>
                              )
                            })}
                          </svg>

                          <div className="flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px] text-neutral-600 mt-1 pt-1.5 border-t border-amber-200/60 font-mono">
                            <span className="truncate">
                              {PROGRESS_POINTS[activeChartPoint].week}:{' '}
                              {PROGRESS_POINTS[activeChartPoint].label}
                            </span>
                            <span className="font-semibold text-emerald-800 flex-none">
                              {PROGRESS_POINTS[activeChartPoint].users}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Preview Full Screenshot Button */}
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="group/btn w-full flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-neutral-900 text-white font-medium text-xs sm:text-sm hover:bg-neutral-800 hover:shadow-lg active:scale-[0.99] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                        id="preview-screenshot-trigger"
                      >
                        <Maximize2 className="w-4 h-4 text-emerald-400 group-hover/btn:scale-110 transition-transform" />
                        <span>Preview Full Screenshot</span>
                        <Eye className="w-4 h-4 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            PANEL 2: DIGISAFE MODUL & KURIKULUM LITERASI SIBER (All Controls Work + Full Mobile!)
            ========================================================================= */}
        {activeProjectTab === 'edulearn' && (
          <div className="mt-6 sm:mt-8 animate-fadeIn">
            <div className="rounded-3xl border border-neutral-200/90 bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.04)] relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                {/* 1. Mini Left Icon Bar (XL+) */}
                <div className="hidden xl:flex xl:col-span-1 bg-white rounded-2xl border border-neutral-200/80 p-3 flex-col items-center justify-between shadow-xs">
                  <div className="flex flex-col items-center gap-5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-xs">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    </div>

                    <div className="flex flex-col items-center gap-3 text-neutral-400">
                      <button
                        type="button"
                        onClick={() => setActiveEduCategory('Semua Topik')}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                          activeEduCategory === 'Semua Topik'
                            ? 'bg-neutral-900 text-white shadow-xs'
                            : 'hover:text-neutral-900 hover:bg-neutral-100'
                        }`}
                        title="Semua Modul"
                        aria-label="Semua Modul"
                      >
                        <BookOpen className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveEduCategory('Anti-Phishing & Scam')}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                          activeEduCategory === 'Anti-Phishing & Scam'
                            ? 'bg-neutral-900 text-white shadow-xs'
                            : 'hover:text-neutral-900 hover:bg-neutral-100'
                        }`}
                        title="Anti-Phishing"
                        aria-label="Filter Anti-Phishing"
                      >
                        <ShieldAlert className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveEduCategory('Privasi Data Pribadi')}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                          activeEduCategory === 'Privasi Data Pribadi'
                            ? 'bg-neutral-900 text-white shadow-xs'
                            : 'hover:text-neutral-900 hover:bg-neutral-100'
                        }`}
                        title="Privasi Data"
                        aria-label="Filter Privasi Data"
                      >
                        <Lock className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={cycleAiTip}
                        className="w-9 h-9 rounded-xl flex items-center justify-center hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
                        title="Tips AI Siber"
                        aria-label="Tampilkan tips keamanan siber"
                      >
                        <Sparkles className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-xs font-bold text-emerald-800">
                    RF
                  </div>
                </div>

                {/* 2. Main Middle Area */}
                <div className="lg:col-span-8 xl:col-span-7 flex flex-col gap-5 sm:gap-6">
                  {/* Top Bar */}
                  <div className="flex items-start sm:items-center justify-between flex-wrap gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          DigiSafe Purwakarta LMS
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          • Literasi &amp; Edukasi Siber
                        </span>
                      </div>
                      <h3 className="font-serif text-xl xs:text-2xl sm:text-3xl font-bold text-neutral-900 flex items-center gap-2">
                        <span>Portal Edukasi Warga DigiSafe</span>
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200/80 shadow-xs flex-none">
                          <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        </span>
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-xl">
                        Kurikulum interaktif pencegahan penipuan online, kebocoran data, dan
                        keamanan transaksi digital warga Purwakarta.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={cycleAiTip}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-700 font-medium text-xs shadow-xs hover:bg-emerald-50 active:scale-95 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Tanya AI Siber</span>
                    </button>
                  </div>

                  {/* Interactive AI Cyber Tip Banner */}
                  {aiTipIndex !== null && (
                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start justify-between gap-3 animate-fadeIn">
                      <div className="flex items-start gap-2 text-xs text-emerald-900">
                        <Sparkles className="w-4 h-4 text-emerald-600 flex-none mt-0.5" />
                        <span>{CYBER_AI_TIPS[aiTipIndex]}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAiTipIndex(null)}
                        aria-label="Tutup tips siber"
                        className="text-emerald-700 hover:text-emerald-950 p-0.5 cursor-pointer flex-none"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Category Filter Pills — Horizontally scrollable on Mobile & Actually Filters Modules! */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
                    {EDU_CATEGORIES.map((subj) => {
                      const SubjIcon = subj.icon
                      const isSelected = activeEduCategory === subj.name
                      return (
                        <button
                          key={subj.name}
                          type="button"
                          onClick={() => setActiveEduCategory(subj.name)}
                          aria-pressed={isSelected}
                          className={`flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl border text-[11.5px] sm:text-xs font-semibold whitespace-nowrap transition-all shadow-xs cursor-pointer flex-none ${
                            isSelected
                              ? 'bg-neutral-900 border-neutral-900 text-white'
                              : `${subj.bg} hover:bg-white`
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-white/90 border border-current/20'
                            }`}
                          >
                            <SubjIcon className="w-3 h-3" />
                          </span>
                          <span>{subj.name}</span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Section: Sosialisasi & Workshop Siber Terdekat */}
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <h4 className="text-sm font-bold text-neutral-900">
                        Sosialisasi &amp; Workshop Siber Terdekat
                      </h4>
                      <a
                        href={DIGISAFE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors flex-none"
                      >
                        Lihat Jadwal →
                      </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Workshop 1 */}
                      <div className="rounded-2xl bg-white border border-neutral-200/80 p-4 shadow-xs hover:shadow-md transition-shadow">
                        <div className="h-22 rounded-xl bg-gradient-to-br from-rose-100 via-rose-50 to-orange-100 p-3 flex flex-col justify-between relative overflow-hidden">
                          <span className="self-start text-[10px] font-semibold bg-white/90 text-rose-800 px-2 py-0.5 rounded-md shadow-xs">
                            Mulai: Hari Ini, 14:00 WIB
                          </span>
                          <div className="absolute right-3 bottom-1 w-12 h-12 opacity-40">
                            <ShieldCheck className="w-full h-full text-rose-600" />
                          </div>
                        </div>

                        <div className="mt-3">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                            Webinar Warga
                          </span>
                          <h5 className="text-sm font-bold text-neutral-900 mt-0.5">
                            Waspada Modus Undangan Nikah &amp; Resi APK Palsu
                          </h5>

                          <div className="flex items-center justify-between gap-2 mt-4">
                            <div className="flex items-center -space-x-1.5 min-w-0">
                              <span className="w-6 h-6 rounded-full bg-rose-200 border-2 border-white text-[9px] flex items-center justify-center font-bold text-rose-800 flex-none">
                                PW
                              </span>
                              <span className="w-6 h-6 rounded-full bg-amber-200 border-2 border-white text-[9px] flex items-center justify-center font-bold text-amber-800 flex-none">
                                RA
                              </span>
                              <span className="text-[10px] text-neutral-500 font-medium pl-2.5 truncate">
                                {registeredWorkshops.apk ? '166' : '165'}+ Warga
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleWorkshop('apk')}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 flex-none ${
                                registeredWorkshops.apk
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                              }`}
                            >
                              {registeredWorkshops.apk ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Terdaftar</span>
                                </>
                              ) : (
                                <span>Ikuti</span>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Workshop 2 */}
                      <div className="rounded-2xl bg-white border border-neutral-200/80 p-4 shadow-xs hover:shadow-md transition-shadow">
                        <div className="h-22 rounded-xl bg-gradient-to-br from-emerald-100 via-teal-50 to-cyan-100 p-3 flex flex-col justify-between relative overflow-hidden">
                          <span className="self-start text-[10px] font-semibold bg-white/90 text-emerald-800 px-2 py-0.5 rounded-md shadow-xs">
                            Mulai: Besok, 16:30 WIB
                          </span>
                          <div className="absolute right-2 bottom-1 w-12 h-12 opacity-40">
                            <Lock className="w-full h-full text-emerald-600" />
                          </div>
                        </div>

                        <div className="mt-3">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                            Workshop UMKM
                          </span>
                          <h5 className="text-sm font-bold text-neutral-900 mt-0.5">
                            Amankan QRIS, Rekening &amp; e-Wallet dari Scam
                          </h5>

                          <div className="flex items-center justify-between gap-2 mt-4">
                            <div className="flex items-center -space-x-1.5 min-w-0">
                              <span className="w-6 h-6 rounded-full bg-purple-200 border-2 border-white text-[9px] flex items-center justify-center font-bold text-purple-800 flex-none">
                                MK
                              </span>
                              <span className="w-6 h-6 rounded-full bg-emerald-200 border-2 border-white text-[9px] flex items-center justify-center font-bold text-emerald-800 flex-none">
                                SR
                              </span>
                              <span className="text-[10px] text-neutral-500 font-medium pl-2.5 truncate">
                                {registeredWorkshops.umkm ? '99' : '98'}+ UMKM
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleWorkshop('umkm')}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 flex-none ${
                                registeredWorkshops.umkm
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-neutral-100 hover:bg-neutral-900 hover:text-white text-neutral-800'
                              }`}
                            >
                              {registeredWorkshops.umkm ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Terdaftar</span>
                                </>
                              ) : (
                                <span>Ikuti</span>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section: Modul Literasi (Filtered dynamically & Responsive on Mobile!) */}
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <h4 className="text-sm font-bold text-neutral-900">
                        Modul Literasi ({filteredCourses.length})
                      </h4>
                      <a
                        href={DIGISAFE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors flex-none"
                      >
                        Lihat 6 Modul →
                      </a>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {filteredCourses.map((course) => {
                        const CourseIcon = course.icon
                        return (
                          <div
                            key={course.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:border-neutral-300 transition-all"
                          >
                            <div className="flex items-start sm:items-center gap-3 min-w-0">
                              <span
                                className={`w-8 h-8 rounded-xl flex items-center justify-center border flex-none ${course.color}`}
                              >
                                <CourseIcon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                                  {course.badge}
                                </span>
                                <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug">
                                  {course.title}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100 flex-none">
                              <div className="flex items-center gap-3">
                                <div className="relative w-8 h-8 flex-none">
                                  <svg viewBox="0 0 36 36" className="w-8 h-8 -rotate-90">
                                    <path
                                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                      fill="none"
                                      stroke="#E5E7EB"
                                      strokeWidth="3.5"
                                    />
                                    <path
                                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                      fill="none"
                                      stroke="#059669"
                                      strokeWidth="3.5"
                                      strokeDasharray={`${course.progress}, 100`}
                                    />
                                  </svg>
                                  <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-neutral-700">
                                    {course.progress}%
                                  </span>
                                </div>

                                <div className="text-left sm:text-right">
                                  <span className="text-[10px] text-neutral-400 block">
                                    {course.materials}
                                  </span>
                                  <span className="text-xs font-semibold text-neutral-700 flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-neutral-400" />
                                    {course.time}
                                  </span>
                                </div>
                              </div>

                              <a
                                href={DIGISAFE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${course.actionClass}`}
                              >
                                {course.action}
                              </a>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* 3. Right Sidebar: Creator Profile & Interactive Donut Chart (Now Responsive on Mobile TOO!) */}
                <div className="lg:col-span-4 xl:col-span-4 flex flex-col gap-5">
                  <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex flex-col items-center">
                    <div className="w-full flex items-center justify-between text-neutral-400 mb-3">
                      <span className="text-[11px] font-bold tracking-wider uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        Platform Creator
                      </span>
                      <SlidersHorizontal className="w-4 h-4 text-neutral-400" />
                    </div>

                    <div className="relative">
                      <div className="w-18 h-18 rounded-full p-1 bg-gradient-to-tr from-emerald-400 via-teal-300 to-amber-300 shadow-md">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                          <picture>
                            <source srcSet="/profile-batik.webp" type="image/webp" />
                            <img
                              src="/profile-batik.jpg"
                              alt="Razief F. Afkar"
                              width={72}
                              height={72}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                          </picture>
                        </div>
                      </div>
                      <span className="absolute bottom-0 right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                    </div>

                    <h4 className="font-bold text-neutral-900 text-base mt-2.5">Razief F. Afkar</h4>
                    <p className="text-xs text-neutral-500 font-medium">
                      Developer &amp; Desainer DigiSafe
                    </p>

                    <div className="grid grid-cols-3 gap-2 w-full mt-4">
                      <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-2 text-center">
                        <BookOpen className="w-4 h-4 text-emerald-600 mx-auto" />
                        <div className="text-xs font-bold text-neutral-900 mt-1">6</div>
                        <div className="text-[10px] text-neutral-500">Modul</div>
                      </div>

                      <div className="rounded-xl bg-amber-50/70 border border-amber-100 p-2 text-center">
                        <Award className="w-4 h-4 text-amber-600 mx-auto" />
                        <div className="text-xs font-bold text-neutral-900 mt-1">12.4k</div>
                        <div className="text-[10px] text-neutral-500">Warga</div>
                      </div>

                      <div className="rounded-xl bg-purple-50/70 border border-purple-100 p-2 text-center">
                        <GraduationCap className="w-4 h-4 text-purple-600 mx-auto" />
                        <div className="text-xs font-bold text-neutral-900 mt-1">98%</div>
                        <div className="text-[10px] text-neutral-500">Kelulusan</div>
                      </div>
                    </div>

                    <div className="w-full flex items-center justify-between mt-5 pt-4 border-t border-neutral-100">
                      <div>
                        <div className="text-[11px] text-neutral-400 font-medium">
                          Tingkat Penyelesaian
                        </div>
                        <div className="text-base font-bold text-neutral-900 flex items-center gap-2">
                          <span>+84%</span>
                          <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                            Efektif
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] text-neutral-500 bg-neutral-100 px-2 py-1 rounded-md font-mono">
                        2024
                      </span>
                    </div>

                    {/* Interactive Touch & Hover Donut Diagram */}
                    <div className="relative w-full flex flex-col items-center mt-3 pt-2">
                      <div className="relative w-36 h-36">
                        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                          {DONUT_SLICES.map((slice) => (
                            <circle
                              key={slice.label}
                              cx="50"
                              cy="50"
                              r="36"
                              fill="none"
                              stroke={slice.color}
                              strokeWidth={activeDonutSlice === slice.label ? '16' : '14'}
                              strokeDasharray={slice.dasharray}
                              strokeDashoffset={slice.dashoffset}
                              className="cursor-pointer transition-all duration-200"
                              onMouseEnter={() => setActiveDonutSlice(slice.label)}
                              onClick={() => setActiveDonutSlice(slice.label)}
                            />
                          ))}
                        </svg>

                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <span className="text-[10px] text-neutral-400 font-medium">Warga</span>
                          <span className="text-lg font-extrabold text-neutral-900 leading-none mt-0.5">
                            12.4k
                          </span>
                        </div>
                      </div>

                      <div className="text-[11px] font-semibold text-neutral-800 bg-neutral-100 px-2.5 py-1 rounded-lg mt-2 text-center">
                        {activeDonutSlice}
                      </div>
                    </div>

                    {/* Bottom Summary Cards */}
                    <div className="grid grid-cols-2 gap-2.5 w-full mt-4">
                      <div className="rounded-xl bg-[#FAF9F6] border border-neutral-200/80 p-3">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center flex-none">
                            <FileText className="w-3.5 h-3.5 text-emerald-700" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-neutral-900">24 Modul</div>
                            <div className="text-[10px] text-neutral-500 truncate">Materi Edukasi</div>
                          </div>
                        </div>
                        <a
                          href={DIGISAFE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-semibold text-neutral-600 hover:text-neutral-900 mt-2 block transition-colors"
                        >
                          Lihat di web →
                        </a>
                      </div>

                      <div className="rounded-xl bg-[#FAF9F6] border border-neutral-200/80 p-3">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center flex-none">
                            <ShieldCheck className="w-3.5 h-3.5 text-purple-700" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-neutral-900">150+ Kuis</div>
                            <div className="text-[10px] text-neutral-500 truncate">Simulasi Scam</div>
                          </div>
                        </div>
                        <a
                          href={DIGISAFE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-semibold text-neutral-600 hover:text-neutral-900 mt-2 block transition-colors"
                        >
                          Ikuti kuis →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            PANEL 3: DIGISAFE PUSAT ANALITIK & PENGADUAN SIBER (Fixed 0px Bar Chart + Full Mobile!)
            ========================================================================= */}
        {activeProjectTab === 'tasklab' && (
          <div className="mt-6 sm:mt-8 animate-fadeIn">
            <div className="rounded-3xl border border-neutral-200/90 bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.04)] relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                {/* 1. Left Mini Sidebar (XL+) */}
                <div className="hidden xl:flex xl:col-span-2 bg-white rounded-2xl border border-neutral-200/80 p-4 flex-col justify-between shadow-xs">
                  <div>
                    <div className="pb-4 border-b border-neutral-100">
                      <div className="font-sans font-extrabold text-sm tracking-wider text-rose-600 uppercase flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-rose-600" />
                        <span>DIGISAFE</span>
                      </div>
                      <div className="text-[9px] font-bold tracking-wider text-neutral-400 uppercase mt-0.5">
                        Purwakarta Cyber Watch
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-4">
                      <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs shadow-xs overflow-hidden border border-neutral-200 flex-none">
                        <picture>
                          <source srcSet="/profile-school.webp" type="image/webp" />
                          <img
                            src="/profile-school.jpg"
                            alt="Razief F. Afkar"
                            width={40}
                            height={40}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </picture>
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-neutral-900 leading-tight truncate">
                          Razief F. Afkar
                        </div>
                        <div className="text-[10px] text-neutral-400 font-semibold uppercase">
                          Platform Lead
                        </div>
                      </div>
                    </div>

                    <nav aria-label="Menu Analitik" className="flex flex-col gap-1.5 mt-6">
                      {[
                        { name: 'Monitoring Siber', icon: Activity },
                        { name: 'Tim Relawan', icon: Users },
                        { name: 'Laporan Aduan', icon: FileText },
                        { name: 'Jadwal Sosialisasi', icon: Calendar },
                        { name: 'Analitik Daerah', icon: BarChart3 },
                      ].map((link) => {
                        const Icon = link.icon
                        const isActive = activeSidebarItem === link.name
                        return (
                          <button
                            key={link.name}
                            type="button"
                            onClick={() => setActiveSidebarItem(link.name)}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all relative text-left cursor-pointer ${
                              isActive
                                ? 'bg-rose-50 text-rose-600 font-bold'
                                : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'
                            }`}
                          >
                            {isActive && (
                              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-rose-500 rounded-r-full" />
                            )}
                            <Icon className="w-3.5 h-3.5 flex-none" />
                            <span className="truncate">{link.name}</span>
                          </button>
                        )
                      })}
                    </nav>
                  </div>

                  <div className="pt-4 border-t border-neutral-100">
                    <div className="flex items-center justify-between text-[11px] font-bold text-neutral-400 mb-2">
                      <span>Hotline Aduan</span>
                    </div>
                    <a
                      href={DIGISAFE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 p-2 rounded-xl bg-rose-50/70 hover:bg-rose-100/70 border border-rose-200/60 transition-colors"
                    >
                      <div className="relative flex-none">
                        <span className="w-7 h-7 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center text-[10px] font-bold">
                          DS
                        </span>
                        <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white animate-pulse" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-neutral-900 truncate">
                          Aduan Siber Cepat
                        </div>
                        <div className="text-[10px] text-rose-700 flex items-center gap-1 font-medium">
                          <PhoneCall className="w-2.5 h-2.5 text-rose-600" />
                          <span>Siaga 24/7 Warga</span>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* 2. Main Middle Area */}
                <div className="lg:col-span-8 xl:col-span-7 flex flex-col gap-5 sm:gap-6">
                  {/* Top Bar */}
                  <div className="flex items-start sm:items-center justify-between flex-wrap gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                          DigiSafe Monitoring
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          • Purwakarta Tanggap Siber
                        </span>
                      </div>
                      <h3 className="font-serif text-xl xs:text-2xl sm:text-3xl font-bold text-neutral-900">
                        Pusat Analitik &amp; Pengaduan Siber
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
                        Pemantauan insiden siber aktif, statistik edukasi warga, dan status
                        penanganan penipuan digital.
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold text-neutral-500 hidden sm:inline">
                        Tim Siaga
                      </span>
                      <div className="flex items-center -space-x-1.5">
                        <span className="w-7 h-7 rounded-full bg-purple-200 border-2 border-white text-[10px] font-bold text-purple-800 flex items-center justify-center" title="Relawan Diskominfo">
                          DK
                        </span>
                        <span className="w-7 h-7 rounded-full bg-amber-200 border-2 border-white text-[10px] font-bold text-amber-800 flex items-center justify-center" title="Relawan Siber PWK">
                          RS
                        </span>
                        <span className="w-7 h-7 rounded-full bg-cyan-200 border-2 border-white text-[10px] font-bold text-cyan-800 flex items-center justify-center" title="Koordinator Lapangan">
                          KL
                        </span>
                        <span className="w-7 h-7 rounded-full bg-neutral-100 border-2 border-white text-[10px] font-bold text-neutral-600 flex items-center justify-center">
                          15+
                        </span>
                        <a
                          href={DIGISAFE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Gabung Relawan DigiSafe"
                          title="Gabung Relawan"
                          className="w-7 h-7 rounded-full border border-dashed border-neutral-300 hover:border-neutral-900 text-neutral-500 hover:text-neutral-900 flex items-center justify-center text-xs ml-1.5 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Middle Row: Target Proteksi Gauge + Lapor Button (Responsive on ALL viewports!) */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                    <div className="sm:col-span-7 rounded-2xl bg-white border border-neutral-200/80 p-4 shadow-xs flex items-center justify-between gap-3 relative overflow-hidden">
                      <div className="z-10 min-w-0">
                        <span className="text-xs font-bold text-neutral-900 block leading-tight">
                          Target Literasi &amp;
                          <br />
                          Proteksi Warga:
                        </span>
                        <span className="text-[11px] text-neutral-500 font-medium mt-2 block">
                          12.4k dari 15k warga
                        </span>
                      </div>

                      <div
                        aria-hidden="true"
                        className="hidden xs:block w-12 h-12 sm:w-14 sm:h-14 rounded-full pointer-events-none shadow-lg animate-floatGentle flex-none z-10"
                        style={{
                          background:
                            'radial-gradient(circle at 35% 35%, #F472B6 0%, #C084FC 45%, #60A5FA 85%)',
                        }}
                      />

                      <div className="relative w-15 h-15 sm:w-16 sm:h-16 shrink-0 z-10">
                        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#FEE2E2"
                            strokeWidth="3.5"
                          />
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#E11D48"
                            strokeWidth="3.5"
                            strokeDasharray="82, 100"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-neutral-900">
                          82%
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-5">
                      <a
                        href={DIGISAFE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-full min-h-[76px] sm:min-h-[96px] rounded-2xl border-2 border-dashed border-neutral-300 hover:border-neutral-900 bg-white/80 hover:bg-white flex sm:flex-col items-center justify-center gap-2 sm:gap-1.5 p-3 text-neutral-700 hover:text-neutral-900 transition-all shadow-xs group"
                      >
                        <span className="text-[11px] font-extrabold uppercase tracking-wider">
                          BUAT ADUAN SCAM
                        </span>
                        <div className="w-7 h-7 rounded-full bg-rose-50 text-rose-500 border border-rose-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Plus className="w-4 h-4" />
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Two Pastel Squircle Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-3xl p-5 bg-[#F6EEFA] border border-[#E9D6F3] shadow-xs flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-9 h-9 rounded-2xl bg-white/90 text-purple-600 flex items-center justify-center shadow-xs">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-bold text-purple-700 bg-white/85 px-2 py-0.5 rounded-full border border-purple-200">
                          Investigasi Berjalan
                        </span>
                      </div>
                      <div className="my-4">
                        <div className="text-4xl font-extrabold text-neutral-900 leading-none">18</div>
                        <div className="text-xs font-bold text-purple-900 tracking-wider uppercase mt-1">
                          LAPORAN SEDANG DITANGANI
                        </div>
                        <p className="text-[11px] text-purple-800/80 mt-1">
                          Verifikasi tautan phishing &amp; modus APK ilegal
                        </p>
                      </div>
                      <a
                        href={DIGISAFE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-neutral-900 hover:text-white text-xs font-semibold text-neutral-800 transition-colors shadow-xs"
                      >
                        <span>PANTAU PROSES</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="rounded-3xl p-5 bg-[#FDEEDB] border border-[#FAD6AF] shadow-xs flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-9 h-9 rounded-2xl bg-white/90 text-orange-600 flex items-center justify-center shadow-xs">
                          <CheckCheck className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-bold text-orange-700 bg-white/85 px-2 py-0.5 rounded-full border border-orange-200">
                          +28% bulan lalu
                        </span>
                      </div>
                      <div className="my-4">
                        <div className="text-4xl font-extrabold text-neutral-900 leading-none">
                          142
                        </div>
                        <div className="text-xs font-bold text-orange-950 tracking-wider uppercase mt-1">
                          KASUS BERHASIL DICEGAH
                        </div>
                        <p className="text-[11px] text-orange-900/80 mt-1">
                          Melalui sosialisasi dini &amp; kewaspadaan warga
                        </p>
                      </div>
                      <a
                        href={DIGISAFE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-neutral-900 hover:text-white text-xs font-semibold text-neutral-800 transition-colors shadow-xs"
                      >
                        <span>LIHAT REKAP</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* FIXED MONTHLY DUAL BAR CHART (Real visible bar heights + Mobile & Desktop!) */}
                  <div className="rounded-2xl bg-white border border-neutral-200/80 p-4 sm:p-5 shadow-xs">
                    <div className="flex items-start sm:items-center justify-between flex-wrap gap-2 mb-3">
                      <div>
                        <h4 className="text-sm font-bold text-neutral-900">
                          Tren Edukasi &amp; Pencegahan Scam
                        </h4>
                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-neutral-500 mt-1">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-rose-500" />
                            Dicegah (2024)
                          </span>
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            Insiden (2023)
                          </span>
                        </div>
                      </div>

                      {/* Fixed-position Live Active Month Readout (Never clips or jumps!) */}
                      <div className="px-2.5 py-1 rounded-lg bg-neutral-900 text-white text-[10.5px] font-mono">
                        {activeMonthObj.month}:{' '}
                        <span className="text-rose-300">
                          {Math.round(activeMonthObj.thisYear * 100)}
                        </span>{' '}
                        vs{' '}
                        <span className="text-amber-300">
                          {Math.round(activeMonthObj.lastYear * 100)}
                        </span>
                      </div>
                    </div>

                    <div className="overflow-x-auto pb-1 scrollbar-none">
                      <div className="min-w-[300px] pt-2">
                        <div className="flex items-end justify-between gap-1 sm:gap-2 px-1 border-b border-neutral-100">
                          {MONTHLY_CHART_DATA.map((d) => {
                            const thisYearPct = Math.max(8, (d.thisYear / 4) * 100)
                            const lastYearPct = Math.max(8, (d.lastYear / 4) * 100)
                            const isSelected = activeMonthBar === d.month

                            return (
                              <button
                                key={d.month}
                                type="button"
                                onMouseEnter={() => setActiveMonthBar(d.month)}
                                onClick={() => setActiveMonthBar(d.month)}
                                aria-label={`${d.month}: ${Math.round(d.thisYear * 100)} dicegah, ${Math.round(d.lastYear * 100)} insiden`}
                                className="flex flex-col items-center flex-1 group cursor-pointer focus-visible:outline-none"
                              >
                                {/* Explicit fixed height container so percentage heights render! */}
                                <div className="h-28 sm:h-32 w-full flex items-end justify-center gap-0.5 sm:gap-1">
                                  <div
                                    className={`w-1.5 xs:w-2 sm:w-2.5 rounded-t-md transition-all duration-200 ${
                                      isSelected ? 'bg-rose-600' : 'bg-rose-400/85 group-hover:bg-rose-500'
                                    }`}
                                    style={{ height: `${thisYearPct}%` }}
                                  />
                                  <div
                                    className={`w-1.5 xs:w-2 sm:w-2.5 rounded-t-md transition-all duration-200 ${
                                      isSelected ? 'bg-amber-500' : 'bg-amber-300/90 group-hover:bg-amber-400'
                                    }`}
                                    style={{ height: `${lastYearPct}%` }}
                                  />
                                </div>

                                <span
                                  className={`text-[9.5px] sm:text-[10px] font-mono mt-2 pb-1 transition-colors ${
                                    isSelected
                                      ? 'text-neutral-900 font-bold'
                                      : 'text-neutral-400'
                                  }`}
                                >
                                  {d.month}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Right Column: Aduan Terkini + Response Time Tracker (Visible on ALL Screens!) */}
                <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-5">
                  <div className="bg-white rounded-2xl border border-neutral-200/80 p-4 sm:p-5 shadow-xs">
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <h4 className="text-sm font-bold text-neutral-900">Aduan Siber Terkini</h4>
                      <a
                        href={DIGISAFE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold text-neutral-500 hover:text-neutral-900 uppercase tracking-wider transition-colors flex-none"
                      >
                        FORUM →
                      </a>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {[
                        {
                          name: 'APK Undangan Nikah Palsu',
                          icon: FileText,
                          color: 'bg-rose-50 text-rose-600 border-rose-200',
                          tag: 'Kec. Kota',
                          status: 'Diblokir',
                        },
                        {
                          name: 'Phishing Promo Kuota Palsu',
                          icon: Globe,
                          color: 'bg-amber-50 text-amber-600 border-amber-200',
                          tag: 'Kec. Jatiluhur',
                          status: 'Edukasi',
                        },
                        {
                          name: 'Takeover Akun WhatsApp',
                          icon: Lock,
                          color: 'bg-purple-50 text-purple-600 border-purple-200',
                          tag: 'Kec. Plered',
                          status: 'Pulih',
                        },
                      ].map((proj) => {
                        const Icon = proj.icon
                        return (
                          <div
                            key={proj.name}
                            className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/60"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center border flex-none ${proj.color}`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-neutral-800 block truncate">
                                  {proj.name}
                                </span>
                                <span className="text-[10px] text-neutral-400 font-medium">
                                  {proj.tag}
                                </span>
                              </div>
                            </div>

                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-neutral-200 text-neutral-700 shadow-xs flex-none">
                              {proj.status}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Response Time Tracker */}
                  <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between text-neutral-400">
                      <span className="text-xs font-bold text-neutral-900">
                        Waktu Respons Aduan
                      </span>
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                    </div>

                    <div className="my-4 text-center">
                      <div className="font-mono text-3xl font-extrabold tracking-wider text-neutral-900">
                        {formatTimer(tasklabTimer)}
                      </div>
                      <span className="text-[10px] text-neutral-500 font-medium mt-1 inline-flex items-center justify-center gap-1.5">
                        {isTimerRunning ? (
                          <>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Tim Relawan Aktif Menangani</span>
                          </>
                        ) : (
                          <>
                            <Pause className="w-3 h-3 text-neutral-400" />
                            <span>Rata-rata Penanganan (02:45)</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsTimerRunning(true)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                          isTimerRunning
                            ? 'bg-rose-500 text-white shadow-md scale-105'
                            : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                        }`}
                        aria-label="Mulai Timer Respons"
                        title="Mulai Monitoring Respons"
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsTimerRunning(false)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                          !isTimerRunning
                            ? 'bg-neutral-900 text-white shadow-md'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                        }`}
                        aria-label="Jeda Timer"
                        title="Jeda"
                      >
                        <Pause className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsTimerRunning(false)
                          setTasklabTimer(9900)
                        }}
                        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900 flex items-center justify-center transition-all shadow-xs cursor-pointer"
                        aria-label="Reset Timer"
                        title="Reset Waktu"
                      >
                        <Square className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SCREENSHOT MODAL / LIGHTBOX (Rendered via Portal at z-[100] with Optimized WebP!) */}
      {isModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-neutral-950/80 backdrop-blur-sm animate-fadeIn"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false)
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-screenshot-title"
          >
            <div className="relative max-w-5xl w-full flex flex-col items-center justify-center animate-modal-panel">
              <div className="w-full flex items-center justify-between gap-3 text-white mb-3 px-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-none" />
                  <h4
                    id="modal-screenshot-title"
                    className="text-sm sm:text-base font-semibold tracking-wide text-white truncate"
                  >
                    DigiSafe Purwakarta — Platform Preview
                  </h4>
                </div>

                <div className="flex items-center gap-2.5 flex-none">
                  <a
                    href={DIGISAFE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
                  >
                    <span>Visit digisafepurwakarta.web.id</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    ref={modalCloseBtnRef}
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-all duration-200 hover:rotate-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Tutup Preview Screenshot"
                    id="close-modal-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative w-full flex items-center justify-center">
                <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.6)] bg-neutral-900">
                  <picture>
                    <source srcSet="/digisafe-screenshot.webp" type="image/webp" />
                    <img
                      src="/digisafe-screenshot.png"
                      alt="DigiSafe Purwakarta Real Website Screenshot"
                      width={1024}
                      height={504}
                      className="max-h-[75dvh] sm:max-h-[80dvh] w-auto max-w-full object-contain select-none"
                      loading="eager"
                    />
                  </picture>
                </div>
              </div>

              <div className="mt-3 text-center">
                <p className="text-xs text-neutral-300 font-sans">
                  Tekan{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[11px] font-mono border border-white/20">
                    ESC
                  </kbd>{' '}
                  atau ketuk di luar untuk menutup preview
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
