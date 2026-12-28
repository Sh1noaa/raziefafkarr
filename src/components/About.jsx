import React, { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Camera, Music, Play, Pause, ShieldCheck } from 'lucide-react'
import { CORE_TECH_STACK } from '../data/techLogos'
import { startBoomboxLoop, stopBoomboxLoop } from '../utils/retroSfx'
import { PixelReveal, StaggerGroup, StaggerItem } from './PixelMotion'

const PHOTOS = [
  {
    id: 'batik',
    src: '/profile-batik.webp',
    fallback: '/profile-batik.jpg',
    width: 800,
    height: 533,
    alt: 'Razief Afkar Rusli dalam balutan batik formal kepemimpinan',
    tag: 'LEADERSHIP',
    caption: 'Formal Leadership & Character',
  },
  {
    id: 'party',
    src: '/profile-party.webp',
    fallback: '/profile-party.jpg',
    width: 800,
    height: 854,
    alt: 'Razief Afkar Rusli dalam momen perayaan tim OSIS',
    tag: 'PLAYFUL',
    caption: 'Team Spirit & 9-to-5 Fun',
  },
  {
    id: 'school',
    src: '/profile-school.webp',
    fallback: '/profile-school.jpg',
    width: 575,
    height: 1024,
    alt: 'Razief Afkar Rusli di lingkungan SMKN 2 Purwakarta',
    tag: 'RPL TECH',
    caption: 'SMKN 2 Purwakarta Journey',
  },
  {
    id: 'sporty',
    src: '/profile-sporty.webp',
    fallback: '/profile-sporty.jpg',
    width: 768,
    height: 1024,
    alt: 'Razief Afkar Rusli saat koordinasi lapangan dan acara',
    tag: 'FIELD OPS',
    caption: 'Event Ops & High Energy',
  },
]

const INVENTORY_ITEMS = [
  {
    id: 'react',
    name: 'REACT + TS',
    slot: 'FRONTEND',
    color: '#0284C7',
    logoSrc: '/tech/react.svg',
    logoAlt: 'Logo resmi React',
    desc: 'Stack utama antarmuka web modern dan aplikasi interaktif seperti SPMB KB Ar-Rahman, Direktori Purwakartakab, dan Franz Kafka Monografi.',
  },
  {
    id: 'flutter',
    name: 'FLUTTER',
    slot: 'MOBILE',
    color: '#1D4ED8',
    logoSrc: '/tech/flutter.svg',
    logoAlt: 'Logo resmi Flutter',
    desc: 'Membangun aplikasi Android APK dan Web lintas platform offline-first seperti Striv dengan analitik grafik dan timer Pomodoro.',
  },
  {
    id: 'laravel',
    name: 'LARAVEL',
    slot: 'BACKEND',
    color: '#E0532C',
    logoSrc: '/tech/laravel.svg',
    logoAlt: 'Logo resmi Laravel',
    desc: 'Backend PHP & MySQL terstruktur untuk Pustaka Bahan Ajar (payment gateway & unduhan otomatis) serta platform DigiSafe Purwakarta.',
  },
  {
    id: 'raspi',
    name: 'RASPBERRY PI',
    slot: 'IOT LAB',
    color: '#15803D',
    logoSrc: '/tech/raspberrypi.svg',
    logoAlt: 'Logo resmi Raspberry Pi',
    desc: 'Eksperimen hardware IoT, GPIO sensor, otomasi Linux lokal, SSH networking, dan integrasi perangkat fisik dengan layanan web.',
  },
  {
    id: 'security',
    name: 'SECURITY',
    slot: 'SHIELD',
    color: '#0F172A',
    icon: ShieldCheck,
    desc: 'Penerapan CSP strict default-src none, SHA-384 SRI, COEP/COOP/CORP, sanitasi URL, obfuscation email, dan zero kebocoran rahasia di Git.',
  },
  {
    id: 'data',
    name: 'MYSQL + API',
    slot: 'STORAGE',
    color: '#0369A1',
    logoSrc: '/tech/mysql.svg',
    logoAlt: 'Logo resmi MySQL',
    desc: 'Perancangan skema MySQL, Supabase, Vercel Blob, REST API, dan ekspor otomatis laporan spreadsheet dengan ExcelJS.',
  },
  {
    id: 'python',
    name: 'PYTHON',
    slot: 'SCRIPT',
    color: '#D97706',
    logoSrc: '/tech/python.svg',
    logoAlt: 'Logo resmi Python',
    desc: 'Scripting otomasi, eksperimen AI/logika kompetisi (peraih medali Perak AI Implementation LOGICFEST), dan administrasi Linux.',
  },
  {
    id: 'music',
    name: 'BOOMBOX',
    slot: 'AUDIO',
    color: '#7C2D12',
    icon: Music,
    desc: 'Soundtrack 8-bit chiptune untuk sprint coding. Klik tombol PLAY di inspektor untuk menyalakan melodi 8-bit Web Audio.',
  },
]

