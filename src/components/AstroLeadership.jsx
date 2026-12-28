import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play, Crosshair, ChevronRight } from 'lucide-react'
import { playLaserSfx } from '../utils/retroSfx'
import { PixelReveal } from './PixelMotion'

const LEADERSHIP_MISSIONS = [
  {
    id: 'pasusja',
    wave: '01',
    code: 'CADET-01',
    title: 'Leadership Coordinator',
    org: 'School Cadet Program (PASUSJA)',
    scale: '~1.600 siswa',
    period: '2026',
    tag: 'SYSTEMS',
    accent: '#F97316',
    detail: 'Mengoordinasi sistem kedisiplinan, alur operasional, dan komando lapangan untuk sekitar 1.600 siswa.',
  },
  {
    id: 'osis',
    wave: '02',
    code: 'OSIS-02',
    title: 'Sekretaris Umum OSIS',
    org: 'SMK Negeri 2 Purwakarta',
    scale: 'Tata Kelola Organisasi',
    period: '2025 - 2026',
    tag: 'GOVERN',
    accent: '#38BDF8',
    detail: 'Memimpin administrasi resmi, surat-menyurat, dokumentasi rapat, serta sinkronisasi program kerja antar sekbid OSIS.',
  },
  {
    id: 'gpw',
    wave: '03',
    code: 'GPW-03',
    title: 'Battalion Leader',
    org: 'Gapura Panca Waluya',
    scale: '~200 peserta',
    period: '2025',
    tag: 'COMMAND',
    accent: '#FDE047',
    detail: 'Memimpin komando batalyon beranggotakan ~200 peserta dalam pelatihan karakter, ketahanan, dan koordinasi pasukan.',
  },
  {
    id: 'scout',
    wave: '04',
    code: 'SCOUT-04',
    title: 'Scout Secretary & Pradana',
    org: 'Ambalan Gajah Mada · Pramuka',
    scale: 'Arsip & Operasi Lapangan',
    period: '2025 - 2026',
    tag: 'FIELD OPS',
    accent: '#67E8F9',
    detail: 'Mengelola arsip keanggotaan, korespondensi ambalan, sekaligus memimpin pelaksanaan agenda kepramukaan lapangan.',
  },
  {
    id: 'garuda',
    wave: '05',
    code: 'GARUDA-05',
    title: 'Ketua Garuda Penegak',
    org: 'Pramuka Garuda Penegak',
    scale: 'Tingkatan Tertinggi 2026',
    period: '2026',
    tag: 'HONOR RANK',
    accent: '#4ADE80',
    detail: 'Memegang amanah ketua pada tingkatan tertinggi Pramuka Penegak dengan standar keteladanan, kepemimpinan, dan pengabdian.',
  },
]

