import React, { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, Printer, ExternalLink, GraduationCap, Award, Briefcase, Code2 } from 'lucide-react'

export default function ResumeModal({ isOpen, onClose }) {
  const closeBtnRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    previousFocusRef.current = document.activeElement
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus()
    }, 30)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen, onClose])

  if (!isOpen || typeof document === 'undefined') return null

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-xs cursor-pointer animate-fadeIn"
        aria-hidden="true"
      />

      <div
        id="printable-resume"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-white rounded-3xl p-5 sm:p-7 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.3)] border border-neutral-200 z-10 animate-modal-panel"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-neutral-100 border border-neutral-200 text-[10px] font-mono uppercase tracking-wider text-neutral-700 mb-2">
              Curriculum Vitae • Summary
            </span>
            <h3
              id="resume-modal-title"
              className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight"
            >
              Razief F. Afkar
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
              Frontend Developer, UI/UX Designer &amp; Student Leader — Purwakarta, Indonesia
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan CV"
            className="flex-none p-2 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer print:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="py-5 space-y-5 text-xs sm:text-[13px] text-neutral-700">
          {/* Education */}
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-neutral-800" />
              <span>Pendidikan</span>
            </div>
            <ul className="space-y-1.5 pl-1">
              <li className="flex flex-wrap justify-between gap-1">
                <strong className="text-neutral-900">SMK Negeri 2 Purwakarta</strong>
                <span className="font-mono text-neutral-500">2024 — Sekarang</span>
              </li>
              <li className="text-neutral-600">Rekayasa Perangkat Lunak, Kepemimpinan Strategis &amp; Teknologi.</li>
              <li className="flex flex-wrap justify-between gap-1 pt-1">
                <span className="font-medium text-neutral-800">SMP Negeri 1 Purwakarta</span>
                <span className="font-mono text-neutral-500">2021 — 2024</span>
              </li>
              <li className="flex flex-wrap justify-between gap-1">
                <span className="font-medium text-neutral-800">SDIT Al-Manar</span>
                <span className="font-mono text-neutral-500">2015 — 2021</span>
              </li>
            </ul>
          </div>

          {/* Featured Project */}
          <div className="pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
              <Code2 className="w-3.5 h-3.5 text-neutral-800" />
              <span>Proyek Utama &amp; Keahlian</span>
            </div>
            <p className="font-semibold text-neutral-900">DigiSafe Purwakarta (2024)</p>
            <p className="text-neutral-600 mt-0.5 leading-relaxed">
              Platform edukasi literasi digital &amp; keamanan siber warga Purwakarta dengan 6 Modul Edukasi, Video Pembelajaran, dan 5 Forum Diskusi.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {['React 19', 'Tailwind CSS', 'UI/UX Design', 'Figma', 'VS Code', 'Notion'].map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-800 font-mono text-[10.5px] border border-neutral-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Leadership */}
          <div className="pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
              <Briefcase className="w-3.5 h-3.5 text-neutral-800" />
              <span>Kepemimpinan &amp; Organisasi</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <div>• <strong>Ketua Umum PASUSJA</strong> (2026)</div>
              <div>• <strong>Sekretaris Umum OSIS</strong> (2024—2026)</div>
              <div>• <strong>Vice President X-TIK</strong> (2025)</div>
              <div>• <strong>Pradana &amp; Krani Gajah Mada</strong> (2025—2026)</div>
              <div>• <strong>Ketua Garuda Penegak</strong> (2026)</div>
            </div>
          </div>

          {/* Honors */}
          <div className="pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
              <Award className="w-3.5 h-3.5 text-neutral-800" />
              <span>Prestasi &amp; Penghargaan</span>
            </div>
            <ul className="space-y-1 text-neutral-700">
              <li>• <strong>Juara Umum Arjuna</strong> — 3 Medali Emas (Informatika, Bahasa Inggris, Pengetahuan Umum)</li>
              <li>• <strong>Juara Umum LOGICFEST</strong> — Medali Perak AI Implementation &amp; Perunggu Pemrograman</li>
              <li>• <strong>Juara Harapan 2 Quick Math Vol 2</strong> — 100 soal dalam 10 menit (Akurasi 96%)</li>
              <li>• <strong>Purna Gapura Pancawaluya VII</strong> — Ksatrian Marinir Cilandak, TNI AL</li>
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2.5 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <Printer className="w-4 h-4" />
            <span>Simpan / Cetak PDF</span>
          </button>

          <a
            href="https://wa.me/62895392821553?text=Halo%20Razief%2C%20saya%20tertarik%20untuk%20meminta%20CV%20lengkap%20Anda."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-neutral-300 bg-white text-neutral-800 text-xs sm:text-sm font-medium hover:border-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <span>Minta Versi Lengkap via WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>,
    document.body
  )
}
