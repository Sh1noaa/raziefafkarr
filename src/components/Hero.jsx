import React, { useState, useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Download, ArrowDownRight, Sun, Sunset, Moon, Pause, Play } from 'lucide-react'

const SKY_MODES = [
  { id: 'day', label: 'Pagi', icon: Sun },
  { id: 'sunset', label: 'Senja', icon: Sunset },
  { id: 'night', label: 'Malam', icon: Moon },
]

const SKY_PALETTES = {
  day: {
    sky: ['#4BB8F5', '#68C8FA', '#8AD8FD', '#BCE8FE'],
    cloudHi: '#FFFDF7',
    cloudMid: '#FEF3DC',
    cloudSh: '#CBE8FA',
    hillTop: '#8BC93F',
    hillMid: '#64AD37',
    hillDeep: '#4B8E2C',
    hillDark: '#366F23',
    farHill: '#72B844',
    farHillLight: '#9BD453',
    riverBase: '#0284C7',
    riverMid: '#0EA5E9',
    riverLight: '#38BDF8',
    riverSparkle: '#E0F2FE',
    foreDark: '#122917',
    foreMid: '#1C3E21',
    flowers: ['#FEF08A', '#FFFFFF', '#FDBA74'],
    birdColor: '#1E3A5F',
    poleColor: '#18222F',
    poleHi: '#334155',
  },
  sunset: {
    sky: ['#3B5BA9', '#7B74B8', '#E98D6C', '#FCD38D'],
    cloudHi: '#FFF5E1',
    cloudMid: '#FCD5A8',
    cloudSh: '#C87E8C',
    hillTop: '#7EA838',
    hillMid: '#558230',
    hillDeep: '#3A6126',
    hillDark: '#26441C',
    farHill: '#678C38',
    farHillLight: '#97B54D',
    riverBase: '#1E5B88',
    riverMid: '#3C85A8',
    riverLight: '#E8A57B',
    riverSparkle: '#FFF1D0',
    foreDark: '#131B16',
    foreMid: '#1E2D1E',
    flowers: ['#FDE68A', '#FDBA74', '#FCA5A5'],
    birdColor: '#2B1F3A',
    poleColor: '#1A1625',
    poleHi: '#473D5C',
  },
  night: {
    sky: ['#0B132B', '#132247', '#1B3466', '#254885'],
    cloudHi: '#47699E',
    cloudMid: '#2D4875',
    cloudSh: '#182A4F',
    hillTop: '#2E694C',
    hillMid: '#1E4D3A',
    hillDeep: '#15392D',
    hillDark: '#0D2620',
    farHill: '#235244',
    farHillLight: '#387A5F',
    riverBase: '#0C2D57',
    riverMid: '#15477D',
    riverLight: '#3882B8',
    riverSparkle: '#BAE6FD',
    foreDark: '#07110E',
    foreMid: '#0D1E18',
    flowers: ['#7DD3FC', '#A7F3D0', '#FDE68A'],
    birdColor: '#FDE68A',
    poleColor: '#0A0F1A',
    poleHi: '#334155',
  },
}

