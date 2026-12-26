import React, { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  X,
  Printer,
  ExternalLink,
  GraduationCap,
  Award,
  Briefcase,
  Code2,
  FileCheck2,
} from 'lucide-react'
import { PROJECTS_DATA } from '../data/projects'

const SKILLS_GROUPS = [
  {
    label: 'Languages & Frameworks',
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Flutter',
      'Rust',
      'PHP',
      'Laravel',
      'Python',
      'Shell',
      'HTML5',
      'CSS3',
    ],
  },
  {
    label: 'Backend, Database & Workflow',
    items: [
      'Supabase',
      'MySQL',
      'REST API',
      'Payment Integration',
      'Figma',
      'Git & GitHub',
      'Canva',
      'Adobe Suite',
    ],
  },
]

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
              Curriculum Vitae · Summary
            </span>
            <h3
              id="resume-modal-title"
              className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight"
            >
              Razief Afkar Rusli
            </h3>
            <p className="text-xs sm:text-sm text-neutral-700 mt-0.5 font-medium">
              Software Developer · Full-Stack Web &amp; Mobile
            </p>
            <p className="font-mono text-[11px] text-neutral-600 mt-1">
              Purwakarta, Indonesia | +62-8953-9282-1553 | raziefafkarruslii@gmail.com | github.com/Sh1noaa
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan CV"
            className="flex-none min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer print:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="py-5 space-y-5 text-xs sm:text-[13px] text-neutral-700">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2">
              <Briefcase className="w-3.5 h-3.5 text-neutral-800" aria-hidden="true" />
              <span>Pengalaman</span>
            </div>
            <div className="flex flex-wrap justify-between gap-1">
              <strong className="text-neutral-900">Application Developer Intern (PKL)</strong>
              <span className="font-mono text-neutral-600">Diskominfo Purwakarta</span>
            </div>
            <p className="text-neutral-600 mt-1 leading-relaxed">
              Mengelola aplikasi internal pemerintahan serta mengembangkan proyek web resmi dan
              platform layanan publik.
            </p>
          </div>

          {/* Selected Projects */}
          <div className="pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2.5">
              <Code2 className="w-3.5 h-3.5 text-neutral-800" aria-hidden="true" />
              <span>Proyek Pilihan (6)</span>
            </div>
            <ul className="space-y-2">
              {PROJECTS_DATA.map((p) => (
                <li key={p.id} className="leading-relaxed">
                  <strong className="text-neutral-900">{p.name}</strong>{' '}
                  <span className="font-mono text-[11px] text-neutral-600">({p.typeLabel})</span>:{' '}
                  <span className="text-neutral-600">{p.tagline}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="pt-3 border-t border-neutral-100 space-y-2.5">
            {SKILLS_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-800 font-mono text-[10.5px] border border-neutral-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* TOEFL Certification */}
          <div className="pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2">
              <FileCheck2 className="w-3.5 h-3.5 text-neutral-800" aria-hidden="true" />
              <span>Sertifikasi</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong className="text-neutral-900">
                  TOEFL Prediction Test, Central Course (Kampung Inggris, Pare)
                </strong>
                <p className="text-neutral-600 mt-0.5">
                  Skor Total <strong className="text-neutral-900 tabular-nums">557</strong> (Listening 54, Structure 54, Reading 59). Reg. No. 2609308576, berlaku sampai 13 September 2028.
                </p>
              </div>
              <a
                href="/toefl-central-course-razief.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-neutral-900 underline underline-offset-4 hover:text-neutral-600 print:hidden"
              >
                <span>Sertifikat PDF</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-neutral-800" aria-hidden="true" />
              <span>Pendidikan</span>
            </div>
            <ul className="space-y-1.5 pl-1">
              <li className="flex flex-wrap justify-between gap-1">
                <strong className="text-neutral-900">SMK Negeri 2 Purwakarta</strong>
                <span className="font-mono text-neutral-600">2024 - Sekarang</span>
              </li>
              <li className="text-neutral-600">Rekayasa Perangkat Lunak (Software Engineering).</li>
              <li className="flex flex-wrap justify-between gap-1 pt-1">
                <span className="font-medium text-neutral-800">SMP Negeri 1 Purwakarta</span>
                <span className="font-mono text-neutral-600">2021 - 2024</span>
              </li>
              <li className="flex flex-wrap justify-between gap-1">
                <span className="font-medium text-neutral-800">SDIT Al-Manar</span>
                <span className="font-mono text-neutral-600">2015 - 2021</span>
              </li>
            </ul>
          </div>

          {/* Organizations & Honors */}
          <div className="pt-3 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2">
                <Briefcase className="w-3.5 h-3.5 text-neutral-800" aria-hidden="true" />
                <span>Organisasi</span>
              </div>
              <ul className="space-y-1 text-neutral-700">
                <li>• <strong>Secretary, OSIS</strong> SMKN 2 Purwakarta (2025 - 2026)</li>
                <li>• <strong>Battalion Leader</strong>, Gapura Panca Waluya (~200 peserta)</li>
                <li>• <strong>Leadership Coordinator</strong>, School Cadet Program (~1,600 siswa)</li>
                <li>• <strong>Garuda Penegak Leader</strong>, Kwarran Purwakarta</li>
                <li>• <strong>Scout Secretary</strong>, Administrasi &amp; Surat Resmi</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2">
                <Award className="w-3.5 h-3.5 text-neutral-800" aria-hidden="true" />
                <span>Prestasi</span>
              </div>
              <ul className="space-y-1 text-neutral-700">
                <li>• <strong>Juara Umum Arjuna</strong> (3 Medali Emas)</li>
                <li>• <strong>Juara Umum LOGICFEST</strong> (AI &amp; Pemrograman)</li>
                <li>• <strong>Juara Harapan 2 Quick Math Vol 2</strong> (96% akurasi)</li>
                <li>• <strong>Purna Gapura Pancawaluya VII</strong> (Marinir Cilandak)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2.5 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Simpan / Cetak PDF</span>
          </button>

          <a
            href="https://wa.me/62895392821553?text=Halo%20Razief%2C%20saya%20tertarik%20untuk%20meminta%20CV%20lengkap%20Anda."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-neutral-300 bg-white text-neutral-800 text-xs sm:text-sm font-medium hover:border-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <span>Minta Versi Lengkap via WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>,
    document.body
  )
}
