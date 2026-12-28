import React, { useState, useEffect, useRef, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { X, ArrowUpRight, Copy, Check, MessageSquare, Mail, Briefcase } from 'lucide-react'
import { decodeObfuscatedEmail, safeExternalUrl } from '../utils/security'

// Runtime-assembled email parts to deter static HTML/regex email harvesters
const EMAIL_USER_CODES = [114, 97, 122, 105, 101, 102, 97, 102, 107, 97, 114, 114, 117, 115, 108, 105, 105]
const EMAIL_DOMAIN_CODES = [103, 109, 97, 105, 108, 46, 99, 111, 109]

function buildContacts(emailAddress) {
  return [
    {
      id: 'email',
      name: 'EMAIL',
      handle: emailAddress,
      copyValue: emailAddress,
      description: 'Korespondensi proyek & rekrutmen',
      href: safeExternalUrl(`mailto:${emailAddress}`, { allowMailto: true }),
      iconBg: 'bg-[#DBEAFE] text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white',
      icon: <Mail className="w-5 h-5 flex-none" aria-hidden="true" />,
    },
    {
      id: 'jobstreet',
      name: 'JOBSTREET',
      handle: 'Profil Razief Afkar Rusli',
      copyValue: 'https://id.jobstreet.com/id/profiles/m00h9ppnlf',
      description: 'Profil karir & rekrutmen resmi',
      href: safeExternalUrl('https://id.jobstreet.com/id/profiles/m00h9ppnlf'),
      iconBg: 'bg-[#E0E7FF] text-[#1E40AF] group-hover:bg-[#1E40AF] group-hover:text-white',
      icon: <Briefcase className="w-5 h-5 flex-none" aria-hidden="true" />,
    },
    {
      id: 'wa',
      name: 'WHATSAPP',
      handle: '0895-3928-21553',
      copyValue: '0895392821553',
      description: 'Pesan langsung & respon cepat',
      href: safeExternalUrl('https://wa.me/62895392821553'),
      iconBg: 'bg-[#DCFCE7] text-[#15803D] group-hover:bg-[#15803D] group-hover:text-white',
      icon: (
        <svg className="w-5 h-5 flex-none" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
    {
      id: 'ig',
      name: 'INSTAGRAM',
      handle: '@rzifafkarr',
      copyValue: 'rzifafkarr',
      description: 'DM sosial & portofolio visual',
      href: safeExternalUrl('https://instagram.com/rzifafkarr'),
      iconBg: 'bg-[#FFE4E6] text-[#BE123C] group-hover:bg-[#BE123C] group-hover:text-white',
      icon: (
        <svg className="w-5 h-5 flex-none" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      id: 'gh',
      name: 'GITHUB',
      handle: 'Sh1noaa',
      copyValue: 'Sh1noaa',
      description: 'Repositories, commits & code',
      href: safeExternalUrl('https://github.com/Sh1noaa'),
      iconBg: 'bg-neutral-200 text-[#111827] group-hover:bg-[#111827] group-hover:text-white',
      icon: (
        <svg className="w-5 h-5 flex-none" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      ),
    },
  ]
}

export default function ContactModal({ isOpen, onClose }) {
  const [copiedId, setCopiedId] = useState(null)
  const [copyStatusMsg, setCopyStatusMsg] = useState('')
  const contacts = useMemo(
    () => buildContacts(decodeObfuscatedEmail(EMAIL_USER_CODES, EMAIL_DOMAIN_CODES)),
    []
  )
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const copyTimerRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    previousFocusRef.current = document.activeElement
    const rootEl = document.getElementById('root')
    if (rootEl) rootEl.setAttribute('inert', '')

    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 30)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = [
          ...dialogRef.current.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          ),
        ]
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(focusTimer)
      if (rootEl) rootEl.removeAttribute('inert')
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen, onClose])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const copyToClipboard = async (id, text) => {
    let success = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        success = true
      }
    } catch {
      success = false
    }

    if (!success) {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        success = document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        success = false
      }
    }

    if (success) {
      setCopiedId(id)
      setCopyStatusMsg(`Tersalin: ${text}`)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev))
        setCopyStatusMsg('')
      }, 2200)
    } else {
      setCopyStatusMsg('Gagal menyalin otomatis. Pilih teks secara manual.')
    }
  }

  if (!isOpen || typeof document === 'undefined') return null

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 cursor-pointer animate-fadeIn"
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="relative w-full max-w-[450px] max-h-[90dvh] overflow-y-auto bg-[#FAF9F5] pixel-window z-10 animate-modal-panel"
      >
        <div className="bg-[#111827] text-white px-5 py-3 flex items-center justify-between border-b-[3px] border-[#111827]">
          <span className="font-pixel text-sm text-[#FEF08A]">
            COMMS · RAZIEF AFKAR RUSLI
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog kontak"
            className="w-11 h-11 bg-white/10 hover:bg-[#E0532C] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-4">
            <h3
              id="contact-modal-title"
              className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none"
            >
              HUBUNGI &amp; KOLABORASI
            </h3>
            <p className="text-sm text-neutral-700 mt-1.5 leading-relaxed">
              Pilih kanal di bawah untuk diskusi proyek, kolaborasi, atau peluang kerja:
            </p>
          </div>

          <div className="space-y-2.5">
            {contacts.map((item) => {
              const isCopied = copiedId === item.id
              const isMailto = item.id === 'email'

              return (
                <div
                  key={item.id}
                  className="group relative flex items-center justify-between gap-2 p-2.5 sm:p-3 bg-white border-[3px] border-[#111827] shadow-[3px_3px_0px_#111827] hover:bg-[#FAF9F5] transition-colors"
                >
                  <a
                    href={item.href}
                    target={isMailto ? undefined : '_blank'}
                    rel={isMailto ? undefined : 'noopener noreferrer'}
                    className="flex items-center gap-3 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <div
                      className={`w-10 h-10 border-2 border-[#111827] flex items-center justify-center transition-colors flex-none ${item.iconBg}`}
                    >
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="font-pixel text-base text-[#111827] flex items-center gap-1 leading-tight">
                        <span>{item.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#1D4ED8]" aria-hidden="true" />
                      </span>
                      <p className="text-sm text-neutral-800 truncate mt-0.5">
                        {item.handle}
                      </p>
                      <p className="text-xs text-neutral-600 truncate">
                        {item.description}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => copyToClipboard(item.id, item.copyValue)}
                    aria-label={`Salin ${item.name} (${item.handle})`}
                    title={`Salin ${item.name}`}
                    className={`min-w-[44px] min-h-[44px] px-2.5 border-2 border-[#111827] font-pixel text-xs transition-colors flex items-center justify-center gap-1 flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isCopied
                        ? 'bg-[#15803D] text-white'
                        : 'bg-[#FAF9F5] hover:bg-[#FEF08A] text-[#111827]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>OK</span>
                      </>
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )
            })}
          </div>

          <div role="status" aria-live="polite" className="sr-only">
            {copyStatusMsg}
          </div>

          <div className="mt-4 pt-3.5 border-t-2 border-[#111827]/15 flex items-center justify-between gap-2 text-xs text-neutral-700">
            <span className="flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-[#1D4ED8] flex-none" aria-hidden="true" />
              <span>Terbuka untuk kolaborasi &amp; diskusi</span>
            </span>
            <span className="font-pixel text-xs text-neutral-700 flex-none">
              PURWAKARTA
            </span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