// Verified discipline highlights directly under hero meadow (R-18 & R-36: real facts only, zero fake testimonials)
const HERO_HIGHLIGHTS = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web & Mobile',
    meta: 'React, Next.js, Laravel & Flutter',
    desc: '6 proyek live dan open-source mulai dari marketplace bahan ajar, SPMB sekolah, hingga aplikasi belajar offline-first.',
    href: '#projects',
    icon: (
      <svg width="20" height="20" viewBox="0 0 12 12" className="pixelated" aria-hidden="true">
        <rect x="1" y="2" width="10" height="7" fill="#1D4ED8" />
        <rect x="2" y="3" width="8" height="5" fill="#93C5FD" />
        <rect x="3" y="4" width="2" height="1" fill="#1E3A8A" />
        <rect x="3" y="6" width="4" height="1" fill="#1E3A8A" />
        <rect x="4" y="9" width="4" height="1" fill="#111827" />
        <rect x="3" y="10" width="6" height="1" fill="#111827" />
      </svg>
    ),
  },
  {
    id: 'diskominfo',
    title: 'Diskominfo Purwakarta',
    meta: 'Application Developer Intern (PKL)',
    desc: 'Membangun direktori subdomain resmi purwakartakab.go.id, katalog layanan publik, dan platform literasi DigiSafe.',
    href: '#sertifikasi',
    icon: (
      <svg width="20" height="20" viewBox="0 0 12 12" className="pixelated" aria-hidden="true">
        <rect x="5" y="1" width="2" height="1" fill="#0284C7" />
        <rect x="3" y="2" width="6" height="1" fill="#0284C7" />
        <rect x="2" y="3" width="8" height="1" fill="#111827" />
        <rect x="2" y="4" width="2" height="5" fill="#38BDF8" />
        <rect x="5" y="4" width="2" height="5" fill="#38BDF8" />
        <rect x="8" y="4" width="2" height="5" fill="#38BDF8" />
        <rect x="1" y="9" width="10" height="2" fill="#111827" />
      </svg>
    ),
  },
  {
    id: 'iot',
    title: 'IoT & Raspberry Pi',
    meta: 'Embedded Linux & Tinkering',
    desc: 'Eksperimen hardware Raspberry Pi, otomasi lokal, jaringan, serta penguatan keamanan siber pada aplikasi web.',
    href: '#about',
    icon: (
      <svg width="20" height="20" viewBox="0 0 12 12" className="pixelated" aria-hidden="true">
        <rect x="2" y="2" width="8" height="8" fill="#15803D" />
        <rect x="3" y="1" width="1" height="1" fill="#F59E0B" />
        <rect x="5" y="1" width="1" height="1" fill="#F59E0B" />
        <rect x="7" y="1" width="1" height="1" fill="#F59E0B" />
        <rect x="4" y="4" width="4" height="4" fill="#111827" />
        <rect x="5" y="5" width="2" height="2" fill="#94A3B8" />
        <rect x="8" y="8" width="1" height="1" fill="#EF4444" />
        <rect x="3" y="8" width="1" height="1" fill="#4ADE80" />
      </svg>
    ),
  },
  {
    id: 'toefl',
    title: 'TOEFL 557 & Kepemimpinan',
    meta: 'Central Course · SMKN 2 Purwakarta',
    desc: 'Skor prediksi TOEFL 557, Juara Umum Arjuna & LOGICFEST, Sekretaris Umum OSIS, dan Ketua Garuda Penegak.',
    href: '#progression',
    icon: (
      <svg width="20" height="20" viewBox="0 0 12 12" className="pixelated" aria-hidden="true">
        <rect x="3" y="1" width="6" height="5" fill="#F59E0B" />
        <rect x="2" y="2" width="1" height="3" fill="#D97706" />
        <rect x="9" y="2" width="1" height="3" fill="#D97706" />
        <rect x="4" y="2" width="2" height="2" fill="#FEF08A" />
        <rect x="5" y="6" width="2" height="3" fill="#D97706" />
        <rect x="3" y="9" width="6" height="2" fill="#111827" />
      </svg>
    ),
  },
]

function hillHeightAt(u, rows) {
  // Asymmetric rolling green hill curving up from left brook to a sunlit right-side crest
  const primary = Math.exp(-Math.pow((u - 0.74) / 0.44, 2)) * 0.45
  const gentleSlope = Math.exp(-Math.pow((u - 0.45) / 0.36, 2)) * 0.14
  const undulation = Math.sin(u * 13) * 0.012
  return Math.floor(rows * (0.94 - primary - gentleSlope - undulation))
}

function farHillHeightAt(u, rows) {
  const leftRidge = Math.exp(-Math.pow((u - 0.08) / 0.25, 2)) * 0.24
  const dip = Math.sin(u * 18) * 0.014
  return Math.floor(rows * (0.76 - leftRidge - dip))
}