const CHARACTER_ATTRS = [
  { label: 'NAMA', value: 'Razief Afkar Rusli' },
  { label: 'CLASS', value: 'Full-Stack & Mobile Dev' },
  { label: 'GUILD', value: 'SMKN 2 Purwakarta (RPL)' },
  { label: 'PKL', value: 'Diskominfo Purwakarta' },
  { label: 'HOBBY', value: 'Raspberry Pi IoT & CyberSec' },
  { label: 'ORGS', value: 'PASUSJA · OSIS · X-TIK · Garuda' },
]

function PixelStudioDiorama({ gpioGreen, gpioBlue, deskLamp }) {
  return (
    <svg
      viewBox="0 0 640 168"
      className="w-full h-auto block pixelated select-none"
      role="img"
      aria-label="Diorama pixel meja kerja developer Razief dengan monitor kode, jendela Purwakarta, dan papan Raspberry Pi interaktif"
    >
      <rect x="0" y="0" width="640" height="168" fill={deskLamp ? '#1E293B' : '#0F172A'} />
      <g fill={deskLamp ? '#26354D' : '#17233B'}>
        <rect x="20" y="22" width="36" height="4" />
        <rect x="440" y="34" width="42" height="4" />
        <rect x="520" y="18" width="32" height="4" />
      </g>

      {deskLamp && (
        <polygon points="94,54 34,128 168,128 124,54" fill="rgba(254, 240, 138, 0.14)" />
      )}

      <rect x="36" y="16" width="136" height="78" fill="#0B132B" stroke="#111827" strokeWidth="4" />
      <rect x="40" y="20" width="128" height="70" fill="#38BDF8" />
      <rect x="40" y="20" width="128" height="24" fill="#0284C7" />
      <rect x="56" y="30" width="28" height="8" fill="#FFFDF7" />
      <rect x="64" y="24" width="14" height="6" fill="#FFFDF7" />
      <rect x="122" y="34" width="24" height="6" fill="#FFFDF7" />
      <polygon points="40,90 88,62 132,76 168,58 168,90" fill="#4D9E3F" />
      <rect x="102" y="20" width="4" height="70" fill="#111827" />
      <rect x="40" y="54" width="128" height="4" fill="#111827" />

      <rect x="210" y="36" width="130" height="8" fill="#78350F" stroke="#111827" strokeWidth="2" />
      <rect x="220" y="16" width="10" height="20" fill="#E0532C" />
      <rect x="232" y="18" width="10" height="18" fill="#1D4ED8" />
      <rect x="244" y="14" width="10" height="22" fill="#15803D" />
      <rect x="292" y="16" width="14" height="10" fill="#F59E0B" />
      <rect x="295" y="18" width="4" height="4" fill="#FEF08A" />
      <rect x="297" y="26" width="4" height="6" fill="#D97706" />
      <rect x="293" y="32" width="12" height="4" fill="#111827" />

      <rect x="0" y="122" width="640" height="14" fill="#B45309" stroke="#111827" strokeWidth="3" />
      <rect x="0" y="136" width="640" height="32" fill="#78350F" />

      <rect x="80" y="114" width="28" height="8" fill="#334155" />
      <rect x="92" y="76" width="6" height="38" fill="#64748B" />
      <polygon
        points="82,76 116,76 122,60 88,60"
        fill={deskLamp ? '#FBBF24' : '#475569'}
        stroke="#111827"
        strokeWidth="2"
      />
      {deskLamp && <rect x="96" y="76" width="12" height="4" fill="#FEF9C3" />}

      <rect x="196" y="54" width="126" height="60" fill="#0F172A" stroke="#111827" strokeWidth="3" />
      <rect x="202" y="60" width="114" height="48" fill="#0B132B" />
      <rect x="210" y="68" width="28" height="4" fill="#38BDF8" />
      <rect x="244" y="68" width="38" height="4" fill="#FEF08A" />
      <rect x="218" y="78" width="44" height="4" fill="#4ADE80" />
      <rect x="268" y="78" width="24" height="4" fill="#FDBA74" />
      <rect x="218" y="88" width="60" height="4" fill="#93C5FD" />
      <rect x="210" y="98" width="22" height="4" fill="#E0532C" />
      <rect x="236" y="98" width="6" height="4" fill="#FFFFFF" className="animate-cursor-blink" />
      <rect x="252" y="114" width="16" height="8" fill="#475569" />

      <rect x="336" y="62" width="54" height="52" fill="#0F172A" stroke="#111827" strokeWidth="3" />
      <rect x="342" y="68" width="42" height="40" fill="#1D4ED8" />
      <rect x="348" y="74" width="30" height="6" fill="#FEF08A" />
      <rect x="348" y="84" width="18" height="6" fill="#FFFFFF" />
      <rect x="348" y="94" width="24" height="6" fill="#93C5FD" />
      <rect x="357" y="114" width="12" height="8" fill="#475569" />

      <rect x="406" y="102" width="18" height="20" fill="#FAF9F5" stroke="#111827" strokeWidth="2" />
      <rect x="424" y="106" width="6" height="10" fill="none" stroke="#FAF9F5" strokeWidth="2" />
      <g className="animate-steam" fill="#E2E8F0">
        <rect x="410" y="92" width="3" height="6" />
        <rect x="417" y="88" width="3" height="6" />
      </g>

      <g transform="translate(454, 52)">
        <rect x="4" y="12" width="144" height="58" fill="#15803D" stroke="#111827" strokeWidth="3" />
        <rect x="8" y="16" width="136" height="4" fill="#22C55E" />
        <rect x="16" y="22" width="76" height="10" fill="#111827" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={20 + i * 6} y="25" width="3" height="4" fill="#FACC15" />
        ))}
        <rect x="38" y="38" width="26" height="22" fill="#CBD5E1" stroke="#111827" strokeWidth="2" />
        <rect x="44" y="44" width="14" height="10" fill="#64748B" />
        <rect x="124" y="18" width="26" height="18" fill="#94A3B8" stroke="#111827" strokeWidth="2" />
        <rect x="128" y="40" width="22" height="12" fill="#1D4ED8" stroke="#111827" strokeWidth="2" />
        <rect x="128" y="54" width="22" height="12" fill="#334155" stroke="#111827" strokeWidth="2" />

        <rect
          x="84"
          y="42"
          width="12"
          height="12"
          fill={gpioGreen ? '#4ADE80' : '#14532D'}
          stroke="#111827"
          strokeWidth="2"
        />
        {gpioGreen && <rect x="87" y="45" width="4" height="4" fill="#FFFFFF" />}

        <rect
          x="104"
          y="42"
          width="12"
          height="12"
          fill={gpioBlue ? '#38BDF8' : '#1E3A8A'}
          stroke="#111827"
          strokeWidth="2"
        />
        {gpioBlue && <rect x="107" y="45" width="4" height="4" fill="#FFFFFF" />}

        <rect x="14" y="48" width="8" height="8" fill="#EF4444" stroke="#111827" strokeWidth="2" />
      </g>
    </svg>
  )
}

