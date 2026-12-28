import React, { useState, Suspense, lazy, Component } from 'react'
import { ArrowUp, ArrowUpRight, RotateCcw } from 'lucide-react'
import MobileIntro from './components/MobileIntro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import KoiPond from './components/KoiPond'
import ContactModal from './components/ContactModal'
import QuickDock from './components/QuickDock'
import LanyardBadge from './components/LanyardBadge'
import ScrollCompanion from './components/ScrollCompanion'
import { PixelBlend, PixelReveal } from './components/PixelMotion'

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
            className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#111827] text-white font-pixel text-xs"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>MUAT ULANG</span>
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
      className="w-full max-w-6xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 py-24"
    >
      <div className="h-8 w-52 bg-neutral-300/70 animate-pulse mb-4 mx-auto" />
      <div className="h-4 w-72 max-w-full bg-neutral-300/50 animate-pulse mb-10 mx-auto" />
      <div className="h-64 w-full bg-white border-[3px] border-[#111827]/20 animate-pulse" />
    </div>
  )
}

// Starlight Night Pixel Campfire Village Horizon flowing directly out of the sunset-to-midnight dither blend
function PixelNightVillageHorizon() {
  return (
    <div className="w-full overflow-hidden bg-[#0B132B]" aria-hidden="true">
      <svg
        viewBox="0 0 960 96"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-20 sm:h-24 block pixelated"
      >
        <rect x="0" y="0" width="960" height="96" fill="#0B132B" />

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
        <rect x="822" y="12" width="14" height="14" fill="#FEF08A" />
        <rect x="828" y="10" width="12" height="12" fill="#0B132B" />

        {/* Distant Indigo Hills */}
        <path
          d="M0 72 L90 58 L180 66 L290 50 L410 64 L520 48 L650 64 L770 54 L880 62 L960 56 L960 96 L0 96 Z"
          fill="#15264A"
        />
        {/* Foreground Dark Pine Meadow */}
        <path
          d="M0 82 L140 74 L270 80 L430 72 L560 78 L710 70 L850 78 L960 74 L960 96 L0 96 Z"
          fill="#0F2918"
        />

        {/* Cozy Tiny Pixel Cottage Left with Warm Glowing Windows */}
        <rect x="174" y="62" width="32" height="20" fill="#1E293B" />
        <polygon points="168,62 190,48 212,62" fill="#7C2D12" />
        <rect x="180" y="68" width="6" height="6" fill="#FBBF24" />
        <rect x="194" y="68" width="6" height="6" fill="#FEF08A" />

        {/* Cozy Tiny Pixel Tower Right */}
        <rect x="720" y="54" width="26" height="26" fill="#1E293B" />
        <rect x="731" y="46" width="4" height="8" fill="#64748B" />
        <rect x="730" y="42" width="6" height="4" fill="#4ADE80" className="animate-led-blink" />
        <rect x="726" y="60" width="5" height="5" fill="#38BDF8" />
        <rect x="735" y="60" width="5" height="5" fill="#FEF08A" />

        {/* Center Flickering Pixel Campfire */}
        <rect x="470" y="74" width="20" height="5" fill="#78350F" />
        <rect x="475" y="64" width="10" height="10" fill="#E0532C" className="animate-led-blink" />
        <rect x="478" y="58" width="5" height="8" fill="#FBBF24" className="animate-pixel-hop" />
        <rect x="479" y="66" width="3" height="5" fill="#FEF08A" />
      </svg>
    </div>
  )
}

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FAF9F5] text-[#111827] flex flex-col relative selection:bg-[#1D4ED8] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:bg-[#111827] focus:text-white focus:border-2 focus:border-white focus:font-pixel focus:text-xs"
      >
        LOMPAT KE KONTEN UTAMA
      </a>

      <MobileIntro />

      <Navbar onOpenContact={() => setIsContactModalOpen(true)} />

      <LanyardBadge />

      <ScrollCompanion />

      <main id="main-content" className="flex-1 flex flex-col w-full max-w-full">
        {/* WORLD 01: SUNLIT PIXEL MEADOW (Bottom of canvas dithers directly into #FAF9F5!) */}
        <div id="home" className="scroll-mt-16 md:scroll-mt-20 w-full max-w-full">
          <Hero onOpenContact={() => setIsContactModalOpen(true)} />
        </div>

        {/* WORLD 02: INTERACTIVE ASCII/PIXEL-MOSAIC KOI POND (#FAF9F5) */}
        <KoiPond onOpenContact={() => setIsContactModalOpen(true)} />

        {/* Seamless Pixel Dither Transition: Koi Pond (#FAF9F5) -> Pixel Studio (#F2EFE4) */}
        <PixelBlend stops={['#FAF9F5', '#F2EFE4']} heightClass="h-14 sm:h-20" />

        {/* WORLD 03: SPACIOUS PIXEL STUDIO DIORAMA, LIVE GPIO LAB & RPG INVENTORY (#F2EFE4) */}
        <SectionErrorBoundary label="Studio">
          <Suspense fallback={<SectionFallback label="Studio" />}>
            <About />
          </Suspense>
        </SectionErrorBoundary>

        {/* Seamless Pixel Dither Transition: Studio (#F2EFE4) -> Mario Arcade Meadow (#4FA845) */}
        <PixelBlend stops={['#F2EFE4', '#72C45B', '#4FA845']} heightClass="h-14 sm:h-20" />

        {/* WORLD 04: FULL 3D INTERACTIVE CHARACTER-SELECT PROJECTS CAROUSEL */}
        <SectionErrorBoundary label="Projects">
          <Suspense fallback={<SectionFallback label="Projects" />}>
            <Projects />
          </Suspense>
        </SectionErrorBoundary>

        {/* Seamless Pixel Dither Transition: Underground Blue Brick (#1E3A8A) -> Journey Parchment (#F7F2E6) */}
        <PixelBlend stops={['#1E3A8A', '#60A5FA', '#F7F2E6']} heightClass="h-14 sm:h-20" />

        {/* WORLD 05: OVERWORLD QUEST MAP, GUILD LEADERSHIP, TROPHIES, PKL & TOEFL 557 (#F7F2E6) */}
        <SectionErrorBoundary label="Progression">
          <Suspense fallback={<SectionFallback label="Progression" />}>
            <Progression />
          </Suspense>
        </SectionErrorBoundary>

        {/* WorkOS-Style Multi-Band Ordered Pixel-Dither Dusk-to-Starlight Blend into Night Village! */}
        <PixelBlend
          stops={['#F7F2E6', '#FDE68A', '#FDBA74', '#60A5FA', '#1E3A8A', '#0B132B']}
          heightClass="h-36 sm:h-48"
        />
      </main>

      <PixelNightVillageHorizon />

      <footer className="w-full max-w-full bg-[#0F172A] text-white pt-10 pb-24 px-4 sm:px-8 md:px-12 lg:px-20">
        <PixelReveal variant="up" className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 font-arcade text-2xl text-white leading-none">
              <span>RAZIEF AFKAR RUSLI</span>
              <span className="w-2.5 h-2.5 bg-[#4ADE80]" aria-hidden="true" />
            </div>
            <p className="text-sm text-slate-300 mt-1.5">
              Purwakarta, Indonesia · Software Developer (Web, Mobile &amp; Raspberry Pi IoT).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsContactModalOpen(true)}
              className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#1D4ED8] text-white font-pixel text-base hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span>LET&apos;S TALK!</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-slate-800 text-slate-100 font-pixel text-base hover:bg-[#FEF08A] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              <span>TOP</span>
            </a>
          </div>
        </PixelReveal>
      </footer>

      <QuickDock onOpenContact={() => setIsContactModalOpen(true)} />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  )
}
