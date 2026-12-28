import React, { useState, Suspense, lazy, Component } from 'react'
import { ArrowUp, ArrowUpRight, RotateCcw } from 'lucide-react'
import MobileIntro from './components/MobileIntro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import KoiPond from './components/KoiPond'
import ContactModal from './components/ContactModal'
import QuickDock from './components/QuickDock'
import SectionStage from './components/SectionStage'
import LanyardBadge from './components/LanyardBadge'

const About = lazy(() => import('./components/About'))
const Projects = lazy(() => import('./components/Projects'))
const Progression = lazy(() => import('./components/Progression'))

class SectionErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="w-full max-w-3xl mx-auto px-4 py-16 text-center">
          <p className="text-sm text-neutral-700 mb-4">
            Bagian {this.props.label} gagal dimuat karena koneksi atau pembaruan versi.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#111827] text-white text-xs sm:text-sm font-semibold"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Muat Ulang Halaman</span>
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function SectionFallback({ label }) {
  return (
    <div
      role="status"
      aria-label={`Memuat bagian ${label}`}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-20"
    >
      <div className="h-8 w-48 bg-neutral-200/80 animate-pulse mb-4" />
      <div className="h-4 w-72 max-w-full bg-neutral-200/60 animate-pulse mb-8" />
      <div className="h-64 w-full bg-white border-2 border-[#111827]/15 animate-pulse" />
    </div>
  )
}

// Starlight Purwakarta Pixel Hills & Campfire Horizon completing the Dawn -> Night arc
function PixelNightHorizon() {
  return (
    <div className="w-full overflow-hidden border-t-2 border-[#111827] bg-[#0B132B]" aria-hidden="true">
      <svg
        viewBox="0 0 960 72"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-14 sm:h-16 block pixelated"
      >
        <rect x="0" y="0" width="960" height="72" fill="#0B132B" />
        {/* Twinkling Pixel Stars */}
        <rect x="44" y="14" width="3" height="3" fill="#FEF08A" />
        <rect x="132" y="24" width="2" height="2" fill="#93C5FD" />
        <rect x="240" y="10" width="3" height="3" fill="#FFFFFF" />
        <rect x="356" y="20" width="2" height="2" fill="#93C5FD" />
        <rect x="492" y="12" width="3" height="3" fill="#FEF08A" />
        <rect x="612" y="22" width="2" height="2" fill="#FFFFFF" />
        <rect x="748" y="10" width="3" height="3" fill="#93C5FD" />
        <rect x="860" y="18" width="3" height="3" fill="#FEF08A" />

        {/* Pixel Crescent Moon */}
        <rect x="822" y="12" width="12" height="12" fill="#FEF08A" />
        <rect x="827" y="10" width="10" height="10" fill="#0B132B" />

        {/* Distant Midnight Ridge */}
        <path
          d="M0 54 L90 42 L180 50 L290 36 L410 48 L520 34 L650 48 L770 38 L880 46 L960 40 L960 72 L0 72 Z"
          fill="#15264A"
        />
        {/* Foreground Dark Meadow Silhouette */}
        <path
          d="M0 62 L140 54 L270 60 L430 52 L560 58 L710 50 L850 58 L960 54 L960 72 L0 72 Z"
          fill="#0F2918"
        />

        {/* Tiny Cozy Pixel Campfire on Center Hill */}
        <rect x="472" y="54" width="16" height="4" fill="#78350F" />
        <rect x="476" y="46" width="8" height="8" fill="#E0532C" className="animate-led-blink" />
        <rect x="478" y="42" width="4" height="6" fill="#FBBF24" className="animate-pixel-hop" />
        <rect x="479" y="48" width="2" height="4" fill="#FEF08A" />
      </svg>
    </div>
  )
}

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FAF9F5] text-[#111827] flex flex-col relative selection:bg-[#1D4ED8] selection:text-white">
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:bg-[#111827] focus:text-white focus:border-2 focus:border-white focus:text-xs focus:font-semibold"
      >
        Lompat ke konten utama
      </a>

      <MobileIntro />

      {/* Minimalist Pixel-Craft Navbar */}
      <Navbar onOpenContact={() => setIsContactModalOpen(true)} />

      {/* Illustrated Pixel-Sticker Ragdoll Lanyard pinned top-right */}
      <LanyardBadge />

      <main id="main-content" className="flex-1 flex flex-col w-full max-w-full">
        {/* SECTION 1: SUNLIT PIXEL MEADOW HERO & VERIFIED STRIP */}
        <div id="home" className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full">
          <Hero />
        </div>

        {/* SECTION 2: INTERACTIVE ASCII/PIXEL-MOSAIC KOI POND */}
        <KoiPond onOpenContact={() => setIsContactModalOpen(true)} />

        {/* SECTION 3: RETRO PIXEL STUDIO & RASPBERRY PI WORKBENCH */}
        <SectionStage>
          <SectionErrorBoundary label="About">
            <Suspense fallback={<SectionFallback label="About" />}>
              <About />
            </Suspense>
          </SectionErrorBoundary>
        </SectionStage>

        {/* SECTION 4: PIXEL WINDOW & CARTRIDGE PROJECTS DECK */}
        <SectionStage>
          <SectionErrorBoundary label="Projects">
            <Suspense fallback={<SectionFallback label="Projects" />}>
              <Projects />
            </Suspense>
          </SectionErrorBoundary>
        </SectionStage>

        {/* SECTION 5: 2D PIXEL OVERWORLD MAP, LEADERSHIP, PKL & TOEFL 557 */}
        <SectionStage>
          <SectionErrorBoundary label="Progression">
            <Suspense fallback={<SectionFallback label="Progression" />}>
              <Progression />
            </Suspense>
          </SectionErrorBoundary>
        </SectionStage>
      </main>

      {/* Pixel Starlight Night Horizon + Clean Compact Editorial Footer */}
      <PixelNightHorizon />

      <footer className="w-full max-w-full bg-[#0F172A] text-white pt-9 pb-24 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-base font-bold tracking-tight text-white">
              <span>Razief Afkar Rusli</span>
              <span className="w-2 h-2 bg-[#38BDF8]" aria-hidden="true" />
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Purwakarta, Indonesia · Software Developer (Web, Mobile &amp; Raspberry Pi IoT).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsContactModalOpen(true)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#1D4ED8] border-2 border-white/25 text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span>Let&apos;s Talk!</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-slate-800 border-2 border-slate-600 text-xs font-semibold text-slate-100 hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </a>
          </div>
        </div>
      </footer>

      <QuickDock onOpenContact={() => setIsContactModalOpen(true)} />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  )
}
