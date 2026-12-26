import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Code2,
  Sparkles,
  Moon,
  ChevronDown,
  Users,
  Layers,
  Lightbulb,
  Pause,
  Play,
} from 'lucide-react'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

const ORBIT_CARDS = [
  {
    id: 'organizations',
    icon: Users,
    iconColor: 'text-sky-600',
    badge: 'Organizations',
    desc: 'Leadership, teamwork & community',
    delay: '0s',
  },
  {
    id: 'hard-skills',
    icon: Code2,
    iconColor: 'text-neutral-800',
    badge: 'Hard Skills',
    desc: 'TypeScript, React, Flutter & Laravel',
    delay: '-4.8s',
  },
  {
    id: 'soft-skills',
    icon: Sparkles,
    iconColor: 'text-amber-500',
    badge: 'Soft Skills',
    desc: 'Problem solving & adaptability',
    delay: '-9.6s',
  },
  {
    id: 'projects',
    icon: Layers,
    iconColor: 'text-indigo-600',
    badge: 'Projects',
    desc: 'Clean architecture & fluid web apps',
    delay: '-14.4s',
  },
  {
    id: 'creative-mind',
    icon: Lightbulb,
    iconColor: 'text-emerald-600',
    badge: 'Creative Mind',
    desc: '9-to-5 fun & playful details',
    delay: '-19.2s',
  },
]

