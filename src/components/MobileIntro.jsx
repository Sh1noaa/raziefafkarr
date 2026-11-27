import React, { useState, useEffect, useRef, useCallback } from 'react'

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789@#$%&*!?'
const TARGET_TEXT = 'Come In'
const WELCOME_TEXT = 'Welcome'
const SESSION_KEY = 'rf_mobile_intro_seen'

function getRandomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)]
}

export default function MobileIntro() {
  // Mobile Rule: ONLY show once per session if initial width < 768px and user does not prefer reduced motion.
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.innerWidth >= 768) return false
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return false
    } catch {
      // Ignore storage access errors in private browsing
    }
    return true
  })

  const [displayText, setDisplayText] = useState(WELCOME_TEXT)
  const [textOpacity, setTextOpacity] = useState(0)
  const [isFadingOut, setIsFadingOut] = useState(false)
  const intervalRef = useRef(null)
  const timeoutsRef = useRef([])
  const dismissedRef = useRef(false)

  const dismissIntro = useCallback(() => {
    if (dismissedRef.current) return
    dismissedRef.current = true
    if (intervalRef.current) clearInterval(intervalRef.current)
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []

    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Ignore storage errors
    }

    setIsFadingOut(true)
    const hideId = setTimeout(() => {
      setShowIntro(false)
    }, 320)
    timeoutsRef.current.push(hideId)
  }, [])

  useEffect(() => {
    if (!showIntro) return

    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Ignore storage errors
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const addTimeout = (fn, delay) => {
      const id = setTimeout(fn, delay)
      timeoutsRef.current.push(id)
      return id
    }

    // Phase 1: "Welcome" Fade In (snappy 40ms -> 380ms)
    addTimeout(() => {
      setTextOpacity(1)
    }, 40)

    // Phase 2: Scramble to "Come In" (starts at 380ms, lasts ~540ms)
    addTimeout(() => {
      let tick = 0
      const totalTicks = 9 // 9 ticks * 60ms = 540ms (lighter on main thread)

      intervalRef.current = setInterval(() => {
        tick++
        const lockedCount = Math.min(
          TARGET_TEXT.length,
          Math.floor((tick / (totalTicks - 2)) * TARGET_TEXT.length)
        )

        let result = ''
        for (let i = 0; i < TARGET_TEXT.length; i++) {
          if (TARGET_TEXT[i] === ' ') {
            result += ' '
          } else if (i < lockedCount) {
            result += TARGET_TEXT[i]
          } else {
            result += getRandomChar()
          }
        }

        setDisplayText(result)

        if (tick >= totalTicks) {
          clearInterval(intervalRef.current)
          setDisplayText(TARGET_TEXT)
        }
      }, 60)
    }, 380)

    // Phase 3: Smooth Fade Out at 1050ms
    addTimeout(() => {
      setIsFadingOut(true)
    }, 1050)

    // Phase 4: Unmount completely at 1400ms
    addTimeout(() => {
      setShowIntro(false)
    }, 1400)

    return () => {
      document.body.style.overflow = originalOverflow
      if (intervalRef.current) clearInterval(intervalRef.current)
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
    }
  }, [showIntro])

  if (!showIntro) return null

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={dismissIntro}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F9F9F9] transition-opacity duration-350 ease-out select-none cursor-pointer ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      <div className="flex flex-col items-center justify-center text-center px-6">
        <div className="flex items-center gap-1.5 mb-5 opacity-45">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-pulse" />
          <span className="font-mono text-[10px] tracking-widest text-[#111111] uppercase">
            Initializing
          </span>
        </div>

        <div
          style={{ opacity: textOpacity }}
          className="transition-opacity duration-250 min-w-[180px] flex items-center justify-center"
        >
          <span className="font-mono text-2xl sm:text-3xl font-semibold tracking-[0.18em] text-[#111111] uppercase">
            {displayText}
          </span>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2">
          <span className="font-['Inter'] text-[11px] font-medium tracking-wider text-[#111111]/40">
            Razief F. Afkar
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-widest text-neutral-400">
            Tap anywhere to enter
          </span>
        </div>
      </div>
    </div>
  )
}
