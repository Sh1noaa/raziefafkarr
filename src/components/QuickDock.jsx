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
          className="min-h-[44px] min-w-[60px] px-4 rounded-full bg-white/95 backdrop-blur-md border border-black/12 shadow-[0_10px_28px_-8px_rgba(17,17,17,0.2)] hover:border-[#111111] hover:shadow-[0_14px_32px_-8px_rgba(17,17,17,0.28)] active:scale-95 transition-colors flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" aria-hidden="true" />
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" aria-hidden="true" />
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" aria-hidden="true" />
        </motion.button>
      ) : (
        <motion.div
          key="dock-expanded"
          role="region"
          aria-label="Pintasan cepat"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0.08 } : SPRING_DOCK}
          className="flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-3xl bg-white/95 backdrop-blur-md border border-black/12 shadow-[0_18px_42px_-12px_rgba(17,17,17,0.24)]"
        >
          <button
            type="button"
            onClick={() => {
              setIsOpen(false)
              onOpenContact()
            }}
            className="group flex flex-col items-center justify-center min-w-[56px] min-h-[48px] px-2 py-1.5 rounded-2xl hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <span className="w-9 h-9 rounded-full bg-[#0284C7] text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
              <Mail className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-[10.5px] font-medium text-neutral-800 mt-1">Kontak</span>
          </button>

          <a
            href="/CV-Razief-Afkar-Rusli.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="group flex flex-col items-center justify-center min-w-[56px] min-h-[48px] px-2 py-1.5 rounded-2xl hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <span className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
              <FileText className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-[10.5px] font-medium text-neutral-800 mt-1">CV PDF</span>
          </a>

          <button
            type="button"
            onClick={jumpToToefl}
            className="group flex flex-col items-center justify-center min-w-[56px] min-h-[48px] px-2 py-1.5 rounded-2xl hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <span className="w-9 h-9 rounded-full bg-amber-600 text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
              <Award className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-[10.5px] font-medium text-neutral-800 mt-1">TOEFL</span>
          </button>

          <a
            href="https://github.com/Sh1noaa"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="group flex flex-col items-center justify-center min-w-[56px] min-h-[48px] px-2 py-1.5 rounded-2xl hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <span className="w-9 h-9 rounded-full bg-neutral-800 text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-[10.5px] font-medium text-neutral-800 mt-1">GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup pintasan cepat"
            className="w-11 h-11 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center ml-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </div>
  )
}