// Live 8-Bit Space-Shooter Canvas inspired by SEGA 1986 Astro Warrior
function AstroShooterCanvas({ isPaused, burstSignal, onScoreGain, onManualFire }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const pausedRef = useRef(isPaused)
  const visibleRef = useRef(true)
  const pendingVolleyRef = useRef(0)
  const onScoreRef = useRef(onScoreGain)

  useEffect(() => {
    pausedRef.current = isPaused
  }, [isPaused])

  useEffect(() => {
    onScoreRef.current = onScoreGain
  }, [onScoreGain])

  useEffect(() => {
    if (burstSignal > 0) {
      pendingVolleyRef.current += 3
    }
  }, [burstSignal])

  useEffect(() => {
    const canvas = canvasRef.current
    const box = containerRef.current
    if (!canvas || !box) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    // Authentic 160x136 low-res pixel grid scaled crisp with pixelated rendering
    const W = 160
    const H = 136
    canvas.width = W
    canvas.height = H
    ctx.imageSmoothingEnabled = false

    const stars = Array.from({ length: 42 }, (_, i) => ({
      x: (i * 37 + 11) % W,
      y: (i * 23 + 7) % H,
      speed: i % 3 === 0 ? 1.35 : i % 2 === 0 ? 0.8 : 0.45,
      color: i % 7 === 0 ? '#FDE047' : i % 5 === 0 ? '#67E8F9' : i % 9 === 0 ? '#F472B6' : '#FFFFFF',
    }))

    const comets = [
      { x: 18, y: 14, len: 14, color: '#E879F9' },
      { x: 128, y: 26, len: 16, color: '#38BDF8' },
      { x: 112, y: 88, len: 12, color: '#C084FC' },
    ]

    let shipX = W * 0.5
    const shipY = H - 24
    let tick = 0
    let lastDraw = 0
    let rafId = 0

    const lasers = []
    const explosions = []
    const enemies = [
      { x: 34, y: 20, vx: 0.75, color: '#38BDF8', trim: '#E0F2FE' },
      { x: 84, y: 34, vx: -0.9, color: '#67E8F9', trim: '#FDE047' },
      { x: 126, y: 16, vx: -0.65, color: '#818CF8', trim: '#F472B6' },
    ]

    const px = (x, y, w, h, color) => {
      ctx.fillStyle = color
      ctx.fillRect(Math.floor(x), Math.floor(y), w, h)
    }

    const drawStarfighter = (cx, cy, frame) => {
      const x = Math.floor(cx)
      const y = Math.floor(cy)

      // Twin blazing yellow/orange/red thruster flames (SEGA Astro Warrior signature!)
      const flameLen = frame % 2 === 0 ? 10 : 7
      px(x - 6, y + 10, 3, flameLen, '#FDE047')
      px(x - 5, y + 10, 1, flameLen - 2, '#FFFFFF')
      px(x - 6, y + 10, 3, 3, '#F97316')
      px(x + 4, y + 10, 3, flameLen, '#FDE047')
      px(x + 5, y + 10, 1, flameLen - 2, '#FFFFFF')
      px(x + 4, y + 10, 3, 3, '#F97316')

      // Outer swept cyan wings
      px(x - 13, y + 4, 27, 5, '#0F172A')
      px(x - 12, y + 5, 25, 3, '#22D3EE')
      px(x - 9, y + 1, 19, 6, '#67E8F9')
      px(x - 12, y + 3, 4, 2, '#0284C7')
      px(x + 9, y + 3, 4, 2, '#0284C7')

      // Twin wing laser cannons
      px(x - 9, y - 2, 2, 5, '#E0F2FE')
      px(x + 8, y - 2, 2, 5, '#E0F2FE')
      px(x - 9, y - 3, 2, 1, '#FDE047')
      px(x + 8, y - 3, 2, 1, '#FDE047')

      // Central nose & fuselage
      px(x - 4, y - 6, 9, 14, '#A5F3FC')
      px(x - 2, y - 10, 5, 5, '#E0F2FE')
      px(x - 1, y - 12, 3, 3, '#FFFFFF')
      // Cockpit canopy
      px(x - 2, y - 4, 5, 4, '#0F172A')
      px(x - 1, y - 3, 3, 2, '#1D4ED8')
      px(x - 1, y - 3, 1, 1, '#93C5FD')
      // Thruster nozzles
      px(x - 6, y + 8, 3, 2, '#38BDF8')
      px(x + 4, y + 8, 3, 2, '#38BDF8')
    }

    const drawUfo = (u) => {
      const x = Math.floor(u.x)
      const y = Math.floor(u.y)
      px(x - 4, y - 3, 8, 2, u.trim)
      px(x - 7, y - 1, 14, 3, u.color)
      px(x - 5, y + 2, 10, 2, '#1E3A8A')
      px(x - 4, y, 2, 1, '#0F172A')
      px(x - 1, y, 2, 1, '#FDE047')
      px(x + 2, y, 2, 1, '#0F172A')
    }

    const firePair = (fromX, isHyper = false) => {
      lasers.push({ x: fromX - 8, y: shipY - 6, vy: isHyper ? -4.2 : -3.4, color: isHyper ? '#FDE047' : '#67E8F9' })
      lasers.push({ x: fromX + 8, y: shipY - 6, vy: isHyper ? -4.2 : -3.4, color: isHyper ? '#FDE047' : '#67E8F9' })
      if (isHyper) {
        lasers.push({ x: fromX, y: shipY - 12, vy: -4.6, color: '#F472B6' })
      }
    }

    const renderFrame = (stepPhysics) => {
      px(0, 0, W, H, '#050814')

      // Diagonal pixel nebula streaks (Astro Warrior cosmic atmosphere)
      comets.forEach((c) => {
        for (let i = 0; i < c.len; i += 2) {
          px(c.x + i, (c.y + i + (stepPhysics ? tick * 0.25 : 0)) % H, 2, 1, c.color)
        }
      })

      // Scrolling multi-layer starfield
      stars.forEach((s) => {
        if (stepPhysics) {
          s.y += s.speed
          if (s.y >= H) {
            s.y = 0
            s.x = (s.x + 29) % W
          }
        }
        px(s.x, s.y, 1, 1, s.color)
      })

      if (stepPhysics) {
        // Smooth patrol weave across screen
        shipX = W * 0.5 + Math.sin(tick * 0.045) * 48

        // Continuous automatic arcade firing + hyper bursts on click/selection
        if (pendingVolleyRef.current > 0 && tick % 4 === 0) {
          firePair(shipX, true)
          pendingVolleyRef.current -= 1
        } else if (tick % 11 === 0) {
          firePair(shipX, false)
        }

        // Move UFO saucers
        enemies.forEach((u, idx) => {
          u.x += u.vx
          u.y += Math.sin(tick * 0.08 + idx * 1.9) * 0.18
          if (u.x < 16) {
            u.x = 16
            u.vx = Math.abs(u.vx)
          } else if (u.x > W - 16) {
            u.x = W - 16
            u.vx = -Math.abs(u.vx)
          }
        })

        // Advance lasers & check hits against UFOs
        for (let i = lasers.length - 1; i >= 0; i--) {
          const l = lasers[i]
          l.y += l.vy
          if (l.y < -8) {
            lasers.splice(i, 1)
            continue
          }
          let hit = false
          for (let j = 0; j < enemies.length; j++) {
            const u = enemies[j]
            if (Math.abs(l.x - u.x) < 10 && Math.abs(l.y - u.y) < 7) {
              hit = true
              explosions.push({ x: u.x, y: u.y, life: 12 })
              // Respawn UFO cleanly at top edge
              u.x = 22 + ((tick * 19 + j * 47) % (W - 44))
              u.y = 12 + ((j * 11 + tick) % 24)
              if (onScoreRef.current) onScoreRef.current(100)
              break
            }
          }
          if (hit) lasers.splice(i, 1)
        }

        // Advance pixel explosions
        for (let i = explosions.length - 1; i >= 0; i--) {
          explosions[i].life -= 1
          if (explosions[i].life <= 0) explosions.splice(i, 1)
        }
      } else {
        // Static crisp reduced-motion preview shot
        px(shipX - 8, 52, 2, 7, '#67E8F9')
        px(shipX + 8, 52, 2, 7, '#67E8F9')
        px(shipX - 8, 82, 2, 7, '#FDE047')
        px(shipX + 8, 82, 2, 7, '#FDE047')
      }

      // Draw UFO saucers
      enemies.forEach(drawUfo)

      // Draw lasers
      lasers.forEach((l) => {
        px(l.x, l.y, 2, 6, l.color)
        px(l.x, l.y, 1, 2, '#FFFFFF')
      })

      // Draw pixel starburst explosions
      explosions.forEach((ex) => {
        const r = (13 - ex.life) * 1.1
        const col = ex.life > 7 ? '#FFFFFF' : ex.life > 4 ? '#FDE047' : '#F97316'
        px(ex.x - r, ex.y, 2, 2, col)
        px(ex.x + r, ex.y, 2, 2, col)
        px(ex.x, ex.y - r, 2, 2, col)
        px(ex.x, ex.y + r, 2, 2, col)
        px(ex.x - r * 0.7, ex.y - r * 0.7, 2, 2, '#F472B6')
        px(ex.x + r * 0.7, ex.y + r * 0.7, 2, 2, '#67E8F9')
      })

      // Draw player Cyan Starfighter
      drawStarfighter(shipX, shipY, tick)
    }

    // Pause animation loop automatically when scrolled off-screen
    let observer = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          visibleRef.current = entries[0]?.isIntersecting ?? true
        },
        { threshold: 0.05 }
      )
      observer.observe(box)
    }

    renderFrame(false)
    if (prefersReducedMotion) {
      return () => observer?.disconnect()
    }

    const loop = (now) => {
      if (!pausedRef.current && visibleRef.current && now - lastDraw >= 42) {
        tick += 1
        renderFrame(true)
        lastDraw = now
      }
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(rafId)
      observer?.disconnect()
    }
  }, [prefersReducedMotion])

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={onManualFire}
        aria-label="Klik layar pesawat ruang angkasa untuk menembakkan laser"
        className="group relative block w-full aspect-[160/136] bg-[#050814] border-[3px] border-[#38BDF8] shadow-[4px_4px_0px_#1D4ED8] overflow-hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="w-full h-full pixelated block"
        />
        <span className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-[#050814]/85 border border-[#38BDF8]/60 font-pixel text-xs text-[#67E8F9]">
          AUTO-FIRE · KLIK UNTUK HYPER LASER
        </span>
      </button>
    </div>
  )
}

