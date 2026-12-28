import React, { useState, useEffect, useRef, useCallback } from 'react'

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%*+='
const TARGET_TEXT = 'ENTER'
const WELCOME_TEXT = 'WELCOME'
const SESSION_KEY = 'rf_mobile_intro_seen'

function getRandomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)]
}

export default function MobileIntro() {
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
    }, 280)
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

    addTimeout(() => setTextOpacity(1), 40)

    addTimeout(() => {
      let tick = 0
      const totalTicks = 8

      intervalRef.current = setInterval(() => {
        tick += 1
        const lockedCount = Math.min(
          TARGET_TEXT.length,
          Math.floor((tick / (totalTicks - 2)) * TARGET_TEXT.length)
        )

        let result = ''
        for (let i = 0; i < TARGET_TEXT.length; i++) {
          result += i < lockedCount ? TARGET_TEXT[i] : getRandomChar()
        }
        setDisplayText(result)

        if (tick >= totalTicks) {
          clearInterval(intervalRef.current)
          setDisplayText(TARGET_TEXT)
        }
      }, 60)
    }, 360)

    addTimeout(() => setIsFadingOut(true), 980)
    addTimeout(() => setShowIntro(false), 1280)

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
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAF9F5] transition-opacity duration-300 ease-out select-none cursor-pointer ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      <div className="flex flex-col items-center justify-center text-center px-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2.5 h-2.5 bg-[#1D4ED8]" aria-hidden="true" />
          <span className="font-pixel text-[10px] text-neutral-600">LOADING WORLD</span>
        </div>

        <div
          style={{ opacity: textOpacity }}
          className="transition-opacity duration-200 min-w-[180px] flex items-center justify-center px-5 py-2.5 bg-[#111827] text-white border-2 border-[#111827] shadow-[4px_4px_0px_#1D4ED8]"
        >
          <span className="font-pixel text-xl tracking-widest uppercase">{displayText}</span>
        </div>

        <span className="font-mono text-[10px] text-neutral-500 mt-5">
          Razief Afkar Rusli · Ketuk layar untuk masuk
        </span>
      </div>
    </div>
  )
}
