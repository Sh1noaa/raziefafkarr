import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { Download, Sun, Sunset, Moon, Pause, Play, ChevronDown } from 'lucide-react'

const SKY_MODES = [
  { id: 'day', label: 'PAGI', icon: Sun },
  { id: 'sunset', label: 'SENJA', icon: Sunset },
  { id: 'night', label: 'MALAM', icon: Moon },
]

const ROLE_LINES = [
  'FULL-STACK WEB & MOBILE',
  'DISKOMINFO PURWAKARTA PKL',
  'RASPBERRY PI IOT LAB',
  'SMKN 2 PURWAKARTA · RPL',
]

// Verified real facts styled in WorkOS-inspired big spaced pixel numerals
const HERO_STATS = [
  { value: '06', label: 'PROYEK' },
  { value: '557', label: 'TOEFL' },
  { value: '05', label: 'MANDAT' },
  { value: '2026', label: 'PKL' },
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
  },
}

function hillHeightAt(u, rows) {
  const primary = Math.exp(-Math.pow((u - 0.74) / 0.44, 2)) * 0.36
  const gentleSlope = Math.exp(-Math.pow((u - 0.42) / 0.38, 2)) * 0.13
  const undulation = Math.sin(u * 13) * 0.011
  return Math.floor(rows * (0.9 - primary - gentleSlope - undulation))
}

function farHillHeightAt(u, rows) {
  const leftRidge = Math.exp(-Math.pow((u - 0.08) / 0.25, 2)) * 0.2
  const dip = Math.sin(u * 18) * 0.012
  return Math.floor(rows * (0.76 - leftRidge - dip))
}

// Compact floating 16-bit Pixel Avatar Sprite tucked playfully above the centered WorkOS-style dialogue strip
function PixelHeroMiniSprite() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 24 24"
      className="pixelated select-none animate-pixel-hop drop-shadow-[3px_3px_0px_rgba(15,23,42,0.45)]"
      aria-hidden="true"
    >
      {/* Hair */}
      <rect x="7" y="2" width="10" height="3" fill="#111827" />
      <rect x="6" y="4" width="12" height="3" fill="#1E293B" />
      {/* Face */}
      <rect x="7" y="7" width="10" height="6" fill="#FDE4C8" />
      <rect x="9" y="9" width="1.5" height="1.5" fill="#111827" />
      <rect x="13.5" y="9" width="1.5" height="1.5" fill="#111827" />
      <rect x="11" y="11" width="2" height="1" fill="#B45309" />
      {/* Jacket & Glowing Laptop */}
      <rect x="6" y="13" width="12" height="6" fill="#1D4ED8" />
      <rect x="8" y="15" width="8" height="4" fill="#0F172A" />
      <rect x="9" y="16" width="6" height="2" fill="#38BDF8" />
      {/* Sneakers */}
      <rect x="7" y="19" width="4" height="3" fill="#E0532C" />
      <rect x="13" y="19" width="4" height="3" fill="#E0532C" />
    </svg>
  )
}

