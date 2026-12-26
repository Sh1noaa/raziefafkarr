import React, { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUp, Mail, Code2, FileText, MessageCircle } from 'lucide-react'
import LanyardBadge from './LanyardBadge'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

export default function ClosingLanyard({ onOpenContact, onOpenResume }) {
  const stageRef = useRef(null)
  const isInView = useInView(stageRef, { once: false, amount: 0.28 })
  const prefersReducedMotion = useReducedMotion()

  return (
    <footer
      id="contact"
      ref={stageRef}
      aria-label="Penutup dan kontak Razief Afkar Rusli"
      className="relative w-full max-w-full bg-[#F1F0EC] text-[#111111] border-t border-black/[0.08] overflow-x-clip pt-0 pb-24 sm:pb-28 px-4 sm:px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto relative">
        {/* Top Row: Clean Menu Left + Quick Social Icons Right (like MP4 closing screen) */}
        <div className="pt-8 sm:pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <nav aria-label="Navigasi bawah" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-wider text-neutral-700">
            <a href="#home" className="min-h-[44px] inline-flex items-center hover:text-[#111111] transition-colors">
              Home
            </a>
            <a href="#about" className="min-h-[44px] inline-flex items-center hover:text-[#111111] transition-colors">
              About
            </a>
            <a href="#projects" className="min-h-[44px] inline-flex items-center hover:text-[#111111] transition-colors">
              Projects
            </a>
            <a href="#progression" className="min-h-[44px] inline-flex items-center hover:text-[#111111] transition-colors">
              Progression
            </a>
            <a href="#sertifikasi" className="min-h-[44px] inline-flex items-center hover:text-[#111111] transition-colors">
              TOEFL 557
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenContact}
              aria-label="Buka kontak langsung"
              className="w-11 h-11 rounded-xl bg-[#111111] text-white hover:bg-neutral-800 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="https://wa.me/62895392821553"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Razief Afkar Rusli"
              className="w-11 h-11 rounded-xl bg-white border border-black/12 text-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/Sh1noaa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Sh1noaa"
              className="w-11 h-11 rounded-xl bg-white border border-black/12 text-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Buka ringkasan CV"
              className="w-11 h-11 rounded-xl bg-white border border-black/12 text-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Center Monumental Stage: "Let's" [Lanyard Dropping from Top] "talk." */}
        <div className="relative -mt-4 sm:-mt-16 pt-2 pb-10 sm:pb-12 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 min-h-[420px] sm:min-h-[470px]">
          {/* Left Word */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.75, x: -24 }}
            animate={isInView || prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0.75, x: -24 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="order-2 lg:order-1 lg:flex-1 lg:text-right"
          >
            <button
              type="button"
              onClick={onOpenContact}
              className="font-['Playfair_Display'] text-6xl xs:text-7xl sm:text-8xl xl:text-[6rem] font-bold tracking-[-0.04em] leading-none text-[#111111] hover:text-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-xl px-1"
            >
              Let&apos;s
            </button>
          </motion.div>

          {/* Center Dropping Lanyard */}
          <div className="order-1 lg:order-2 flex-none -mt-4 sm:-mt-8">
            <LanyardBadge isInView={isInView} />
          </div>

          {/* Right Word */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.75, x: 24 }}
            animate={isInView || prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0.75, x: 24 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="order-3 lg:flex-1 lg:text-left"
          >
            <button
              type="button"
              onClick={onOpenContact}
              className="font-['Playfair_Display'] italic text-6xl xs:text-7xl sm:text-8xl xl:text-[6rem] font-bold tracking-[-0.04em] leading-none text-[#111111] hover:text-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-xl px-1"
            >
              talk.
            </button>
          </motion.div>
        </div>

        {/* Bottom Direct Info Row */}
        <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-neutral-600">
              Get in touch
            </span>
            <a
              href="mailto:raziefafkarruslii@gmail.com"
              className="font-['Inter'] text-sm sm:text-base font-semibold text-[#111111] hover:underline"
            >
              raziefafkarruslii@gmail.com
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs text-neutral-600">
              Razief Afkar Rusli · Purwakarta, Indonesia
            </span>
            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white border border-black/12 text-xs font-medium text-neutral-800 hover:border-[#111111] hover:text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Atas</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