export default function About() {
  const touchStartXRef = useRef(null)

  const [gpioGreen, setGpioGreen] = useState(true)
  const [gpioBlue, setGpioBlue] = useState(true)
  const [deskLamp, setDeskLamp] = useState(true)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [retroFilter, setRetroFilter] = useState(false)
  const [selectedItemId, setSelectedItemId] = useState(INVENTORY_ITEMS[0].id)
  const [isPlayingMusic, setIsPlayingMusic] = useState(false)

  useEffect(() => {
    return () => stopBoomboxLoop()
  }, [])

  const toggleBoombox = () => {
    setIsPlayingMusic((prev) => {
      const next = !prev
      if (next) startBoomboxLoop()
      else stopBoomboxLoop()
      return next
    })
  }

  const currentPhoto = PHOTOS[activePhotoIndex]
  const selectedItem =
    INVENTORY_ITEMS.find((i) => i.id === selectedItemId) || INVENTORY_ITEMS[0]

  const nextPhoto = () => setActivePhotoIndex((prev) => (prev + 1) % PHOTOS.length)
  const prevPhoto = () => setActivePhotoIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length)

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) nextPhoto()
      else prevPhoto()
    }
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 md:scroll-mt-20 relative w-full max-w-full py-24 sm:py-32 lg:py-36 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#F2EFE4] text-[#111827] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto relative z-10 space-y-16 sm:space-y-24">
        {/* Centered Spacious Header (Zero Eyebrow Kicker) */}
        <div className="text-center max-w-2xl mx-auto">
          <PixelReveal variant="pop">
            <h2
              id="about-heading"
              className="font-arcade text-4xl xs:text-5xl sm:text-6xl text-[#111827] leading-none"
            >
              STUDIO &amp; STATS
            </h2>
          </PixelReveal>

          <PixelReveal variant="up" delay={0.08}>
            <p className="text-sm sm:text-base text-neutral-800 mt-4 leading-relaxed">
              Meja kerja 16-bit interaktif: coba sakelar GPIO Raspberry Pi di bawah, lalu jelajahi
              perangkat skill, bahasa pemrograman, dan profil karakter saya.
            </p>
          </PixelReveal>
        </div>

        {/* BEAT 1: Spacious Interactive Pixel Studio Diorama + Staggered Hardware GPIO Switches */}
        <PixelReveal variant="up" className="pixel-window-dark bg-[#0F172A] overflow-hidden">
          <div className="bg-[#111827] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-slate-800">
            <span className="font-pixel text-sm text-[#4ADE80]">
              DESK DIORAMA · RASPBERRY PI LIVE GPIO
            </span>
            <span className="font-pixel text-sm text-sky-300">
              KLIK SAKELAR UNTUK UJI LED
            </span>
          </div>

          <PixelStudioDiorama
            gpioGreen={gpioGreen}
            gpioBlue={gpioBlue}
            deskLamp={deskLamp}
          />

          <div className="bg-[#111827] px-5 py-4 border-t-[3px] border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <StaggerGroup
              stagger={0.08}
              className="flex flex-wrap items-center gap-3"
            >
              <StaggerItem variant="pop">
                <button
                  type="button"
                  onClick={() => setGpioGreen((v) => !v)}
                  aria-pressed={gpioGreen}
                  className={`min-h-[44px] px-4 py-1.5 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    gpioGreen
                      ? 'bg-[#15803D] text-white border-[#4ADE80]'
                      : 'bg-slate-800 text-slate-200 border-slate-600 hover:text-white'
                  }`}
                >
                  GPIO 17 HIJAU: {gpioGreen ? 'ON' : 'OFF'}
                </button>
              </StaggerItem>

              <StaggerItem variant="pop">
                <button
                  type="button"
                  onClick={() => setGpioBlue((v) => !v)}
                  aria-pressed={gpioBlue}
                  className={`min-h-[44px] px-4 py-1.5 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    gpioBlue
                      ? 'bg-[#1D4ED8] text-white border-[#38BDF8]'
                      : 'bg-slate-800 text-slate-200 border-slate-600 hover:text-white'
                  }`}
                >
                  GPIO 27 BIRU: {gpioBlue ? 'ON' : 'OFF'}
                </button>
              </StaggerItem>

              <StaggerItem variant="pop">
                <button
                  type="button"
                  onClick={() => setDeskLamp((v) => !v)}
                  aria-pressed={deskLamp}
                  className={`min-h-[44px] px-4 py-1.5 border-2 font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    deskLamp
                      ? 'bg-[#B45309] text-white border-[#FEF08A]'
                      : 'bg-slate-800 text-slate-200 border-slate-600 hover:text-white'
                  }`}
                >
                  LAMPU MEJA: {deskLamp ? 'ON' : 'OFF'}
                </button>
              </StaggerItem>
            </StaggerGroup>

            <span className="font-pixel text-sm text-slate-300">
              PURWAKARTA HOME LAB
            </span>
          </div>
        </PixelReveal>

        {/* BEAT 2: Loose, Unhurried 2-Column Split (Left: Portrait, Right: Inventory with Authentic Logos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT (5 Cols): Character Card */}
          <PixelReveal variant="left" className="lg:col-span-5 pixel-window bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-pixel text-base text-[#111827]">
                CHARACTER 0{activePhotoIndex + 1}/0{PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={() => setRetroFilter((prev) => !prev)}
                aria-pressed={retroFilter}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1 border-2 border-[#111827] font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  retroFilter
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#FAF9F5] text-[#111827] hover:bg-[#FEF08A]'
                }`}
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>{retroFilter ? '8-BIT ON' : '8-BIT FX'}</span>
              </button>
            </div>

            <div
              className="relative w-full aspect-square border-[3px] border-[#111827] overflow-hidden bg-[#111827] select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {PHOTOS.map((p, idx) => (
                <div
                  key={p.id}
                  className={`absolute inset-0 transition-opacity duration-250 ${
                    idx === activePhotoIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <picture>
                    <source srcSet={p.src} type="image/webp" />
                    <img
                      src={p.fallback}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      className={`object-cover w-full h-full transition-all duration-250 ${
                        retroFilter ? 'sepia-[0.35] contrast-150 saturate-75' : ''
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
              ))}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"
              />

              <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                <div>
                  <span className="inline-block px-2.5 py-0.5 bg-[#FEF08A] border-2 border-[#111827] font-pixel text-sm text-[#111827]">
                    {currentPhoto.tag}
                  </span>
                  <span className="block text-xs sm:text-sm text-white mt-1 drop-shadow-sm">
                    {currentPhoto.caption}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label="Foto sebelumnya"
                    className="w-11 h-11 bg-[#FAF9F5] hover:bg-[#FEF08A] border-2 border-[#111827] text-[#111827] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Foto berikutnya"
                    className="w-11 h-11 bg-[#FAF9F5] hover:bg-[#FEF08A] border-2 border-[#111827] text-[#111827] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Staggered RPG Attribute Rows */}
            <StaggerGroup
              stagger={0.055}
              className="mt-5 divide-y-2 divide-[#111827]/10 border-2 border-[#111827] bg-[#FAF9F5]"
            >
              {CHARACTER_ATTRS.map((attr) => (
                <StaggerItem key={attr.label} variant="left">
                  <div className="px-3.5 py-2.5 flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-pixel text-sm text-[#1D4ED8] flex-none">
                      {attr.label}
                    </span>
                    <span className="text-[#111827] text-right">{attr.value}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </PixelReveal>

          {/* RIGHT (7 Cols): Spacious RPG Inventory & Gear (Official Non-Pixel Brand SVGs!) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="pixel-window bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 pb-4 border-b-2 border-[#111827]/15 mb-6">
                <h3 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
                  INVENTORY &amp; GEAR
                </h3>
                <span className="font-pixel text-sm text-neutral-700">
                  PILIH SLOT ITEM
                </span>
              </div>

              <div role="tablist" aria-label="Pilih keahlian utama">
                <StaggerGroup
                  stagger={0.055}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-3.5"
                >
                  {INVENTORY_ITEMS.map((item) => {
                    const active = item.id === selectedItem.id
                    const FallbackIcon = item.icon
                    return (
                      <StaggerItem key={item.id} variant="pop">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedItemId(item.id)}
                          className={`w-full p-3.5 border-[3px] flex flex-col items-center text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                            active
                              ? 'bg-[#FEF08A] border-[#111827] shadow-[4px_4px_0px_#111827] -translate-y-0.5'
                              : 'bg-[#FAF9F5] border-[#111827]/35 hover:border-[#111827]'
                          }`}
                        >
                          <div className="w-12 h-12 bg-white border-2 border-[#111827] flex items-center justify-center p-2 mb-2.5">
                            {item.logoSrc ? (
                              <img
                                src={item.logoSrc}
                                alt={item.logoAlt}
                                width={32}
                                height={32}
                                loading="lazy"
                                decoding="async"
                                className="w-8 h-8 object-contain"
                              />
                            ) : (
                              FallbackIcon && (
                                <FallbackIcon
                                  className="w-6 h-6 text-[#111827]"
                                  aria-hidden="true"
                                />
                              )
                            )}
                          </div>
                          <span className="font-pixel text-sm text-[#111827] leading-tight">
                            {item.name}
                          </span>
                          <span className="font-pixel text-xs text-neutral-700 mt-0.5">
                            {item.slot}
                          </span>
                        </button>
                      </StaggerItem>
                    )
                  })}
                </StaggerGroup>
              </div>

              {/* RPG Item Inspector Dialogue Box */}
              <PixelReveal variant="up" delay={0.12} className="mt-6">
                <div className="p-5 sm:p-6 bg-[#0F172A] text-white border-[3px] border-[#111827] shadow-[4px_4px_0px_#1D4ED8]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-slate-700">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 border border-white/40 flex-none"
                        style={{ backgroundColor: selectedItem.color }}
                        aria-hidden="true"
                      />
                      <span className="font-arcade text-xl sm:text-2xl text-[#FEF08A] leading-none">
                        {selectedItem.name}
                      </span>
                    </div>
                    <span className="font-pixel text-sm text-sky-300">
                      TYPE: {selectedItem.slot}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    {selectedItem.desc}
                  </p>

                  {selectedItem.id === 'music' && (
                    <div className="mt-5 pt-4 border-t border-slate-700 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        {isPlayingMusic ? (
                          <div className="flex items-end gap-1 h-4" aria-hidden="true">
                            <span className="w-1.5 h-4 bg-[#4ADE80] animate-pulse" />
                            <span className="w-1.5 h-2.5 bg-[#38BDF8] animate-pulse [animation-delay:0.15s]" />
                            <span className="w-1.5 h-4 bg-[#FEF08A] animate-pulse [animation-delay:0.3s]" />
                            <span className="w-1.5 h-3 bg-[#E0532C] animate-pulse [animation-delay:0.45s]" />
                          </div>
                        ) : (
                          <Music className="w-4 h-4 text-slate-300" aria-hidden="true" />
                        )}
                        <span className="font-pixel text-sm text-slate-100">
                          {isPlayingMusic ? 'NOW PLAYING · 8-BIT CHIPTUNE' : '8-BIT SYNTH LOOP'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={toggleBoombox}
                        aria-pressed={isPlayingMusic}
                        className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-1.5 bg-[#4ADE80] text-[#111827] font-pixel text-sm"
                      >
                        {isPlayingMusic ? (
                          <>
                            <Pause className="w-4 h-4" aria-hidden="true" />
                            <span>PAUSE</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" aria-hidden="true" />
                            <span>PLAY</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </PixelReveal>
            </div>

            <PixelReveal variant="right">
              <div className="pixel-window bg-[#FEF9C3] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-pixel text-sm text-[#92400E] block mb-1">
                    BUILD PHILOSOPHY
                  </span>
                  <p className="text-sm sm:text-base text-[#111827] leading-relaxed">
                    &ldquo;Bangun sistem yang rapi dan aman, tapi biarkan detail antarmukanya tetap
                    hidup dan menyenangkan.&rdquo;
                  </p>
                </div>
                <span className="font-pixel text-sm bg-[#111827] text-[#FEF08A] px-3.5 py-2 self-start sm:self-center flex-none">
                  CODE · BUILD · SECURE
                </span>
              </div>
            </PixelReveal>
          </div>
        </div>

        {/* BEAT 3: OFFICIAL PROGRAMMING LANGUAGES & TOOLS (100% Real Official Brand SVGs, Non-Pixel!) */}
        <PixelReveal variant="up" className="pixel-window bg-white p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-7 border-b-2 border-[#111827]/15">
            <div>
              <h3 className="font-arcade text-2xl sm:text-3xl text-[#111827] leading-none">
                BAHASA PEMROGRAMAN &amp; TOOLS
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 mt-2">
                Teknologi utama yang saya pakai sehari-hari untuk web, mobile, database, dan Raspberry Pi IoT.
              </p>
            </div>
            <span className="font-pixel text-sm text-[#1D4ED8] flex-none">
              16 OFFICIAL STACK
            </span>
          </div>

          <StaggerGroup
            stagger={0.04}
            className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-3.5 sm:gap-4"
          >
            {CORE_TECH_STACK.map((tech) => (
              <StaggerItem key={tech.id} variant="pop">
                <div className="h-full bg-[#FAF9F5] border-2 border-[#111827]/25 p-3.5 flex flex-col items-center justify-center text-center transition-transform duration-150 hover:-translate-y-1 hover:border-[#111827] hover:bg-[#FEF9C3]">
                  <div className="w-12 h-12 bg-white border border-[#111827]/15 flex items-center justify-center p-2 mb-2.5">
                    <img
                      src={tech.src}
                      alt={`Logo resmi ${tech.name}`}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <span className="font-pixel text-sm text-[#111827] leading-tight">
                    {tech.name}
                  </span>
                  <span className="text-[11px] text-neutral-700 mt-0.5">
                    {tech.category}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </PixelReveal>
      </div>
    </section>
  )
}
