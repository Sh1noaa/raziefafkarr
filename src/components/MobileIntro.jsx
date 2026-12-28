import React, { useState, useEffect, useRef, useCallback } from 'react'

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%*+='
const TARGET_TEXT = 'START'
const WELCOME_TEXT = 'BOOTING'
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
      // Ignore storage access errors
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
    const hideId = setTimeout(() => setShowIntro(false), 260)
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
      }, 55)
    }, 340)

    addTimeout(() => setIsFadingOut(true), 920)
    addTimeout(() => setShowIntro(false), 1200)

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
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F172A] text-white transition-opacity duration-300 ease-out select-none cursor-pointer ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      <div className="flex flex-col items-center justify-center text-center px-6">
        <span className="font-pixel text-[10px] text-[#4ADE80] mb-4">
          INSERT COIN · RAZIEF.DEV
        </span>

        <div
          style={{ opacity: textOpacity }}
          className="transition-opacity duration-200 min-w-[200px] flex items-center justify-center px-6 py-3 bg-[#1D4ED8] text-white border-[3px] border-white shadow-[5px_5px_0px_#FEF08A]"
        >
          <span className="font-arcade text-lg tracking-widest uppercase">{displayText}</span>
        </div>

        <span className="font-pixel text-[10px] text-slate-300 mt-6">
          KETUK LAYAR UNTUK MASUK
        </span>
      </div>
    </div>
  )
}
