import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Mail, FileText, Award, Code2, X } from 'lucide-react'

const SPRING_DOCK = { type: 'spring', stiffness: 420, damping: 30, mass: 0.75 }

export default function QuickDock({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false)
  const dockRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    const onPointerDown = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isOpen])

  const jumpToToefl = () => {
    setIsOpen(false)
    const target = document.getElementById('sertifikasi')
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <div
      ref={dockRef}
      className="fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 print:hidden"
    >
      {!isOpen ? (
        <motion.button
          key="dock-collapsed"
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded="false"
          aria-label="Buka pintasan cepat kontak, CV, dan TOEFL"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0.08 } : SPRING_DOCK}
          className="pixel-btn min-h-[44px] min-w-[64px] px-4 bg-[#FAF9F5] hover:bg-[#FEF08A] flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
        >
          <span className="w-1.5 h-1.5 bg-[#111827]" aria-hidden="true" />
          <span className="w-1.5 h-1.5 bg-[#1D4ED8]" aria-hidden="true" />
          <span className="w-1.5 h-1.5 bg-[#111827]" aria-hidden="true" />
        </motion.button>
      ) : (
        <motion.div
          key="dock-expanded"
          role="region"
          aria-label="Pintasan cepat"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0.08 } : SPRING_DOCK}
          className="flex items-center gap-1 sm:gap-2 px-3 py-2 bg-[#FAF9F5] pixel-card"
        >
          <button
            type="button"
            onClick={() => {
              setIsOpen(false)
              onOpenContact()
            }}
            className="group flex flex-col items-center justify-center min-w-[54px] min-h-[48px] px-2 py-1 hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <span className="w-8 h-8 bg-[#1D4ED8] border-2 border-[#111827] text-white flex items-center justify-center">
              <Mail className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-pixel text-[8.5px] text-[#111827] mt-1">KONTAK</span>
          </button>

          <a
            href="/CV-Razief-Afkar-Rusli.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="group flex flex-col items-center justify-center min-w-[54px] min-h-[48px] px-2 py-1 hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <span className="w-8 h-8 bg-[#111827] border-2 border-[#111827] text-white flex items-center justify-center">
              <FileText className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-pixel text-[8.5px] text-[#111827] mt-1">CV PDF</span>
          </a>

          <button
            type="button"
            onClick={jumpToToefl}
            className="group flex flex-col items-center justify-center min-w-[54px] min-h-[48px] px-2 py-1 hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <span className="w-8 h-8 bg-[#E0532C] border-2 border-[#111827] text-white flex items-center justify-center">
              <Award className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-pixel text-[8.5px] text-[#111827] mt-1">TOEFL</span>
          </button>

          <a
            href="https://github.com/Sh1noaa"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="group flex flex-col items-center justify-center min-w-[54px] min-h-[48px] px-2 py-1 hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <span className="w-8 h-8 bg-[#15803D] border-2 border-[#111827] text-white flex items-center justify-center">
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-pixel text-[8.5px] text-[#111827] mt-1">GITHUB</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup pintasan cepat"
            className="w-11 h-11 bg-white border-2 border-[#111827] hover:bg-neutral-200 text-[#111827] flex items-center justify-center ml-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </div>
  )
}
