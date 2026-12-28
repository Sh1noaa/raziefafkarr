import React, { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { safeSectionId } from '../utils/security'

const ALLOWED_SECTION_IDS = Object.freeze(['home', 'pond', 'about', 'projects', 'progression'])

const NAV_LINKS = [
  { name: 'Home', id: 'home', href: '#home' },
  { name: 'Pond', id: 'pond', href: '#pond' },
  { name: 'About', id: 'about', href: '#about' },
  { name: 'Projects', id: 'projects', href: '#projects' },
  { name: 'Progression', id: 'progression', href: '#progression' },
]

// Handcrafted 16x16 inline SVG pixel avatar icon for Razief (zero external asset/CSP risk)
function PixelAvatarMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 12 12"
      className="pixelated flex-none"
      aria-hidden="true"
    >
      {/* Rounded pixel head frame */}
      <rect x="2" y="1" width="8" height="10" fill="#111827" />
      <rect x="1" y="2" width="10" height="8" fill="#111827" />
      {/* Hair */}
      <rect x="3" y="2" width="6" height="2" fill="#1E293B" />
      <rect x="2" y="3" width="1" height="2" fill="#1E293B" />
      <rect x="9" y="3" width="1" height="2" fill="#1E293B" />
      {/* Face */}
      <rect x="3" y="4" width="6" height="4" fill="#FDE4C8" />
      {/* Eyes */}
      <rect x="4" y="5" width="1" height="1" fill="#111827" />
      <rect x="7" y="5" width="1" height="1" fill="#111827" />
      {/* Friendly smile */}
      <rect x="5" y="7" width="2" height="1" fill="#B45309" />
      {/* Cobalt developer collar */}
      <rect x="3" y="8" width="6" height="2" fill="#1D4ED8" />
      <rect x="5" y="8" width="2" height="1" fill="#93C5FD" />
    </svg>
  )
}

export default function Navbar({ onOpenContact }) {
  const [activeTab, setActiveTab] = useState('Home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Track active section on scroll via rAF-throttled bounding rect
  useEffect(() => {
    let rafId = null

    const updateActiveSection = () => {
      rafId = null
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveTab((prev) => (prev === 'Progression' ? prev : 'Progression'))
        return
      }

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
    const validId = safeSectionId(link.id, ALLOWED_SECTION_IDS)
    if (!validId) return
    setActiveTab(link.name)
    setIsMobileMenuOpen(false)
    const target = document.getElementById(validId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="sticky top-0 w-full max-w-full py-2.5 md:py-3 px-4 sm:px-6 md:px-10 lg:pl-14 lg:pr-48 2xl:px-20 z-40 bg-[#FAF9F5]/95 border-b-2 border-[#111827]/12 transition-colors flex-none">
      <nav
        aria-label="Navigasi Utama"
        className="max-w-7xl mx-auto flex items-center justify-between gap-2 w-full"
      >
        {/* Left: Handcrafted Pixel Avatar + Clean Brand Name (Reference Image 2) */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
          className="group flex items-center gap-2 text-[15px] xs:text-base sm:text-[17px] font-bold tracking-tight text-[#111827] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm py-1"
        >
          <span className="inline-flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
            <PixelAvatarMark />
          </span>
          <span>Razief Afkar</span>
        </a>

        {/* Center/Right: Minimal Clean Text Links with Tiny Cobalt Pixel Active Square */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.name
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-2 text-xs lg:text-[13.5px] font-medium transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  isActive
                    ? 'text-[#111827] font-semibold'
                    : 'text-neutral-600 hover:text-[#111827]'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1.5 h-1.5 bg-[#1D4ED8]"
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Right: Tactile Pixel CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            id="lets-talk-btn"
            onClick={onOpenContact}
            className="pixel-btn inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-1.5 bg-[#111827] text-white text-xs sm:text-[13px] font-semibold hover:bg-[#1D4ED8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Talk!</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-white border-2 border-[#111827] shadow-[2px_2px_0px_#111827] text-[#111827] hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer (< md) */}
      {isMobileMenuOpen && (
        <>
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 top-[62px] bg-black/30 z-30"
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            className="md:hidden absolute left-0 right-0 top-full bg-[#FAF9F5] border-b-2 border-[#111827] shadow-[0_12px_28px_rgba(17,24,39,0.14)] px-4 py-3.5 z-40 animate-fadeIn"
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
                    className={`flex items-center justify-between min-h-[44px] px-3.5 py-2 border-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#1D4ED8] text-white border-[#111827] shadow-[2px_2px_0px_#111827]'
                        : 'bg-white text-[#111827] border-[#111827]/25 hover:border-[#111827]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      className={`font-pixel text-[10px] ${
                        isActive ? 'text-sky-100' : 'text-neutral-500'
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
