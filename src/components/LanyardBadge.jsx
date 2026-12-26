import React, { useState, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion'

const DROP_SPRING = {
  type: 'spring',
  stiffness: 115,
  damping: 14,
  mass: 1.15,
}

const FLIP_SPRING = {
  type: 'spring',
  stiffness: 240,
  damping: 24,
}

export default function LanyardBadge({ isInView }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const wasDraggedRef = useRef(false)
  const prefersReducedMotion = useReducedMotion()

  // Live drag physics values for pendulum swing & tether angle
  const dragX = useMotionValue(0)
  const dragY = useMotionValue(0)

  const smoothX = useSpring(dragX, { stiffness: 180, damping: 16, mass: 0.9 })
  const smoothY = useSpring(dragY, { stiffness: 180, damping: 16, mass: 0.9 })

  const cardTiltZ = useTransform(smoothX, [-180, 0, 180], [18, 0, -18])
  const strapAngle = useTransform(smoothX, [-180, 0, 180], [22, 0, -22])
  const strapScaleY = useTransform(smoothY, [-60, 0, 140], [0.82, 1, 1.48])

  const handleCardClick = () => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false
      return
    }
    setIsFlipped((prev) => !prev)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setIsFlipped((prev) => !prev)
    }
  }

  return (
    <div className="relative flex flex-col items-center select-none pointer-events-auto z-20">
      {/* Drop-from-sky pendulum assembly anchored at top edge */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { y: 0, rotate: 0, opacity: 1 }
            : { y: -320, rotate: -9, opacity: 0.92 }
        }
        animate={
          isInView || prefersReducedMotion
            ? { y: 0, rotate: 0, opacity: 1 }
            : { y: -320, rotate: -9, opacity: 0.92 }
        }
        transition={prefersReducedMotion ? { duration: 0.01 } : DROP_SPRING}
        style={{ transformOrigin: 'top center' }}
        className="relative flex flex-col items-center"
      >
        {/* Woven Lanyard Strap anchored at ceiling */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotate: strapAngle,
                  scaleY: strapScaleY,
                  transformOrigin: 'top center',
                }
          }
          className="relative w-7 sm:w-8 h-28 sm:h-36 bg-gradient-to-b from-[#1E293B] via-[#334155] to-[#475569] shadow-[0_8px_20px_rgba(15,23,42,0.22)] flex items-center justify-center overflow-hidden rounded-b-sm"
          aria-hidden="true"
        >
          {/* Subtle woven texture lines */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 1px, transparent 1px, transparent 4px)',
            }}
          />
          <span
            className="relative z-10 font-mono text-[8.5px] font-bold tracking-[0.22em] text-white/90 uppercase whitespace-nowrap"
            style={{ writingMode: 'vertical-rl' }}
          >
            RAZIEF AFKAR
          </span>
        </motion.div>

        {/* Draggable Swivel Clasp + 3D Flippable ID Card */}
        <motion.div
          drag={!prefersReducedMotion}
          dragSnapToOrigin
          dragElastic={0.32}
          dragConstraints={{ left: -130, right: 130, top: -35, bottom: 90 }}
          onDragStart={() => {
            setIsDragging(true)
            wasDraggedRef.current = true
          }}
          onDragEnd={() => {
            setIsDragging(false)
            setTimeout(() => {
              wasDraggedRef.current = false
            }, 90)
          }}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: dragX,
                  y: dragY,
                  rotate: cardTiltZ,
                  transformOrigin: 'top center',
                }
          }
          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
          className={`relative -mt-2 flex flex-col items-center ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Metallic Carabiner Swivel Clip */}
          <svg
            width="36"
            height="42"
            viewBox="0 0 36 42"
            fill="none"
            className="relative z-20 -mb-3 drop-shadow-md pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="lanyardChrome" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="45%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
            </defs>
            <rect x="10" y="1" width="16" height="8" rx="3" fill="#334155" />
            <circle cx="18" cy="14" r="5" stroke="url(#lanyardChrome)" strokeWidth="2.8" />
            <path
              d="M14 20 C12 24, 12 31, 16 34 C19 36, 23 34, 24 29 C25 24, 22 20, 18 19"
              stroke="url(#lanyardChrome)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="13" y="34" width="10" height="4" rx="2" fill="#475569" />
          </svg>

          {/* 3D Perspective Card Button (Click or Enter/Space flips front/back) */}
          <div style={{ perspective: 1100 }} className="relative z-10">
            <motion.button
              type="button"
              onClick={handleCardClick}
              onKeyDown={handleKeyDown}
              aria-pressed={isFlipped}
              aria-label={
                isFlipped
                  ? 'Kartu ID Razief Afkar Rusli sisi belakang. Tekan untuk balik ke depan.'
                  : 'Kartu ID Razief Afkar Rusli. Tarik untuk mengayun atau tekan untuk melihat sisi belakang.'
              }
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={prefersReducedMotion ? { duration: 0.15 } : FLIP_SPRING}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-[206px] xs:w-[222px] sm:w-[238px] h-[304px] xs:h-[322px] sm:h-[344px] rounded-[22px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4"
            >
              {/* FRONT FACE: Sleek Translucent Studio Badge */}
              <div
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-[#DCE8F2] via-[#E8EFF5] to-[#CBDCEB] border border-white/85 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] p-4 flex flex-col justify-between overflow-hidden"
              >
                {/* Specular glass reflection diagonal */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -left-10 w-44 h-64 bg-white/35 rotate-[24deg] blur-xl"
                />

                {/* Punch Slot */}
                <div className="relative z-10 flex justify-center mb-1" aria-hidden="true">
                  <span className="w-10 h-2 rounded-full bg-[#111111]/15 border border-black/10 shadow-inner" />
                </div>

                {/* Top Identity */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="block font-['Inter'] text-lg sm:text-xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[0.95] uppercase">
                        RAZIEF
                      </span>
                      <span className="block font-['Inter'] text-lg sm:text-xl font-light tracking-[-0.02em] text-[#1E293B] leading-[1.02] uppercase">
                        AFKAR
                      </span>
                    </div>
                    <span className="font-mono text-[9.5px] font-semibold text-slate-700 bg-white/75 border border-slate-300/70 px-2 py-0.5 rounded-full">
                      2026
                    </span>
                  </div>
                </div>

                {/* Monochrome Editorial Portrait */}
                <div className="relative z-10 my-2.5 w-full aspect-[4/4.2] rounded-xl overflow-hidden bg-neutral-900 border border-white/70 shadow-sm">
                  <picture>
                    <source srcSet="/profile-batik.webp" type="image/webp" />
                    <img
                      src="/profile-batik.jpg"
                      alt="Potret Razief Afkar Rusli pada kartu identitas lanyard"
                      width={320}
                      height={336}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover object-top grayscale contrast-110 pointer-events-none"
                    />
                  </picture>
                </div>

                {/* Bottom Barcode & Dept */}
                <div className="relative z-10 flex items-end justify-between gap-2 pt-1">
                  <div>
                    <span className="block font-mono text-[8.5px] font-semibold tracking-wider text-slate-700 mb-1">
                      ID 260930
                    </span>
                    {/* Clean SVG Barcode */}
                    <svg
                      width="88"
                      height="18"
                      viewBox="0 0 88 18"
                      fill="#0F172A"
                      aria-hidden="true"
                    >
                      <rect x="0" y="0" width="2" height="18" />
                      <rect x="4" y="0" width="1" height="18" />
                      <rect x="7" y="0" width="3" height="18" />
                      <rect x="12" y="0" width="1.5" height="18" />
                      <rect x="16" y="0" width="2" height="18" />
                      <rect x="20" y="0" width="1" height="18" />
                      <rect x="24" y="0" width="3.5" height="18" />
                      <rect x="30" y="0" width="1" height="18" />
                      <rect x="33" y="0" width="2" height="18" />
                      <rect x="38" y="0" width="1.5" height="18" />
                      <rect x="42" y="0" width="3" height="18" />
                      <rect x="47" y="0" width="1" height="18" />
                      <rect x="51" y="0" width="2" height="18" />
                      <rect x="55" y="0" width="2.5" height="18" />
                      <rect x="60" y="0" width="1" height="18" />
                      <rect x="64" y="0" width="3" height="18" />
                      <rect x="70" y="0" width="1.5" height="18" />
                      <rect x="74" y="0" width="2" height="18" />
                      <rect x="79" y="0" width="1" height="18" />
                      <rect x="83" y="0" width="3" height="18" />
                    </svg>
                  </div>

                  <div className="text-right font-mono text-[8.5px] leading-tight font-semibold text-slate-700 uppercase">
                    <span className="block">DEV</span>
                    <span className="block">DEPT.</span>
                  </div>
                </div>
              </div>

              {/* BACK FACE: Deep Matte Ink Credential Sheet */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 rounded-[22px] bg-[#141A24] border border-white/15 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.36)] p-5 text-white flex flex-col justify-between overflow-hidden"
              >
                <div className="flex justify-center" aria-hidden="true">
                  <span className="w-10 h-2 rounded-full bg-white/15" />
                </div>

                <div>
                  <span className="font-mono text-[9.5px] uppercase tracking-widest text-sky-300 block mb-1.5">
                    Developer Pass
                  </span>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold leading-snug text-white">
                    Razief Afkar Rusli
                  </h4>
                  <p className="text-[11px] text-neutral-300 mt-1">
                    Full-Stack Web &amp; Mobile
                  </p>
                </div>

                <dl className="space-y-2 text-[11px] border-y border-white/12 py-3.5">
                  <div className="flex justify-between gap-2">
                    <dt className="text-neutral-400 font-mono text-[10px]">SEKOLAH</dt>
                    <dd className="text-white font-medium text-right">SMKN 2 Purwakarta</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-neutral-400 font-mono text-[10px]">PKL</dt>
                    <dd className="text-white font-medium text-right">Diskominfo PWK</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-neutral-400 font-mono text-[10px]">TOEFL</dt>
                    <dd className="text-emerald-300 font-mono font-bold tabular-nums">557 / 677</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-neutral-400 font-mono text-[10px]">GITHUB</dt>
                    <dd className="text-white font-mono">Sh1noaa</dd>
                  </div>
                </dl>

                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-300">
                  <span>Purwakarta, ID</span>
                  <span className="text-sky-300">Klik untuk balik</span>
                </div>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle interaction hint beneath lanyard */}
      <p className="mt-4 font-mono text-[11px] text-neutral-600 text-center">
        Tarik untuk mengayun · Klik kartu untuk membalik
      </p>
    </div>
  )
}