export default function AstroLeadership() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [score, setScore] = useState(2500)
  const [isPaused, setIsPaused] = useState(false)
  const [burstSignal, setBurstSignal] = useState(0)

  const activeMission = LEADERSHIP_MISSIONS[activeIdx]

  const handleScoreGain = useCallback((pts) => {
    setScore((prev) => prev + pts)
  }, [])

  const triggerFire = useCallback(() => {
    setBurstSignal((s) => s + 1)
    setScore((prev) => prev + 250)
    playLaserSfx()
  }, [])

  const selectMission = (idx) => {
    setActiveIdx(idx)
    triggerFire()
  }

  const nextMission = () => {
    setActiveIdx((prev) => (prev + 1) % LEADERSHIP_MISSIONS.length)
    triggerFire()
  }

  return (
    <div>
      <PixelReveal variant="up" className="pixel-window-dark bg-[#050814] text-white overflow-hidden">
        {/* TOP 1986 SEGA ARCADE HEADER */}
        <div className="px-5 sm:px-8 py-5 border-b-[3px] border-[#1E293B] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#070B1C]">
          <div>
            <h3 className="font-arcade text-4xl sm:text-5xl astro-title-shadow leading-none tracking-wide">
              ASTRO LEADERSHIP
            </h3>
            <p className="text-sm text-sky-200 mt-2">
              Lima mandat jabatan organisasi Razief dalam mode arcade pesawat ruang angkasa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 bg-[#0F172A] border-2 border-[#FDE047] text-right">
              <span className="block font-pixel text-xs text-[#67E8F9] leading-none">
                HIGH SCORE
              </span>
              <span className="block font-arcade text-2xl text-[#FDE047] tabular-nums leading-none mt-1">
                {score.toLocaleString('en-US')} PTS
              </span>
            </div>

            <button
              type="button"
              onClick={triggerFire}
              className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#DC2626] hover:bg-[#EF4444] text-white font-pixel text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
            >
              <Crosshair className="w-4 h-4" aria-hidden="true" />
              <span>FIRE</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-pressed={isPaused}
              aria-label={isPaused ? 'Lanjutkan animasi pesawat' : 'Jeda animasi pesawat'}
              className="pixel-btn inline-flex items-center justify-center w-11 h-11 bg-[#1E293B] hover:bg-[#38BDF8] hover:text-[#050814] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
            >
              {isPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* MAIN ARCADE STAGE: LIVE SHOOTING SHIP (LEFT) + 5 LEADERSHIP MANDATES (RIGHT) */}
        <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* LEFT (5 Cols): Live Space-Shooter Fighter Canvas */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <AstroShooterCanvas
              isPaused={isPaused}
              burstSignal={burstSignal}
              onScoreGain={handleScoreGain}
              onManualFire={triggerFire}
            />

            <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#0B1226] border-2 border-[#1E293B] text-xs sm:text-sm">
              <span className="font-pixel text-[#FDE047]">
                PUSH MISSION TO FIRE
              </span>
              <span className="font-pixel text-sky-300">
                5 MANDAT AKTIF
              </span>
            </div>
          </div>

          {/* RIGHT (7 Cols): Active Mission Spotlight + 5-Row Arcade Rank Selector */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Active Mandate Spotlight Console */}
            <div className="bg-[#0B1226] border-[3px] border-[#38BDF8] p-5 sm:p-6 shadow-[4px_4px_0px_#1D4ED8]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-slate-700">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 border border-white/50 flex-none"
                    style={{ backgroundColor: activeMission.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-pixel text-sm text-[#67E8F9]">
                    MISSION {activeMission.wave}/05 · {activeMission.code}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 bg-[#FDE047] text-[#050814] font-pixel text-xs">
                  {activeMission.period}
                </span>
              </div>

              <h4 className="font-arcade text-3xl sm:text-4xl text-white leading-tight">
                {activeMission.title}
              </h4>
              <p className="font-pixel text-base text-[#FDE047] mt-1">
                {activeMission.org} · {activeMission.scale}
              </p>
              <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
                {activeMission.detail}
              </p>

              <div className="mt-4 pt-3.5 border-t border-slate-700 flex flex-wrap items-center justify-between gap-3">
                <span className="font-pixel text-sm text-[#4ADE80]">
                  ROLE CLASS: {activeMission.tag}
                </span>
                <button
                  type="button"
                  onClick={nextMission}
                  className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-1.5 bg-[#FDE047] hover:bg-white text-[#050814] font-pixel text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>NEXT JABATAN</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 5-Row Arcade Rank Roster (Zero 3-Col SaaS Cards!) */}
            <div
              role="tablist"
              aria-label="Pilih jabatan kepemimpinan"
              className="divide-y-2 divide-[#1E293B] border-[3px] border-[#1E293B] bg-[#070B1C]"
            >
              {LEADERSHIP_MISSIONS.map((m, idx) => {
                const selected = idx === activeIdx
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectMission(idx)}
                    className={`w-full min-h-[54px] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                      selected
                        ? 'bg-[#1D4ED8] text-white'
                        : 'text-slate-200 hover:bg-[#0F172A]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-pixel text-sm w-6 flex-none ${
                          selected ? 'text-[#FDE047]' : 'text-slate-400'
                        }`}
                      >
                        {selected ? '▶' : m.wave}
                      </span>
                      <div className="min-w-0">
                        <span className="block font-arcade text-xl leading-tight truncate text-white">
                          {m.title}
                        </span>
                        <span
                          className={`block text-xs truncate mt-0.5 ${
                            selected ? 'text-sky-100' : 'text-slate-400'
                          }`}
                        >
                          {m.org} ({m.scale})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-none">
                      <span
                        className={`hidden sm:inline px-2 py-0.5 border font-pixel text-xs ${
                          selected
                            ? 'bg-[#FDE047] text-[#050814] border-[#050814]'
                            : 'bg-[#0F172A] text-sky-300 border-slate-700'
                        }`}
                      >
                        {m.tag}
                      </span>
                      <span className="font-pixel text-xs text-slate-300 tabular-nums">
                        {m.period}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </PixelReveal>
    </div>
  )
}
