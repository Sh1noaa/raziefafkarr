import React, { useState, useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { CornerDownLeft, Pause, Play, ArrowUpRight, RotateCcw, Sparkles, ShieldAlert } from 'lucide-react'
import { PixelReveal, StaggerGroup, StaggerItem } from './PixelMotion'

const PRESET_TOPICS = [
  { id: 'projects', label: '6 PROYEK', query: 'Ceritakan 6 proyek terbaru Razief dong!' },
  { id: 'stack', label: 'STACK & RASPI', query: 'Tech stack dan hobi Raspberry Pi Razief apa saja?' },
  { id: 'pkl', label: 'PKL DISKOMINFO', query: 'Apa saja yang Razief kerjakan saat PKL di Diskominfo Purwakarta?' },
  { id: 'toefl', label: 'TOEFL 557', query: 'Berapa skor TOEFL dan prestasi lomba Razief?' },
  { id: 'contact', label: 'KONTAK & CV', query: 'Bagaimana cara menghubungi atau kolaborasi dengan Razief?' },
]

const KOI_TYPES = [
  { base: '#E0532C', accent: '#FFF7ED', fin: '#FDBA74', glyph: '#FFFBEB', scale: 1.08 },
  { base: '#334155', accent: '#E0532C', fin: '#CBD5E1', glyph: '#F8FAFC', scale: 1.0 },
  { base: '#D97706', accent: '#FEF08A', fin: '#FDE68A', glyph: '#111827', scale: 0.94 },
  { base: '#1D4ED8', accent: '#93C5FD', fin: '#BFDBFE', glyph: '#EFF6FF', scale: 0.92 },
  { base: '#B91C1C', accent: '#F1F5F9', fin: '#FECACA', glyph: '#FFF5F5', scale: 0.88 },
]

const MOSAIC_GLYPHS = ['#', '%', '@', '+', '=', ':', '~', '0', '1']

export default function KoiPond({ onOpenContact }) {
  const [query, setQuery] = useState('')
  const [activeTopicId, setActiveTopicId] = useState(null)
  const [honeypot, setHoneypot] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [response, setResponse] = useState(null)
  const [isCardActive, setIsCardActive] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const cardRef = useRef(null)
  const inputRef = useRef(null)
  const abortRef = useRef(null)
  const pointerRef = useRef({ x: -999, y: -999, active: false })
  const ripplesRef = useRef([])
  const cardPartingRef = useRef(false)
  const pausedRef = useRef(false)

  useEffect(() => {
    cardPartingRef.current = isCardActive || query.trim().length > 0 || response !== null || isLoading
  }, [isCardActive, query, response, isLoading])

  useEffect(() => {
    pausedRef.current = isPaused
  }, [isPaused])

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = sectionRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 1000
    let height = 640
    const cell = 11
    let rafId = 0
    let tick = 0
    let isVisible = true

    const initFish = () =>
      KOI_TYPES.map((spec, idx) => {
        const startX = (0.14 + idx * 0.18) * width
        const startY = idx % 2 === 0 ? height * 0.2 : height * 0.8
        const heading = (idx * 1.15) % (Math.PI * 2)
        const segments = Array.from({ length: 10 }, (_, s) => ({
          x: startX - Math.cos(heading) * s * 10,
          y: startY - Math.sin(heading) * s * 10,
        }))
        return {
          spec,
          heading,
          speed: 1.05 + (idx % 3) * 0.24,
          turnRate: 0,
          phase: idx * 1.4,
          segments,
        }
      })

    let fishes = initFish()

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(320, Math.floor(rect.width))
      height = Math.max(580, Math.floor(rect.height))
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawGridAndRipples = () => {
      ctx.fillStyle = '#FAF9F5'
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = 'rgba(17, 24, 39, 0.05)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= width; x += cell) {
        ctx.moveTo(x + 0.5, 0)
        ctx.lineTo(x + 0.5, height)
      }
      for (let y = 0; y <= height; y += cell) {
        ctx.moveTo(0, y + 0.5)
        ctx.lineTo(width, y + 0.5)
      }
      ctx.stroke()

      const nextRipples = []
      for (let i = 0; i < ripplesRef.current.length; i++) {
        const rp = ripplesRef.current[i]
        rp.r += 2.2
        rp.alpha -= 0.022
        if (rp.alpha > 0.02) {
          ctx.fillStyle = `rgba(29, 78, 216, ${rp.alpha.toFixed(2)})`
          for (let s = 0; s < 20; s++) {
            const a = (Math.PI * 2 * s) / 20
            const gx = Math.floor((rp.x + Math.cos(a) * rp.r) / cell) * cell
            const gy = Math.floor((rp.y + Math.sin(a) * rp.r) / cell) * cell
            ctx.fillRect(gx + 1, gy + 1, cell - 2, cell - 2)
          }
          nextRipples.push(rp)
        }
      }
      ripplesRef.current = nextRipples
    }

    const stepFishes = () => {
      const cardRect = cardRef.current?.getBoundingClientRect()
      const contRect = container.getBoundingClientRect()
      const avoidCard = cardPartingRef.current && cardRect
      const cardCenterX = avoidCard ? cardRect.left - contRect.left + cardRect.width / 2 : width / 2
      const cardCenterY = avoidCard ? cardRect.top - contRect.top + cardRect.height / 2 : height / 2
      const avoidRx = avoidCard ? cardRect.width * 0.62 + 34 : 0
      const avoidRy = avoidCard ? cardRect.height * 0.65 + 30 : 0

      fishes.forEach((fish) => {
        const head = fish.segments[0]
        fish.turnRate += (Math.sin(tick * 0.03 + fish.phase) * 0.008 - fish.turnRate) * 0.12
        fish.heading += fish.turnRate

        const pad = 64
        if (head.x < pad) fish.heading += 0.065
        else if (head.x > width - pad) fish.heading -= 0.065
        if (head.y < pad) fish.heading += Math.cos(fish.heading) >= 0 ? 0.065 : -0.065
        else if (head.y > height - pad) fish.heading += Math.cos(fish.heading) >= 0 ? -0.065 : 0.065

        if (pointerRef.current.active) {
          const dx = head.x - pointerRef.current.x
          const dy = head.y - pointerRef.current.y
          const dist = Math.hypot(dx, dy)
          if (dist < 115 && dist > 1) {
            const away = Math.atan2(dy, dx)
            let diff = away - fish.heading
            while (diff > Math.PI) diff -= Math.PI * 2
            while (diff < -Math.PI) diff += Math.PI * 2
            fish.heading += diff * 0.09
          }
        }

        if (avoidCard) {
          const dx = head.x - cardCenterX
          const dy = head.y - cardCenterY
          const normDist = Math.hypot(dx / Math.max(1, avoidRx), dy / Math.max(1, avoidRy))
          if (normDist < 1.15) {
            const away = Math.atan2(dy, dx)
            let diff = away - fish.heading
            while (diff > Math.PI) diff -= Math.PI * 2
            while (diff < -Math.PI) diff += Math.PI * 2
            fish.heading += diff * 0.14
            head.x += Math.cos(away) * 1.4
            head.y += Math.sin(away) * 1.4
          }
        }

        const sway = Math.sin(tick * 0.14 + fish.phase) * 0.16
        head.x = Math.max(12, Math.min(width - 12, head.x + Math.cos(fish.heading + sway) * fish.speed))
        head.y = Math.max(12, Math.min(height - 12, head.y + Math.sin(fish.heading + sway) * fish.speed))

        const segDist = 11 * fish.spec.scale
        for (let i = 1; i < fish.segments.length; i++) {
          const prev = fish.segments[i - 1]
          const curr = fish.segments[i]
          const dx = curr.x - prev.x
          const dy = curr.y - prev.y
          const ang = Math.atan2(dy, dx)
          const tailWag = i >= 6 ? Math.sin(tick * 0.22 + fish.phase - i * 0.6) * 0.12 : 0
          curr.x = prev.x + Math.cos(ang + tailWag) * segDist
          curr.y = prev.y + Math.sin(ang + tailWag) * segDist
        }
      })
    }

    const drawFishes = () => {
      ctx.font = 'bold 8px monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      fishes.forEach((fish, fIdx) => {
        const occupied = new Map()
        const stampCell = (wx, wy, color, glyphChar, glyphColor) => {
          const cx = Math.floor(wx / cell)
          const cy = Math.floor(wy / cell)
          if (cx < 0 || cy < 0 || cx * cell >= width || cy * cell >= height) return
          const key = `${cx},${cy}`
          if (!occupied.has(key)) occupied.set(key, { cx, cy, color, glyphChar, glyphColor })
        }

        const radii = [1.0, 1.75, 2.05, 1.9, 1.6, 1.25, 0.95, 0.72, 0.95, 1.25]

        fish.segments.forEach((seg, idx) => {
          const r = radii[idx] * cell * fish.spec.scale
          const prev = fish.segments[Math.max(0, idx - 1)]
          const next = fish.segments[Math.min(fish.segments.length - 1, idx + 1)]
          const tangent = Math.atan2(prev.y - next.y, prev.x - next.x)
          const normal = tangent + Math.PI / 2

          if (idx === 2) {
            const finFlap = Math.sin(tick * 0.18 + fish.phase) * 0.3
            for (const side of [-1, 1]) {
              for (let step = 1; step <= 2; step++) {
                const fx = seg.x + Math.cos(normal + side * finFlap) * side * (r + step * cell * 0.85)
                const fy = seg.y + Math.sin(normal + side * finFlap) * side * (r + step * cell * 0.85)
                stampCell(fx, fy, fish.spec.fin, '~', '#475569')
              }
            }
          }

          const steps = Math.max(1, Math.ceil(r / cell))
          for (let oy = -steps; oy <= steps; oy++) {
            for (let ox = -steps; ox <= steps; ox++) {
              const wx = seg.x + ox * cell
              const wy = seg.y + oy * cell
              if (Math.hypot(ox * cell, oy * cell) <= r) {
                const isAccent = (idx === 2 || idx === 3 || idx === 6) && (ox + oy + fIdx) % 2 === 0
                const isTail = idx >= 8
                const color = isTail ? fish.spec.fin : isAccent ? fish.spec.accent : fish.spec.base
                const gIdx = Math.abs(Math.floor(wx / cell) + Math.floor(wy / cell) + idx) % MOSAIC_GLYPHS.length
                const glyphColor = isTail || isAccent ? '#1E293B' : fish.spec.glyph
                stampCell(wx, wy, color, MOSAIC_GLYPHS[gIdx], glyphColor)
              }
            }
          }
        })

        occupied.forEach(({ cx, cy, color, glyphChar, glyphColor }) => {
          const px = cx * cell
          const py = cy * cell
          ctx.fillStyle = color
          ctx.fillRect(px + 1, py + 1, cell - 2, cell - 2)
          ctx.fillStyle = glyphColor
          ctx.fillText(glyphChar, px + cell / 2, py + cell / 2 + 0.5)
        })
      })
    }

    let observer = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true
        },
        { threshold: 0.05 }
      )
      observer.observe(container)
    }

    resize()
    fishes = initFish()
    drawGridAndRipples()
    drawFishes()

    const onResize = () => {
      resize()
      drawGridAndRipples()
      drawFishes()
    }
    window.addEventListener('resize', onResize)

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('resize', onResize)
        observer?.disconnect()
      }
    }

    const loop = () => {
      if (!pausedRef.current && isVisible) {
        tick += 1
        stepFishes()
        drawGridAndRipples()
        drawFishes()
      }
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      observer?.disconnect()
    }
  }, [prefersReducedMotion])

  const askOracle = async (rawMessage, topicId = null) => {
    const clean = rawMessage.trim()
    if (clean.length < 2) {
      setErrorMsg('Tuliskan pertanyaan minimal 2 karakter.')
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setActiveTopicId(topicId)
    setErrorMsg('')
    setIsLoading(true)

    try {
      const res = await fetch('/api/pond-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, website: honeypot }),
        signal: controller.signal,
      })

      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error || 'Koneksi ke Kolam AI gagal. Silakan coba lagi sebentar.')
        setIsLoading(false)
        return
      }

      setResponse({
        question: clean,
        reply: data.reply,
        gated: Boolean(data.gated),
        mode: data.mode || 'ai',
        suggestedAction: data.suggestedAction || null,
      })
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setErrorMsg('Tidak dapat terhubung ke Kolam AI. Periksa koneksi lalu coba lagi.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    askOracle(query, null)
  }

  const handleChipClick = (topic) => {
    setQuery(topic.query)
    askOracle(topic.query, topic.id)
  }

  const handleClear = () => {
    abortRef.current?.abort()
    setQuery('')
    setActiveTopicId(null)
    setResponse(null)
    setErrorMsg('')
    setIsLoading(false)
    inputRef.current?.focus()
  }

  const handlePointerMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
  }

  const handlePondClick = (e) => {
    if (cardRef.current?.contains(e.target)) return
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    ripplesRef.current.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 8, alpha: 0.45 })
  }

  return (
    <section
      id="pond"
      ref={sectionRef}
      aria-labelledby="pond-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false
      }}
      onClick={handlePondClick}
      className="scroll-mt-16 md:scroll-mt-20 relative w-full max-w-full min-h-[620px] sm:min-h-[700px] py-24 sm:py-32 px-4 sm:px-6 flex items-center justify-center overflow-hidden bg-[#FAF9F5]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none block" />

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
        <PixelReveal variant="pop" className="mb-8 bg-[#FAF9F5]/92 px-5 py-3">
          <h2
            id="pond-heading"
            className="font-arcade text-4xl xs:text-5xl sm:text-6xl text-[#111827] leading-none"
          >
            TANYA KOLAM RAZIEF.
          </h2>
          <p className="text-sm sm:text-base text-neutral-800 mt-3 max-w-lg mx-auto leading-relaxed">
            Asisten AI khusus seputar Razief Afkar Rusli. Tanya proyek, PKL, organisasi, TOEFL,
            atau kontak; topik di luar Razief otomatis diblokir gate.
          </p>
        </PixelReveal>

        <PixelReveal variant="up" delay={0.1} className="w-full">
          <div ref={cardRef} className="w-full bg-white pixel-window p-6 sm:p-8 text-left">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              {/* Hidden honeypot field against automated spam bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="sr-only"
              />

              <label htmlFor="pond-query-input" className="sr-only">
                Tanyakan informasi seputar Razief Afkar Rusli
              </label>
              <input
                ref={inputRef}
                id="pond-query-input"
                type="text"
                maxLength={240}
                value={query}
                onFocus={() => setIsCardActive(true)}
                onBlur={() => setIsCardActive(false)}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') handleClear()
                }}
                placeholder="Tanya bebas soal Razief: proyek, PKL, OSIS, TOEFL..."
                className="flex-1 min-h-[48px] px-4 py-2.5 bg-[#FAF9F5] border-[3px] border-[#111827] text-sm sm:text-base text-[#111827] placeholder:text-neutral-500 focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
              />

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="pixel-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 bg-[#1D4ED8] text-white font-pixel text-base hover:bg-[#1E40AF] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
                >
                  <span>{isLoading ? 'TUNGGU...' : 'TANYA AI'}</span>
                  <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                {(query || response || errorMsg) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Bersihkan pertanyaan"
                    className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] bg-[#FAF9F5] border-[3px] border-[#111827] text-[#111827] hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </form>

            {/* Staggered Starter Chips with Active State (Fixes F30) */}
            <StaggerGroup
              stagger={0.065}
              delayChildren={0.12}
              className="mt-5 flex flex-wrap justify-center sm:justify-start gap-2.5"
            >
              {PRESET_TOPICS.map((topic) => {
                const isSelected = activeTopicId === topic.id
                return (
                  <StaggerItem key={topic.id} variant="pop">
                    <button
                      type="button"
                      disabled={isLoading}
                      aria-pressed={isSelected}
                      onClick={() => handleChipClick(topic)}
                      className={`min-h-[44px] px-3.5 py-1.5 border-2 border-[#111827] shadow-[2px_2px_0px_#111827] font-pixel text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        isSelected
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-[#FAF9F5] hover:bg-[#FEF08A] text-[#111827]'
                      }`}
                    >
                      {topic.label}
                    </button>
                  </StaggerItem>
                )
              })}
            </StaggerGroup>

            {/* Loading State */}
            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 pt-5 border-t-[3px] border-dashed border-[#111827]/20 flex items-center gap-3 text-sm text-[#1D4ED8]"
              >
                <Sparkles className="w-4 h-4 animate-pulse flex-none" aria-hidden="true" />
                <span className="font-pixel text-base">KOLAM AI SEDANG MENJAWAB...</span>
              </div>
            )}

            {/* Error State */}
            {!isLoading && errorMsg && (
              <div
                role="alert"
                className="mt-6 p-4 bg-[#FEF2F2] border-2 border-[#B91C1C] text-sm text-[#991B1B]"
              >
                {errorMsg}
              </div>
            )}

            {/* AI / Gate Response Panel */}
            {!isLoading && response && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 p-5 border-[3px] animate-fadeIn ${
                  response.gated
                    ? 'bg-[#FFFBEB] border-[#B45309]'
                    : 'bg-[#FAF9F5] border-[#111827]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border-2 border-[#111827] font-pixel text-xs ${
                      response.gated
                        ? 'bg-[#FEF08A] text-[#111827]'
                        : 'bg-[#1D4ED8] text-white'
                    }`}
                  >
                    {response.gated ? (
                      <>
                        <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>SCOPE GATE · KHUSUS RAZIEF</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{response.mode === 'ai' ? 'GEMINI AI · RAZIEF ORACLE' : 'RAZIEF ORACLE'}</span>
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#111827] leading-relaxed whitespace-pre-line">
                  {response.reply}
                </p>

                {response.suggestedAction && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {response.suggestedAction.action === 'contact' ? (
                      <button
                        type="button"
                        onClick={onOpenContact}
                        className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 bg-[#111827] text-white font-pixel text-sm sm:text-base hover:bg-[#1D4ED8]"
                      >
                        <span>{response.suggestedAction.label}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <a
                        href={response.suggestedAction.href}
                        className="pixel-btn inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 bg-[#111827] text-white font-pixel text-sm sm:text-base hover:bg-[#1D4ED8]"
                      >
                        <span>{response.suggestedAction.label}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </PixelReveal>
      </div>

      {/* Bottom-left Koi Pause Control */}
      <div className="absolute bottom-5 left-4 sm:bottom-8 sm:left-8 z-10 flex items-center gap-2">
        <span className="hidden sm:inline font-pixel text-sm text-[#111827] bg-white border-2 border-[#111827] shadow-[2px_2px_0px_#111827] px-3 py-1.5">
          5 ASCII KOI · KLIK AIR
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setIsPaused((prev) => !prev)
          }}
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Lanjutkan renang ikan koi' : 'Jeda renang ikan koi'}
          className="pixel-btn inline-flex items-center justify-center w-11 h-11 bg-white text-[#111827] hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          {isPaused ? (
            <Play className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Pause className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  )
}
