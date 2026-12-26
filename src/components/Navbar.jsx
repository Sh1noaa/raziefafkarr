import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { name: 'Home', id: 'home', href: '#home' },
  { name: 'About', id: 'about', href: '#about' },
  { name: 'Projects', id: 'projects', href: '#projects' },
  { name: 'Progression', id: 'progression', href: '#progression' },
]

export default function Navbar({ onOpenContact }) {
  const [activeTab, setActiveTab] = useState('Home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const tabRefs = useRef({})
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 4, width: 68, ready: false })
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })

  // Update sliding pill position on tab change, resize, and font load
  const updatePosition = useCallback(() => {
    const el = tabRefs.current[activeTab]
    if (el && el.offsetWidth > 0) {
      setIndicatorStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
      })
    }
  }, [activeTab])

  useEffect(() => {
    updatePosition()
    window.addEventListener('resize', updatePosition)
    if (document.fonts?.ready) {
      document.fonts.ready.then(updatePosition).catch(() => {})
    }
    return () => window.removeEventListener('resize', updatePosition)
  }, [updatePosition])

  // Track active section on scroll using rAF-throttled getBoundingClientRect + bottom detection
  useEffect(() => {
    let rafId = null

    const updateActiveSection = () => {
      rafId = null
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      // If near the very bottom of the page, always highlight last section
      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveTab((prev) => (prev === 'Progression' ? prev : 'Progression'))
        return
      }

      // Trigger line ~28% from top of viewport
      const triggerOffset = Math.min(180, viewportHeight * 0.28)
      let currentName = 'Home'

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= triggerOffset) {
            currentName = link.name
          }
        }
      }

      setActiveTab((prev) => (prev === currentName ? prev : currentName))
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActiveSection)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateActiveSection()

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  // Close mobile menu on Escape or resize to desktop
  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false)
    }
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (e, link) => {
    e.preventDefault()
    setActiveTab(link.name)
    setIsMobileMenuOpen(false)
    const target = document.getElementById(link.id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="sticky top-0 w-full max-w-full py-3 md:py-4 px-4 sm:px-6 md:px-12 lg:px-20 z-40 bg-[#F9F9F9]/90 backdrop-blur-md border-b border-black/[0.05] transition-colors flex-none">
      <nav aria-label="Navigasi Utama" className="max-w-7xl mx-auto flex items-center justify-between gap-2 w-full">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
          className="group flex items-center gap-1.5 sm:gap-2 text-[15px] xs:text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#111111] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-lg"
        >
          <span>Razief F. Afkar</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#111111] transition-transform duration-300 group-hover:scale-150 flex-none" />
        </a>

        {/* Center: Desktop Navigation Links with Smooth Sliding Black Pill */}
        <div className="relative hidden md:flex items-center gap-1 p-1 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-xs lg:text-sm font-medium">
          <div
            aria-hidden="true"
            className={`absolute top-1 bottom-1 rounded-full bg-[#111111] shadow-sm pointer-events-none ${
              indicatorStyle.ready ? 'transition-all duration-300 ease-out opacity-100' : 'opacity-0'
            }`}
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
          />

          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.name
            return (
              <a
                key={link.name}
                ref={(el) => {
                  tabRefs.current[link.name] = el
                }}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative z-10 px-4 py-1.5 rounded-full transition-colors duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                  isActive ? 'text-white font-medium' : 'text-neutral-600 hover:text-[#111111]'
                }`}
              >
                {link.name}
              </a>
            )
          })}
        </div>

        {/* Right: CTA Pill + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            id="lets-talk-btn"
            onClick={onOpenContact}
            className="group relative inline-flex items-center justify-center gap-1 sm:gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#111111] text-white text-xs md:text-sm font-medium transition-all duration-200 hover:bg-neutral-800 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Talk!</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Mobile Hamburger Button (< md) */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-black/10 text-neutral-800 hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Scroll-Driven Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothScaleX, transformOrigin: 'left center' }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#111111]/85 pointer-events-none"
      />

      {/* Mobile Navigation Drawer (< md) */}
      {isMobileMenuOpen && (
        <>
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 top-[57px] bg-black/25 backdrop-blur-[2px] z-30"
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            className="md:hidden absolute left-0 right-0 top-full bg-[#F9F9F9]/98 backdrop-blur-md border-b border-black/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.08)] px-4 py-3 z-40 animate-fadeIn"
          >
            <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeTab === link.name
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#111111] text-white shadow-xs'
                        : 'bg-white text-neutral-700 border border-black/[0.07] hover:bg-neutral-100'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? 'text-white/70' : 'text-neutral-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                )
              })}
            </div>
          </div>
        </>
      )}
    </header>
  )
}