export default function Hero({ onOpenContact }) {
  const [skyMode, setSkyMode] = useState('day')
  const [isPaused, setIsPaused] = useState(false)
  const [roleIdx, setRoleIdx] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const modeRef = useRef(skyMode)
  const pausedRef = useRef(isPaused)
  const petalsRef = useRef([])

  // Multi-layer scroll parallax choreography
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 })
  const bgY = useTransform(smoothScroll, [0, 1], [0, 64])
  const bgScale = useTransform(smoothScroll, [0, 1], [1, 1.05])
  const titleY = useTransform(smoothScroll, [0, 1], [0, -72])
  const statsY = useTransform(smoothScroll, [0, 1], [0, -40])
  const ctaY = useTransform(smoothScroll, [0, 1], [0, -18])
  const heroOpacity = useTransform(smoothScroll, [0, 0.9], [1, 0.25])

  useEffect(() => {
    modeRef.current = skyMode
    petalsRef.current.push({ x: -10, y: -10, vx: 0, vy: 0, life: 1, color: '#FFFFFF' })
  }, [skyMode])

  useEffect(() => {
    pausedRef.current = isPaused
  }, [isPaused])

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined
    const id = setInterval(() => setRoleIdx((prev) => (prev + 1) % ROLE_LINES.length), 2800)
    return () => clearInterval(id)
  }, [prefersReducedMotion, isPaused])

  // Real-time crisp square-pixel meadow background + seamless dithered fade into #FAF9F5 at very bottom
  useEffect(() => {
    const canvas = canvasRef.current
    const container = stageRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let cols = 160
    let rows = 96
    let pxSize = 8
    let rafId = 0
    let tick = 0
    let lastDraw = 0

    const clouds = [
      { x: 0.06, y: 0.14, r: 0.18, speed: 0.00018, puffs: 7 },
      { x: 0.24, y: 0.32, r: 0.2, speed: 0.00014, puffs: 7 },
      { x: 0.56, y: 0.11, r: 0.12, speed: 0.00024, puffs: 5 },
      { x: 0.84, y: 0.21, r: 0.15, speed: 0.00016, puffs: 6 },
      { x: 0.93, y: 0.4, r: 0.13, speed: 0.0002, puffs: 5 },
    ]

    const stars = Array.from({ length: 48 }, (_, i) => ({
      u: ((i * 73 + 17) % 100) / 100,
      v: ((i * 41 + 9) % 52) / 100,
      phase: i * 0.7,
    }))

    const flowers = Array.from({ length: 34 }, (_, i) => ({
      u: 0.18 + ((i * 29) % 78) / 100,
      depth: 0.1 + ((i * 19) % 52) / 100,
      colorIdx: i % 3,
      phase: i * 0.5,
    }))

    const birds = [
      { u: 0.26, v: 0.16, speed: 0.00062, offset: 0 },
      { u: 0.31, v: 0.2, speed: 0.00058, offset: 1.7 },
      { u: 0.64, v: 0.13, speed: 0.0005, offset: 3.1 },
    ]

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const w = Math.max(320, Math.floor(rect.width))
      const h = Math.max(580, Math.floor(rect.height))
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
          if (dx * dx + dy * dy <= r2) {
            const relY = (y - minY) / Math.max(1, maxY - minY)
            if (relY > 0.76) ctx.fillStyle = (x + y) % 2 === 0 ? pal.cloudSh : pal.cloudMid
            else if (relY > 0.42) ctx.fillStyle = pal.cloudMid
            else ctx.fillStyle = pal.cloudHi
            ctx.fillRect(x, y, 1, 1)
          }
        }
      }
    }

    const renderScene = (t) => {
      const mode = modeRef.current
      const pal = SKY_PALETTES[mode] || SKY_PALETTES.day

      // 1. Dithered banded sky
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
            ctx.fillStyle = (x + y) % 2 === 0 ? c2 : c1
            ctx.fillRect(x, y, 1, 1)
          }
        }
      }

      // 2. Celestial details
      if (mode === 'sunset') {
        const sx = Math.floor(cols * 0.2)
        const sy = Math.floor(rows * 0.4)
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
        const mx = Math.floor(cols * 0.78)
        const my = Math.floor(rows * 0.16)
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

      // 3. Clouds
      clouds.forEach((cl, idx) => {
        const drift = ((cl.x + t * cl.speed) % 1.32) - 0.16
        const baseX = drift * cols
        const baseY = cl.y * rows
        const baseR = cl.r * Math.min(cols * 0.62, rows * 1.05)
        for (let p = 0; p < cl.puffs; p++) {
          const ox = (p - cl.puffs * 0.45) * baseR * 0.42
          const oy = Math.sin(p * 1.35 + idx) * baseR * 0.22
          const pr = baseR * (0.55 + (p % 3) * 0.18)
          drawCloudPuff(baseX + ox, baseY + oy, pr, pal)
        }
      })

      // 4. Distant left ridge
      for (let x = 0; x < Math.floor(cols * 0.46); x++) {
        const u = x / cols
        const topY = farHillHeightAt(u, rows)
        for (let y = topY; y < rows; y++) {
          ctx.fillStyle = y - topY < 2 ? pal.farHillLight : pal.farHill
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 5. Sparkling animated blue pixel brook
      const riverStartY = Math.floor(rows * 0.7)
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

      // 6. Sunlit rolling green meadow hill
      for (let x = 0; x < cols; x++) {
        const u = x / cols
        const topY = hillHeightAt(u, rows)
        if (u < 0.08) continue

        const breeze = Math.round(Math.sin(t * 0.07 + x * 0.35))
        if ((x * 7) % 5 === 0) drawPixel(x + (breeze > 0 ? 1 : 0), topY - 1, pal.hillTop)
        if ((x * 11) % 9 === 0) drawPixel(x, topY - 2, pal.hillTop)

        for (let y = topY; y < rows; y++) {
          const dy = y - topY
          const patch = Math.sin(x * 0.22 + y * 0.18) + Math.cos(x * 0.11 - y * 0.27)
          let color = pal.hillMid
          if (dy <= 2 || (dy <= 5 && patch > 0.55)) color = pal.hillTop
          else if (dy > 14 && patch < -0.35) color = pal.hillDark
          else if (dy > 7 && patch < 0.1) color = pal.hillDeep
          ctx.fillStyle = color
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 7. Wildflowers
      flowers.forEach((f) => {
        const fx = Math.floor(f.u * cols)
        const hTop = hillHeightAt(f.u, rows)
        const fy = Math.floor(hTop + 3 + f.depth * (rows - hTop - 10))
        if (fy < rows - 7) {
          const nod = Math.sin(t * 0.06 + f.phase) > 0.5 ? 1 : 0
          drawPixel(fx + nod, fy, pal.flowers[f.colorIdx])
        }
      })

      // 8. Dark grass foreground silhouette
      for (let x = Math.floor(cols * 0.64); x < cols; x++) {
        const u = (x - cols * 0.64) / (cols * 0.36)
        const fgTop = Math.floor(rows - u * rows * 0.22 - Math.sin(x * 0.45) * 2)
        if ((x * 5) % 3 === 0) drawPixel(x, fgTop - 1, pal.foreMid)
        for (let y = fgTop; y < rows; y++) {
          ctx.fillStyle = y - fgTop < 2 ? pal.foreMid : pal.foreDark
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 9. Birds / fireflies
      if (mode === 'night') {
        for (let i = 0; i < 9; i++) {
          const fu = (0.14 + i * 0.1 + Math.sin(t * 0.02 + i * 1.9) * 0.04) % 0.92
          const fh = hillHeightAt(fu, rows)
          const fy = fh - 2 - Math.abs(Math.sin(t * 0.045 + i)) * 9
          drawPixel(fu * cols, fy, Math.sin(t * 0.12 + i * 2.1) > 0 ? '#FEF08A' : '#A3E635')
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

      // 10. Interactive click petals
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

      // 11. BUILT-IN SEAMLESS PIXEL-DITHER BLEND AT BOTTOM EDGE INTO WORLD 02 (#FAF9F5)!
      const blendRows = 8
      const startBlendY = rows - blendRows
      for (let r = 0; r < blendRows; r++) {
        const y = startBlendY + r
        for (let x = 0; x < cols; x++) {
          let paintCream = false
          if (r === 0) paintCream = x % 8 === 0
          else if (r === 1) paintCream = x % 4 === 0
          else if (r === 2) paintCream = (x + 2) % 4 === 0 || x % 6 === 1
          else if (r === 3) paintCream = (x + r) % 2 === 0
          else if (r === 4) paintCream = (x + r) % 2 === 0 || x % 4 === 1
          else if (r === 5) paintCream = x % 4 !== 2
          else if (r === 6) paintCream = x % 8 !== 3
          else paintCream = true
          if (paintCream) {
            ctx.fillStyle = '#FAF9F5'
            ctx.fillRect(x, y, 1, 1)
          }
        }
      }
    }

    resize()
    renderScene(0)

    const onResize = () => {
      resize()
      renderScene(tick)
    }
    window.addEventListener('resize', onResize)

    if (prefersReducedMotion) return () => window.removeEventListener('resize', onResize)

    const loop = (now) => {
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

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const gx = ((e.clientX - rect.left) / rect.width) * canvas.width
    const gy = ((e.clientY - rect.top) / rect.height) * canvas.height
    const colors = ['#FFFBEB', '#7DD3FC', '#FEF08A', '#86EFAC', '#FDBA74']
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14 + (i % 2) * 0.2
      const speed = 0.45 + (i % 3) * 0.3
      petalsRef.current.push({
        x: gx,
        y: gy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.55,
        life: 18 + (i % 5) * 3,
        color: colors[i % colors.length],
      })
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Beranda Razief Afkar Rusli"
      className="relative w-full max-w-full bg-[#FAF9F5] overflow-hidden"
    >
      <div
        ref={stageRef}
        className="relative w-full min-h-[680px] sm:min-h-[760px] lg:min-h-[820px] flex flex-col justify-between overflow-hidden select-none"
      >
        {/* Parallax Pixel-Art Meadow Background Canvas (Blends seamlessly into #FAF9F5 at bottom!) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            aria-hidden="true"
            className="w-full h-full pixelated cursor-crosshair block"
          />
        </motion.div>

        {/* CENTERED, GENEROUS, BREATHABLE MONUMENTAL PROPORTIONS (Inspired by WorkOS Launch Week scale) */}
        <div className="relative z-20 max-w-5xl mx-auto w-full flex-1 px-4 sm:px-8 pt-14 sm:pt-20 pb-24 sm:pb-20 flex flex-col items-center justify-between text-center pointer-events-none">
          {/* Top Sky Focal Block: Emblem + Monumental Extruded Title + Role Ticker */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: titleY, opacity: heroOpacity }}
            className="flex flex-col items-center pointer-events-auto"
          >
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-pixel text-xs sm:text-sm text-white pixel-title-shadow tracking-widest mb-4"
            >
              RAZIEF.DEV · PURWAKARTA
            </motion.span>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.08 }}
              className="font-arcade text-[1.75rem] xs:text-[2.3rem] sm:text-[3.2rem] md:text-[3.85rem] text-white leading-[1.28] pixel-title-shadow tracking-tight"
            >
              RAZIEF AFKAR
              <span className="block text-[#FEF08A] mt-2">DEVELOPER</span>
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-[#111827]/85 border-2 border-white/30 text-white font-pixel text-[10.5px] sm:text-xs"
            >
              <span className="text-[#4ADE80] animate-cursor-blink" aria-hidden="true">▶</span>
              <span>{ROLE_LINES[roleIdx]}</span>
            </motion.div>
          </motion.div>

          {/* Middle Spacious Big-Numeral Stat Row (WorkOS-style wide airy numerals, ZERO cluttered cards!) */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: statsY, opacity: heroOpacity }}
            className="my-10 sm:my-12 w-full max-w-2xl pointer-events-auto"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
              {HERO_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 280,
                    damping: 20,
                    delay: 0.24 + idx * 0.08,
                  }}
                  className="flex flex-col items-center"
                >
                  <span className="font-arcade text-2xl xs:text-3xl sm:text-4xl text-white pixel-title-shadow tabular-nums">
                    {stat.value}
                  </span>
                  <span className="mt-2 font-pixel text-[10px] sm:text-[11px] text-[#FEF08A] pixel-title-shadow tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Lower Center Block: Cute Pixel Sprite + Airy Centered Dialogue Pill + Generous CTAs */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: ctaY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5 w-full max-w-xl pointer-events-auto"
          >
            <div className="flex flex-col items-center">
              <PixelHeroMiniSprite />
              <div className="mt-1 flex items-center gap-3 w-full">
                <span className="hidden sm:inline font-pixel text-xs text-[#111827] bg-white/90 px-2 py-1 border-2 border-[#111827]" aria-hidden="true">
                  ◁
                </span>
                <p className="flex-1 bg-[#FAF9F5] border-[3px] border-[#111827] shadow-[4px_4px_0px_#111827] px-5 py-3 text-xs sm:text-sm font-medium text-[#111827] leading-relaxed">
                  Pelajar RPL <strong>SMKN 2 Purwakarta</strong> &amp; Intern{' '}
                  <strong>Diskominfo Purwakarta</strong>. Membangun web full-stack, mobile Flutter,
                  dan eksperimen Raspberry Pi IoT.
                </p>
                <span className="hidden sm:inline font-pixel text-xs text-[#111827] bg-white/90 px-2 py-1 border-2 border-[#111827]" aria-hidden="true">
                  ▷
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="pixel-btn inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#1D4ED8] text-white font-pixel text-xs hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
              >
                <span className="animate-cursor-blink" aria-hidden="true">▶</span>
                <span>LIHAT PROYEK</span>
              </a>

              <a
                href="/CV-Razief-Afkar-Rusli.pdf"
                download="CV-Razief-Afkar-Rusli.pdf"
                className="pixel-btn inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#FEF08A] text-[#111827] font-pixel text-xs hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>UNDUH CV</span>
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="pixel-btn inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#111827] text-white font-pixel text-xs hover:bg-[#E0532C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>HUBUNGI</span>
              </button>
            </div>

            {/* Sky Controls + Scroll Cue tucked cleanly with spacious clearance above mobile QuickDock */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-1 bg-[#FAF9F5] border-[3px] border-[#111827] shadow-[3px_3px_0px_#111827] p-1">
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
                        className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 font-pixel text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          active
                            ? 'bg-[#1D4ED8] text-white'
                            : 'text-[#111827] hover:bg-[#FEF08A]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{m.label}</span>
                      </button>
                    )
                  })}
                </div>

                <span className="w-0.5 h-5 bg-[#111827]/25 mx-0.5" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-pressed={isPaused}
                  aria-label={isPaused ? 'Lanjutkan animasi pixel' : 'Jeda animasi pixel'}
                  className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] text-[#111827] hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  {isPaused ? (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href="#pond"
                aria-label="Gulir ke Kolam Koi"
                className="pixel-btn inline-flex items-center justify-center w-11 h-11 bg-[#FAF9F5] text-[#111827] hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <ChevronDown className="w-4 h-4 animate-pixel-bob" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