export default function Hero() {
  const [isConnected, setIsConnected] = useState(true)
  const [isOrbitPaused, setIsOrbitPaused] = useState(false)
  const sectionRef = useRef(null)
  const bgSlideRef = useRef(null)
  const textSlideRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 150, damping: 26, mass: 0.4 })
  const stageParallaxY = useTransform(smoothScroll, [0, 1], [0, -34])
  const stageParallaxScale = useTransform(smoothScroll, [0, 1], [1, 0.96])

  // Zero-re-render scroll animation via direct DOM refs + requestAnimationFrame
  useEffect(() => {
    let ticking = false

    const updateScrollProgress = () => {
      const threshold = Math.max(220, window.innerHeight * 0.36)
      const currentScroll = window.scrollY || document.documentElement.scrollTop || 0
      const progress = Math.min(1, Math.max(0, currentScroll / threshold))

      if (bgSlideRef.current && textSlideRef.current) {
        const shift = progress * 102
        bgSlideRef.current.style.transform = `translate3d(-${shift}%, 0, 0)`
        bgSlideRef.current.style.opacity = String(Math.max(0, 1 - progress * 0.75))
        textSlideRef.current.style.transform = `translate3d(${shift}%, 0, 0)`
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollProgress)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateScrollProgress()

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full max-w-full flex-1 flex flex-col justify-between pt-2 pb-3 px-4 sm:px-6 md:px-12 lg:px-20 overflow-x-clip">
      {/* Subtle Ambient Background Texture/Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(17, 17, 17, 0.08) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Decorative Rotating Seal (Top Left, XL+ only — keeps top-right clear for Lanyard) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex absolute top-3 left-12 2xl:left-24 items-center justify-center pointer-events-none select-none z-10"
      >
        <div
          style={{ animationPlayState: isOrbitPaused ? 'paused' : 'running' }}
          className="relative w-24 h-24 flex items-center justify-center animate-[spin_24s_linear_infinite]"
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
            <text className="text-[6.8px] tracking-[0.24em] uppercase font-medium fill-neutral-600">
              <textPath href="#circlePath" startOffset="0%">
                ✦ PROFESSIONAL BY DAY • PLAYFUL BY NATURE •
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-neutral-800 text-xs">✦</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          HERO CORE: HEADLINE, SUBHEADLINE, CTAS
          ========================================================================= */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.7, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center flex-none pt-2 sm:pt-4 md:pt-5"
      >
        <h1 className="font-['Playfair_Display'] text-[1.75rem] xs:text-[2.1rem] sm:text-4xl md:text-5xl lg:text-[4.05rem] xl:text-[4.55rem] font-normal leading-[1.18] tracking-[-0.03em] text-[#111111] text-balance mb-3 sm:mb-3.5">
          Hello! Let&apos;s conn
          {/* Interactive Toggle Switch replacing letter 'E' in 'connect' */}
          <button
            type="button"
            onClick={() => setIsConnected((prev) => !prev)}
            aria-pressed={isConnected}
            aria-label="Toggle connection status representing letter E"
            title={isConnected ? 'Status: Connected (Letter E Active)' : 'Status: Standby'}
            className="inline-flex items-center align-middle mx-0.5 sm:mx-1 -translate-y-0.5 sm:-translate-y-1.5 w-12 xs:w-14 sm:w-16 md:w-18 h-6 xs:h-7 sm:h-8 md:h-8.5 rounded-full p-0.5 cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 border border-black/15 select-none shadow-[inset_0_2px_5px_rgba(0,0,0,0.22)] active:scale-95 bg-[#111111] relative overflow-hidden group/switch"
          >
            <span className="absolute inset-0 flex items-center justify-between px-2 sm:px-2.5 pointer-events-none">
              <span
                className={`text-[9px] xs:text-[10px] sm:text-xs font-serif font-bold tracking-wider transition-all duration-300 ${
                  isConnected ? 'text-white/65 opacity-100 scale-100' : 'text-white/20 opacity-30 scale-90'
                }`}
              >
                E
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                  isConnected
                    ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                    : 'bg-neutral-600'
                }`}
              />
            </span>

            <span
              className={`relative z-10 w-5 xs:w-6 sm:w-7 md:w-7.5 h-5 xs:h-6 sm:h-7 md:h-7.5 rounded-full bg-white shadow-md flex items-center justify-center transition-transform duration-300 ease-out ${
                isConnected
                  ? 'translate-x-6 xs:translate-x-7 sm:translate-x-8 md:translate-x-9'
                  : 'translate-x-0.5'
              }`}
            >
              <span className="font-serif italic font-bold text-[11px] xs:text-xs sm:text-sm text-[#111111] leading-none select-none -translate-y-0.5">
                e
              </span>
            </span>
          </button>
          ct, <br className="hidden sm:inline" />
          {/* 'and explore': Sliding solid black background revealing stationary black text */}
          <span className="relative inline-flex items-center align-middle mx-1 sm:mx-2 select-none pointer-events-none cursor-default overflow-hidden rounded-xl -translate-y-0.5 sm:-translate-y-1">
            <span className="px-3 sm:px-4.5 py-1 sm:py-1.5 inline-flex items-center justify-center italic font-light text-[#111111] leading-none">
              and explore
            </span>

            <span
              ref={bgSlideRef}
              aria-hidden="true"
              className="absolute inset-0 rounded-xl bg-[#111111] shadow-sm flex items-center justify-center overflow-hidden pointer-events-none"
              style={{ willChange: 'transform, opacity' }}
            >
              <span
                ref={textSlideRef}
                className="px-3 sm:px-4.5 py-1 sm:py-1.5 whitespace-nowrap italic font-light text-[#F9F9F9] leading-none inline-flex items-center justify-center"
                style={{ willChange: 'transform' }}
              >
                and explore
              </span>
            </span>
          </span>{' '}
          with me
        </h1>

        {/* Subheadline */}
        <p className="font-['Inter'] text-[13px] xs:text-[13.5px] sm:text-[15px] md:text-[15.5px] text-neutral-600 max-w-2xl mx-auto leading-relaxed mb-4 sm:mb-5 font-normal text-balance px-1">
          I&apos;m <span className="text-neutral-900 font-medium">Razief Afkar Rusli</span>, a Full-Stack
          Web &amp; Mobile Developer at SMKN 2 Purwakarta. I build structured web platforms, Android
          apps, and government portals while keeping the craft playful and human.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 xs:gap-3.5 mb-2 sm:mb-4">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium transition-all duration-200 hover:bg-neutral-800 hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>Persona Map</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>

          <a
            href="/CV-Razief-Afkar-Rusli.pdf"
            download="CV-Razief-Afkar-Rusli.pdf"
            className="group inline-flex items-center gap-2 min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full bg-transparent border border-black/20 text-[#111111] text-xs sm:text-sm font-medium transition-all duration-200 hover:border-[#111111] hover:bg-black/[0.04] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <Download className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </motion.div>

      {/* =========================================================================
          THE COMPOSITION (CENTER LEGO + 5 ORBITING CARDS + DESKTOP FLANK CARDS)
          ========================================================================= */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: stageParallaxY, scale: stageParallaxScale }}
        className="relative w-full max-w-7xl mx-auto flex-1 min-h-[250px] xs:min-h-[285px] sm:min-h-[340px] flex items-center justify-center my-1 sm:my-0 will-change-transform"
      >
        {/* Animated Flowing Water Connecting Lines (Desktop lg+ only) */}
        <svg
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox="0 0 1200 540"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="streamGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#111111" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="streamGradRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#111111" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          <path
            d="M 520 360 C 450 375, 390 350, 340 230 C 310 130, 270 120, 245 175 C 220 220, 195 90, 180 50"
            stroke="rgba(17, 17, 17, 0.08)"
            strokeWidth="1.2"
          />
          <path
            d="M 520 360 C 450 375, 390 350, 340 230 C 310 130, 270 120, 245 175 C 220 220, 195 90, 180 50"
            stroke="url(#streamGradLeft)"
            strokeWidth="1.6"
            className="animate-flow-stream"
          />
          <path
            d="M 530 380 C 460 395, 400 370, 350 250 C 320 150, 280 140, 255 195 C 230 240, 185 110, 170 70"
            stroke="rgba(17, 17, 17, 0.06)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          <path
            d="M 680 250 C 720 340, 760 380, 820 370 C 880 350, 860 80, 930 60 C 970 50, 990 65, 1020 50"
            stroke="rgba(17, 17, 17, 0.08)"
            strokeWidth="1.2"
          />
          <path
            d="M 680 250 C 720 340, 760 380, 820 370 C 880 350, 860 80, 930 60 C 970 50, 990 65, 1020 50"
            stroke="url(#streamGradRight)"
            strokeWidth="1.6"
            className="animate-flow-stream-reverse"
          />
          <path
            d="M 720 280 C 760 370, 800 400, 850 390 C 900 370, 890 110, 950 90 C 980 80, 1000 85, 1030 70"
            stroke="rgba(17, 17, 17, 0.06)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          <circle cx="180" cy="50" r="3.5" fill="#0284c7" opacity="0.75" />
          <circle cx="1020" cy="50" r="3.5" fill="#0284c7" opacity="0.75" />
        </svg>

        {/* Outer Flank Card Left ("Off the clock") */}
        <div className="hidden lg:block absolute left-2 xl:left-6 2xl:left-10 top-[-6px] xl:top-[-10px] z-20 group">
          <div className="editorial-glass rounded-xl p-3.5 max-w-[235px] xl:max-w-[260px] transition-all duration-300 ease-out group-hover:scale-[1.03] group-hover:shadow-[0_16px_32px_rgba(0,0,0,0.1)] group-hover:border-black/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-md bg-neutral-100 flex items-center justify-center text-neutral-800 border border-black/[0.06]">
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                  Off the clock
                </span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>
            <p className="text-xs font-semibold text-neutral-900 mb-1 leading-snug">
              Still building side projects.
            </p>
            <p className="text-[11px] text-neutral-500 leading-snug">
              Eksplorasi ide gila, eksperimen interaksi, dan prototipe seru.
            </p>
          </div>
        </div>

        {/* Outer Flank Card Right ("Filosofi Kerja") */}
        <div className="hidden lg:block absolute right-2 xl:right-6 2xl:right-10 top-[-6px] xl:top-[-10px] z-20 group">
          <div className="editorial-glass rounded-xl p-3.5 max-w-[235px] xl:max-w-[260px] transition-all duration-300 ease-out group-hover:scale-[1.03] group-hover:shadow-[0_16px_32px_rgba(0,0,0,0.1)] group-hover:border-black/20">
            <div className="flex items-center gap-1.5 text-neutral-400 mb-1.5">
              <span className="text-xs text-neutral-700">✦</span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                Filosofi Kerja
              </span>
            </div>
            <p className="text-xs font-serif italic text-neutral-800 leading-snug">
              &ldquo;Saya kerja profesional, tapi saya bukan robot.&rdquo;
            </p>
          </div>
        </div>

        {/* CENTER STAGE: Lego Figure + 5 Orbiting Cards */}
        <div className="relative flex items-center justify-center w-full h-full max-h-[340px] sm:max-h-[450px] xl:max-h-[510px] select-none">
          {/* Ambient Backlight Halo (Desktop only for mobile GPU savings) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-[460px] h-96 md:h-[460px] bg-gradient-to-b from-white/95 to-transparent rounded-full blur-3xl pointer-events-none z-0"
          />

          {/* 5 Constant-Speed Orbiting Cards */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          >
            {ORBIT_CARDS.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.id}
                  style={{
                    animationDelay: card.delay,
                    animationPlayState: isOrbitPaused ? 'paused' : 'running',
                  }}
                  className="animate-orbit-dynamic absolute pointer-events-none select-none"
                >
                  <div className="orbit-frosted-glass rounded-xl sm:rounded-2xl p-1.5 xs:p-2 sm:p-2.5 md:p-3 w-[94px] xs:w-[112px] sm:w-[162px] md:min-w-[200px]">
                    <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                      <div className="w-4 h-4 xs:w-5 xs:h-5 rounded-md bg-white border border-black/[0.06] flex items-center justify-center flex-none">
                        <Icon className={`w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 ${card.iconColor}`} />
                      </div>
                      <span className="text-[9px] xs:text-[10px] sm:text-[11.5px] font-semibold text-neutral-900 tracking-tight truncate">
                        {card.badge}
                      </span>
                    </div>
                    <p className="text-[7.5px] xs:text-[8.5px] sm:text-[10px] md:text-[10.5px] text-neutral-600 leading-tight line-clamp-1 sm:line-clamp-2">
                      {card.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Center Lego Minifigure (Optimized WebP with Responsive srcSet) */}
          <div className="relative z-20 w-[235px] xs:w-[275px] sm:w-[375px] md:w-[445px] lg:w-[500px] xl:w-[545px] max-h-full flex items-center justify-center pointer-events-none select-none">
            <picture className="w-full flex items-center justify-center">
              <source
                srcSet="/lego-me-sm.webp 560w, /lego-me.webp 900w"
                sizes="(max-width: 639px) 275px, (max-width: 1023px) 445px, 545px"
                type="image/webp"
              />
              <img
                src="/lego-me.png"
                alt="Lego Minifigure waving with hand wearing Indonesian Batik shirt and ID lanyard"
                width={900}
                height={599}
                className="w-full h-auto max-h-[245px] xs:max-h-[285px] sm:max-h-[390px] md:max-h-[440px] xl:max-h-[475px] object-contain select-none pointer-events-none lego-fade-mask"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
            {/* Ground Contact Shadow */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-44 xs:w-52 sm:w-64 md:w-76 h-3.5 bg-black/[0.06] blur-md rounded-full pointer-events-none" />
          </div>
        </div>
      </motion.div>

      {/* =========================================================================
          BOTTOM OF HERO: CRAFT DISCIPLINES & MINIMALIST SCROLL BUTTON
          ========================================================================= */}
      <div className="relative z-20 max-w-7xl mx-auto w-full pt-2.5 pb-1 border-t border-black/[0.06] flex items-center justify-between gap-4 flex-none">
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Mobile Compact Status */}
          <div className="flex sm:hidden items-center gap-2 text-[11px] font-mono text-neutral-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Purwakarta, ID</span>
            <span className="text-neutral-300">•</span>
            <span>Scroll to explore</span>
          </div>

          {/* Desktop Craft Disciplines */}
          <div className="hidden sm:flex items-center gap-4 md:gap-6 opacity-55 hover:opacity-90 transition-opacity duration-300">
            <span className="text-[11px] font-bold tracking-widest text-[#111111] uppercase font-sans">
              FRONTEND
            </span>
            <span className="w-1 h-1 rounded-full bg-neutral-300" />
            <span className="text-[11px] font-bold tracking-wider text-[#111111] uppercase font-sans">
              UI/UX DESIGN
            </span>
            <span className="w-1 h-1 rounded-full bg-neutral-300" />
            <span className="text-[11px] font-semibold tracking-widest text-[#111111] uppercase font-mono">
              LEADERSHIP
            </span>
            <span className="w-1 h-1 rounded-full bg-neutral-300" />
            <span className="text-[11px] font-bold tracking-tight text-[#111111] font-serif italic">
              Purwakarta, ID
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOrbitPaused((prev) => !prev)}
            aria-pressed={isOrbitPaused}
            aria-label={isOrbitPaused ? 'Lanjutkan animasi orbit' : 'Jeda animasi orbit'}
            title={isOrbitPaused ? 'Lanjutkan animasi' : 'Jeda animasi'}
            className="flex items-center justify-center w-11 h-11 rounded-full border border-black/15 bg-white/80 text-neutral-700 hover:border-[#111111] hover:text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            {isOrbitPaused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href="#about"
            aria-label="Scroll to About Me"
            className="group flex items-center justify-center w-11 h-11 rounded-full border border-black/15 bg-white/80 transition-all duration-200 hover:border-[#111111] hover:bg-black/[0.04] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <ChevronDown className="w-4 h-4 text-neutral-700 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
