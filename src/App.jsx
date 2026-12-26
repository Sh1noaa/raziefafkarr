import React, { useState, Suspense, lazy, Component } from 'react'
import { ArrowUp, ArrowUpRight, RotateCcw } from 'lucide-react'
import MobileIntro from './components/MobileIntro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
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
        <div
          role="alert"
          className="w-full max-w-3xl mx-auto px-4 py-16 text-center"
        >
          <p className="text-sm text-neutral-700 mb-4">
            Bagian {this.props.label} gagal dimuat karena koneksi atau pembaruan versi.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors"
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
      <div className="h-8 w-48 mx-auto rounded-full bg-neutral-200/70 animate-pulse mb-4" />
      <div className="h-4 w-72 max-w-full mx-auto rounded-full bg-neutral-200/50 animate-pulse mb-10" />
      <div className="h-64 w-full rounded-3xl bg-white/80 border border-black/[0.05] animate-pulse" />
    </div>
  )
}

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F9F9F9] text-[#111111] flex flex-col relative selection:bg-[#111111] selection:text-[#F9F9F9]">
      {/* Accessible Skip-to-Content Link for Keyboard Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#111111] focus:text-white focus:text-xs focus:font-medium focus:shadow-lg"
      >
        Lompat ke konten utama
      </a>

      {/* Mobile-Only Intro Animation */}
      <MobileIntro />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenContact={() => setIsContactModalOpen(true)} />

      {/* Weighted Ragdoll Lanyard pinned at top-right of Navbar */}
      <LanyardBadge />

      {/* Main Content */}
      <main id="main-content" className="flex-1 flex flex-col w-full max-w-full">
        {/* Hero Section */}
        <div
          id="home"
          className="scroll-mt-16 md:scroll-mt-20 min-h-[calc(100svh-60px)] lg:h-[calc(100dvh-68px)] lg:min-h-[640px] w-full max-w-full flex flex-col justify-between overflow-x-clip relative"
        >
          <Hero />
        </div>

        {/* SECTION: ABOUT ME */}
        <SectionStage>
          <SectionErrorBoundary label="About">
            <Suspense fallback={<SectionFallback label="About" />}>
              <About />
            </Suspense>
          </SectionErrorBoundary>
        </SectionStage>

        {/* SECTION: SELECTED PROJECTS */}
        <SectionStage>
          <SectionErrorBoundary label="Projects">
            <Suspense fallback={<SectionFallback label="Projects" />}>
              <Projects />
            </Suspense>
          </SectionErrorBoundary>
        </SectionStage>

        {/* SECTION: PROGRESSION & TOEFL 557 */}
        <SectionStage>
          <SectionErrorBoundary label="Progression">
            <Suspense fallback={<SectionFallback label="Progression" />}>
              <Progression />
            </Suspense>
          </SectionErrorBoundary>
        </SectionStage>
      </main>

      {/* Clean Compact Editorial Footer */}
      <footer className="w-full max-w-full bg-[#F9F9F9] border-t border-black/[0.07] pt-10 pb-24 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-base font-bold tracking-tight text-[#111111]">
              <span>Razief Afkar Rusli</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
            </div>
            <p className="text-xs text-neutral-600 mt-1">
              Purwakarta, Indonesia · Software Developer (Web &amp; Mobile).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsContactModalOpen(true)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <span>Let&apos;s Talk!</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full bg-white border border-black/10 text-xs font-medium text-neutral-700 hover:border-neutral-900 hover:text-neutral-900 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Expandable Bottom Quick-Dock */}
      <QuickDock onOpenContact={() => setIsContactModalOpen(true)} />

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  )
}