export default function Hero() {
  const [skyMode, setSkyMode] = useState('day')
  const [isPaused, setIsPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const modeRef = useRef(skyMode)
  const pausedRef = useRef(isPaused)
  const petalsRef = useRef([])

  useEffect(() => {
    modeRef.current = skyMode
  }, [skyMode])

  useEffect(() => {
    pausedRef.current = isPaused
  }, [isPaused])

  // Real-time crisp square-pixel Aseprite-style meadow renderer
  useEffect(() => {
    const canvas = canvasRef.current
    const container = stageRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let cols = 160
    let rows = 84
    let pxSize = 8
    let rafId = 0
    let tick = 0
    let lastDraw = 0

    // Static seeded clouds & meadow flowers
    const clouds = [
      { x: 0.06, y: 0.14, r: 0.19, speed: 0.00018, puffs: 7 },
      { x: 0.22, y: 0.36, r: 0.23, speed: 0.00014, puffs: 8 },
      { x: 0.56, y: 0.12, r: 0.12, speed: 0.00024, puffs: 5 },
      { x: 0.84, y: 0.22, r: 0.16, speed: 0.00016, puffs: 6 },
      { x: 0.94, y: 0.44, r: 0.14, speed: 0.0002, puffs: 5 },
    ]

    const stars = Array.from({ length: 42 }, (_, i) => ({
      u: ((i * 73 + 17) % 100) / 100,
      v: ((i * 41 + 9) % 52) / 100,
      phase: i * 0.7,
    }))

    const flowers = Array.from({ length: 34 }, (_, i) => ({
      u: 0.18 + ((i * 29) % 78) / 100,
      depth: 0.1 + ((i * 19) % 62) / 100,
      colorIdx: i % 3,
      phase: i * 0.5,
    }))

    const birds = [
      { u: 0.28, v: 0.18, speed: 0.00065, offset: 0 },
      { u: 0.33, v: 0.22, speed: 0.0006, offset: 1.7 },
      { u: 0.62, v: 0.14, speed: 0.00052, offset: 3.1 },
    ]

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const w = Math.max(320, Math.floor(rect.width))
      const h = Math.max(360, Math.floor(rect.height))
      pxSize = w < 520 ? 6 : w < 960 ? 7 : 8
      cols = Math.ceil(w / pxSize)
      rows = Math.ceil(h / pxSize)
      canvas.width = cols
      canvas.height = rows
      ctx.imageSmoothingEnabled = false
    }

    const drawPixel = (x, y, color) => {
      const ix = Math.floor(x)
      const iy = Math.floor(y)
      if (ix < 0 || ix >= cols || iy < 0 || iy >= rows) return
      ctx.fillStyle = color
      ctx.fillRect(ix, iy, 1, 1)
    }

    const drawCloudPuff = (cx, cy, rad, pal) => {
      const r2 = rad * rad
      const minX = Math.floor(cx - rad)
      const maxX = Math.ceil(cx + rad)
      const minY = Math.floor(cy - rad * 0.78)
      const maxY = Math.ceil(cy + rad * 0.62)

      for (let y = minY; y <= maxY; y++) {
        if (y < 0 || y >= rows) continue
        for (let x = minX; x <= maxX; x++) {
          if (x < 0 || x >= cols) continue
          const dx = x - cx
          const dy = (y - cy) * 1.28
          const d2 = dx * dx + dy * dy
          if (d2 <= r2) {
            const relY = (y - minY) / Math.max(1, maxY - minY)
            if (relY > 0.76) {
              ctx.fillStyle = (x + y) % 2 === 0 ? pal.cloudSh : pal.cloudMid
            } else if (relY > 0.42) {
              ctx.fillStyle = pal.cloudMid
            } else {
              ctx.fillStyle = pal.cloudHi
            }
            ctx.fillRect(x, y, 1, 1)
          }
        }
      }
    }

    const renderScene = (t) => {
      const mode = modeRef.current
      const pal = SKY_PALETTES[mode] || SKY_PALETTES.day

      // 1. Banded pixel sky with 2x2 ordered dithering between bands
      const bandCount = pal.sky.length
      for (let y = 0; y < rows; y++) {
        const ny = (y / rows) * (bandCount - 1)
        const idx = Math.min(bandCount - 2, Math.floor(ny))
        const frac = ny - idx
        const c1 = pal.sky[idx]
        const c2 = pal.sky[idx + 1]

        if (frac < 0.72) {
          ctx.fillStyle = c1
          ctx.fillRect(0, y, cols, 1)
        } else {
          for (let x = 0; x < cols; x++) {
            const useNext = (x + y) % 2 === 0
            ctx.fillStyle = useNext ? c2 : c1
            ctx.fillRect(x, y, 1, 1)
          }
        }
      }

      // 2. Celestial accent (Sunset sun glow or Night stars + pixel crescent moon)
      if (mode === 'sunset') {
        const sx = Math.floor(cols * 0.24)
        const sy = Math.floor(rows * 0.48)
        for (let y = sy - 9; y <= sy + 9; y++) {
          for (let x = sx - 9; x <= sx + 9; x++) {
            const d = Math.hypot(x - sx, y - sy)
            if (d <= 6.5) drawPixel(x, y, '#FFFBEB')
            else if (d <= 8.5 && (x + y) % 2 === 0) drawPixel(x, y, '#FDE68A')
          }
        }
      } else if (mode === 'night') {
        stars.forEach((s) => {
          const twinkle = Math.sin(t * 0.06 + s.phase)
          const sx = Math.floor(s.u * cols)
          const sy = Math.floor(s.v * rows)
          drawPixel(sx, sy, twinkle > 0.35 ? '#FFFFFF' : '#93C5FD')
          if (twinkle > 0.85) {
            drawPixel(sx - 1, sy, '#38BDF8')
            drawPixel(sx + 1, sy, '#38BDF8')
          }
        })

        // Crisp pixel crescent moon
        const mx = Math.floor(cols * 0.16)
        const my = Math.floor(rows * 0.2)
        for (let y = my - 7; y <= my + 7; y++) {
          for (let x = mx - 7; x <= mx + 7; x++) {
            const dMain = Math.hypot(x - mx, y - my)
            const dCut = Math.hypot(x - (mx + 3.2), y - (my - 1.2))
            if (dMain <= 6.2 && dCut > 5.2) {
              drawPixel(x, y, dMain < 4.5 ? '#FEF9C3' : '#FDE68A')
            }
          }
        }
      }

      // 3. Billowing pixel clouds drifting slowly across the sky
      clouds.forEach((cl, idx) => {
        const drift = (cl.x + t * cl.speed) % 1.32 - 0.16
        const baseX = drift * cols
        const baseY = cl.y * rows
        const baseR = cl.r * Math.min(cols * 0.65, rows * 1.15)
        for (let p = 0; p < cl.puffs; p++) {
          const ox = (p - cl.puffs * 0.45) * baseR * 0.42
          const oy = Math.sin(p * 1.35 + idx) * baseR * 0.22
          const pr = baseR * (0.55 + (p % 3) * 0.18)
          drawCloudPuff(baseX + ox, baseY + oy, pr, pal)
        }
      })

      // 4. Distant left green meadow ridge behind the sparkling brook
      for (let x = 0; x < Math.floor(cols * 0.46); x++) {
        const u = x / cols
        const topY = farHillHeightAt(u, rows)
        for (let y = topY; y < rows; y++) {
          const d = y - topY
          const color = d < 2 ? pal.farHillLight : pal.farHill
          ctx.fillStyle = color
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 5. Sparkling animated blue pixel river winding on the left side
      const riverStartY = Math.floor(rows * 0.67)
      for (let y = riverStartY; y < rows; y++) {
        const progress = (y - riverStartY) / Math.max(1, rows - riverStartY)
        const riverRight = Math.floor(cols * (0.42 - progress * 0.12))
        for (let x = 0; x < riverRight; x++) {
          const wave = Math.sin(x * 0.35 + y * 0.7 - t * 0.12)
          const sparkle = Math.sin(x * 0.9 - y * 0.4 + t * 0.18)
          let col = pal.riverBase
          if (sparkle > 0.86) col = pal.riverSparkle
          else if (wave > 0.35) col = pal.riverLight
          else if (wave > -0.25) col = pal.riverMid
          ctx.fillStyle = col
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 6. Main sunlit pixel green rolling hill rising to right crest
      const crestX = Math.floor(cols * 0.74)
      const crestY = hillHeightAt(0.74, rows)

      for (let x = 0; x < cols; x++) {
        const u = x / cols
        const topY = hillHeightAt(u, rows)
        if (u < 0.08) continue

        // Grass blade silhouette tuft swaying gently in breeze
        const breeze = Math.round(Math.sin(t * 0.07 + x * 0.35))
        if ((x * 7) % 5 === 0) {
          drawPixel(x + (breeze > 0 ? 1 : 0), topY - 1, pal.hillTop)
        }
        if ((x * 11) % 9 === 0) {
          drawPixel(x, topY - 2, pal.hillTop)
        }

        for (let y = topY; y < rows; y++) {
          const dy = y - topY
          const patch = Math.sin(x * 0.22 + y * 0.18) + Math.cos(x * 0.11 - y * 0.27)
          let color = pal.hillMid
          if (dy <= 2 || (dy <= 5 && patch > 0.55)) {
            color = pal.hillTop
          } else if (dy > 14 && patch < -0.35) {
            color = pal.hillDark
          } else if (dy > 7 && patch < 0.1) {
            color = pal.hillDeep
          }
          ctx.fillStyle = color
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 7. Tiny swaying pixel wildflowers scattered on sunlit slope
      flowers.forEach((f) => {
        const fx = Math.floor(f.u * cols)
        const hTop = hillHeightAt(f.u, rows)
        const fy = Math.floor(hTop + 3 + f.depth * (rows - hTop - 6))
        if (fy < rows - 2) {
          const nod = Math.sin(t * 0.06 + f.phase) > 0.5 ? 1 : 0
          drawPixel(fx + nod, fy, pal.flowers[f.colorIdx])
        }
      })

      // 8. Dark foreground pixel grass silhouette on bottom-right corner (exact Reference Image 2 depth)
      for (let x = Math.floor(cols * 0.62); x < cols; x++) {
        const u = (x - cols * 0.62) / (cols * 0.38)
        const fgTop = Math.floor(rows - u * rows * 0.28 - Math.sin(x * 0.45) * 2.2)
        if ((x * 5) % 3 === 0) {
          drawPixel(x, fgTop - 1, pal.foreMid)
        }
        if ((x * 9) % 7 === 0) {
          drawPixel(x, fgTop - 2, pal.foreDark)
        }
        for (let y = fgTop; y < rows; y++) {
          ctx.fillStyle = y - fgTop < 2 ? pal.foreMid : pal.foreDark
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 9. Pixel Flagpole planted proudly on the hill crest (connects to waving cobalt flag banner)
      const poleH = Math.max(16, Math.floor(rows * 0.3))
      const poleTopY = Math.max(8, crestY - poleH)
      for (let y = poleTopY; y <= crestY + 2; y++) {
        drawPixel(crestX, y, pal.poleColor)
        drawPixel(crestX + 1, y, pal.poleHi)
      }
      // Gold pixel finial cap atop flagpole
      drawPixel(crestX, poleTopY - 1, '#FBBF24')
      drawPixel(crestX + 1, poleTopY - 1, '#FDE68A')

      // 10. Animated pixel birds (day/sunset) or drifting fireflies (night)
      if (mode === 'night') {
        for (let i = 0; i < 8; i++) {
          const fu = (0.15 + i * 0.11 + Math.sin(t * 0.02 + i * 1.9) * 0.04) % 0.92
          const fh = hillHeightAt(fu, rows)
          const fy = fh - 2 - Math.abs(Math.sin(t * 0.045 + i)) * 8
          const glow = Math.sin(t * 0.12 + i * 2.1) > 0
          drawPixel(fu * cols, fy, glow ? '#FEF08A' : '#A3E635')
        }
      } else {
        birds.forEach((b) => {
          const bx = Math.floor(((b.u + t * b.speed) % 1.15 - 0.08) * cols)
          const by = Math.floor(b.v * rows + Math.sin(t * 0.08 + b.offset) * 1.5)
          const wingUp = Math.sin(t * 0.24 + b.offset) > 0
          drawPixel(bx, by, pal.birdColor)
          drawPixel(bx - 1, wingUp ? by - 1 : by, pal.birdColor)
          drawPixel(bx + 1, wingUp ? by - 1 : by, pal.birdColor)
        })
      }

      // 11. Interactive click petals/sparkles burst
      const nextPetals = []
      for (let i = 0; i < petalsRef.current.length; i++) {
        const pt = petalsRef.current[i]
        pt.x += pt.vx
        pt.y += pt.vy
        pt.vy += 0.06
        pt.life -= 1
        if (pt.life > 0) {
          drawPixel(pt.x, pt.y, pt.color)
          nextPetals.push(pt)
        }
      }
      petalsRef.current = nextPetals
    }

    resize()
    renderScene(0)

    const onResize = () => {
      resize()
      renderScene(tick)
    }
    window.addEventListener('resize', onResize)

    if (prefersReducedMotion) {
      return () => window.removeEventListener('resize', onResize)
    }

    const loop = (now) => {
      // Crisp retro 15-20 fps cadence feels authentically hand-animated and saves battery
      if (!pausedRef.current && now - lastDraw >= 62) {
        tick += 1
        renderScene(tick)
        lastDraw = now
      } else if (pausedRef.current && petalsRef.current.length > 0 && now - lastDraw >= 62) {
        renderScene(tick)
        lastDraw = now
      }
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
    }
  }, [prefersReducedMotion])

  // Redraw immediately when skyMode changes while paused or reduced-motion
  useEffect(() => {
    modeRef.current = skyMode
    // Trigger one frame burst so paused/reduced motion reflects new palette right away
    petalsRef.current.push({ x: -10, y: -10, vx: 0, vy: 0, life: 1, color: '#FFFFFF' })
  }, [skyMode])

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const gx = ((e.clientX - rect.left) / rect.width) * canvas.width
    const gy = ((e.clientY - rect.top) / rect.height) * canvas.height
    const colors = ['#FFFBEB', '#7DD3FC', '#FEF08A', '#86EFAC', '#FDBA74']
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12 + (i % 2) * 0.25
      const speed = 0.45 + (i % 3) * 0.3
      petalsRef.current.push({
        x: gx,
        y: gy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.55,
        life: 16 + (i % 6) * 3,
        color: colors[i % colors.length],
      })
    }
  }

  return (
    <section
      aria-label="Beranda Razief Afkar Rusli"
      className="relative w-full max-w-full flex flex-col bg-[#FAF9F5] overflow-x-clip"
    >
      {/* =====================================================================
          TOP PIXEL-ART MEADOW CANVAS STAGE (Reference Image 2 + MP4 #2)
         ===================================================================== */}
      <div
        ref={stageRef}
        className="relative w-full min-h-[470px] sm:min-h-[520px] lg:min-h-[560px] xl:min-h-[600px] border-b-2 border-[#111827] overflow-hidden select-none"
      >
        {/* Crisp Nearest-Neighbor Pixel World Canvas */}
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pixelated cursor-crosshair block"
        />

        {/* Centered-Right Waving Cobalt Banner & Real Editorial CTAs */}
        <div className="relative z-20 max-w-7xl mx-auto h-full min-h-[470px] sm:min-h-[520px] lg:min-h-[560px] xl:min-h-[600px] px-4 sm:px-6 md:px-12 lg:px-20 pt-8 sm:pt-12 pb-16 sm:pb-14 flex flex-col justify-between pointer-events-none">
          {/* Waving Cobalt Flag Banner (Main Focal Point) */}
          <div className="flex flex-col items-start sm:items-end lg:pr-[16%] xl:pr-[20%] mt-2 sm:mt-5">
            <div className="relative max-w-full sm:max-w-[540px] lg:max-w-[580px] pointer-events-auto">
              {/* Pixel flag mount rings linking flag edge to canvas flagpole */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col justify-between py-2.5 absolute -right-2.5 top-0 bottom-0 z-10"
              >
                <span className="w-3 h-2 bg-[#111827]" />
                <span className="w-3 h-2 bg-[#111827]" />
                <span className="w-3 h-2 bg-[#111827]" />
              </div>

              {/* Rippling Cobalt Flag Cloth */}
              <div
                style={{
                  animationPlayState: isPaused || prefersReducedMotion ? 'paused' : 'running',
                }}
                className="animate-flag-ripple relative px-5 sm:px-8 py-4 sm:py-5 border-2 border-[#0F172A] shadow-[6px_6px_0px_rgba(15,23,42,0.38)]"
              >
                {/* Pixel fabric top/bottom stitch highlights */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 top-1 h-px bg-white/30"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 bottom-1 h-px bg-black/25"
                />

                <h1 className="font-['Playfair_Display'] text-[1.65rem] xs:text-[2rem] sm:text-[2.45rem] md:text-[2.8rem] font-bold text-white leading-[1.12] tracking-[-0.02em] sm:text-right drop-shadow-[0_2px_0_rgba(15,23,42,0.5)]">
                  Software Developer
                  <span className="block text-[1.2rem] xs:text-[1.45rem] sm:text-[1.75rem] md:text-[2rem] font-normal italic text-sky-100 mt-0.5">
                    Web, Mobile &amp; Raspberry Pi IoT
                  </span>
                </h1>
              </div>

              {/* High-Contrast Identity Strip + Primary CTAs directly under flag */}
              <div className="mt-4 flex flex-col sm:items-end gap-3">
                <p className="inline-block bg-[#FAF9F5]/95 border-2 border-[#111827] shadow-[3px_3px_0px_#111827] px-3.5 py-2 text-xs sm:text-[13.5px] text-[#111827] font-medium leading-relaxed sm:text-right max-w-md">
                  Razief Afkar Rusli, pelajar RPL SMKN 2 Purwakarta &amp; Application Developer
                  Intern (PKL) Diskominfo Purwakarta.
                </p>

                <div className="flex flex-wrap items-center sm:justify-end gap-2.5">
                  <a
                    href="#projects"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#111827] text-white text-xs sm:text-sm font-semibold hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2"
                  >
                    <span>Lihat 6 Proyek</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="/CV-Razief-Afkar-Rusli.pdf"
                    download="CV-Razief-Afkar-Rusli.pdf"
                    className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#FAF9F5] text-[#111827] text-xs sm:text-sm font-semibold hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Pixel World Controls (Sky Cycle + Motion Pause R-39) */}
          <div className="flex flex-wrap items-end justify-between gap-3 pt-6">
            <div className="pointer-events-auto inline-flex items-center gap-2 bg-[#111827]/80 text-white border border-white/25 px-3 py-1.5 text-[10.5px] sm:text-xs font-mono">
              <span className="w-2 h-2 bg-[#8BC93F] flex-none" aria-hidden="true" />
              <span>Kanvas pixel interaktif · Klik padang rumput untuk efek kelopak</span>
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5 bg-[#FAF9F5]/95 border-2 border-[#111827] shadow-[3px_3px_0px_#111827] p-1">
              <div role="group" aria-label="Pilih waktu langit" className="flex items-center gap-1">
                {SKY_MODES.map((m) => {
                  const Icon = m.icon
                  const active = skyMode === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSkyMode(m.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1 text-[11px] font-pixel transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        active
                          ? 'bg-[#1D4ED8] text-white'
                          : 'text-[#111827] hover:bg-neutral-200/80'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden xs:inline">{m.label}</span>
                    </button>
                  )
                })}
              </div>

              <span className="w-px h-5 bg-[#111827]/20 mx-0.5" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={isPaused ? 'Lanjutkan animasi pixel' : 'Jeda animasi pixel'}
                title={isPaused ? 'Lanjutkan animasi' : 'Jeda animasi'}
                className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] text-[#111827] hover:bg-neutral-200/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          4-COLUMN VERIFIED EDITORIAL STRIP DIRECTLY BELOW MEADOW (Ref Image 2)
         ===================================================================== */}
      <div className="w-full bg-white border-b-2 border-[#111827]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#111827]/10">
            {HERO_HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="group flex flex-col justify-between py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 hover:bg-[#FAF9F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
              >
                <p className="font-['Inter'] text-xs sm:text-[13px] text-neutral-700 leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-[#FAF9F5] border-2 border-[#111827] flex items-center justify-center flex-none group-hover:bg-[#FEF08A] transition-colors">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="font-['Inter'] text-xs sm:text-[13px] font-bold text-[#111827] block truncate group-hover:text-[#1D4ED8] transition-colors">
                      {item.title}
                    </span>
                    <span className="font-mono text-[10.5px] text-neutral-600 block truncate">
                      {item.meta}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
