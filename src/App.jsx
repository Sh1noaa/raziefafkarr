import React, { useState, Suspense, lazy } from 'react'
import MobileIntro from './components/MobileIntro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ContactModal from './components/ContactModal'
import ResumeModal from './components/ResumeModal'
import QuickDock from './components/QuickDock'
import SectionStage from './components/SectionStage'
import ClosingLanyard from './components/ClosingLanyard'

// Lazy-load below-the-fold sections for fast mobile First Contentful Paint & smaller initial chunk
const About = lazy(() => import('./components/About'))
const Projects = lazy(() => import('./components/Projects'))
const Progression = lazy(() => import('./components/Progression'))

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
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false)

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F9F9F9] text-[#111111] flex flex-col relative selection:bg-[#111111] selection:text-[#F9F9F9]">
      {/* Mobile-Only Cinematic Intro Animation (width < 768px, once per session, tap to skip) */}
      <MobileIntro />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenContact={() => setIsContactModalOpen(true)} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full max-w-full">
        {/* Hero Section */}
        <div
          id="home"
          className="scroll-mt-16 md:scroll-mt-20 min-h-[calc(100svh-60px)] lg:h-[calc(100dvh-68px)] lg:min-h-[640px] w-full max-w-full flex flex-col justify-between overflow-x-clip relative"
        >
          <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        </div>

        {/* SECTION: ABOUT ME ("My Persona Map" Miro Digital Vision Board) */}
        <SectionStage>
          <Suspense fallback={<SectionFallback label="About" />}>
            <About />
          </Suspense>
        </SectionStage>

        {/* SECTION: SELECTED PROJECTS (MP4 Spotlight & Scroll Fan-Out) */}
        <SectionStage>
          <Suspense fallback={<SectionFallback label="Projects" />}>
            <Projects />
          </Suspense>
        </SectionStage>

        {/* SECTION: PROGRESSION (Timeline, Leadership Orbit, Honors & TOEFL 557) */}
        <SectionStage>
          <Suspense fallback={<SectionFallback label="Progression" />}>
            <Progression />
          </Suspense>
        </SectionStage>
      </main>

      {/* Closing Monumental Lanyard Stage ("Let's [Lanyard] talk.") */}
      <ClosingLanyard
        onOpenContact={() => setIsContactModalOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Expandable Bottom Quick-Dock */}
      <QuickDock
        onOpenContact={() => setIsContactModalOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Shared Modals */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  )
}
