import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { Download, Sun, Sunset, Moon, Pause, Play, ChevronDown } from 'lucide-react'

const SKY_MODES = [
  { id: 'day', label: 'PAGI', icon: Sun },
  { id: 'sunset', label: 'SENJA', icon: Sunset },
  { id: 'night', label: 'MALAM', icon: Moon },
]

const ROLE_LINES = [
  'FULL-STACK WEB & MOBILE DEV',
  'DISKOMINFO PURWAKARTA PKL',
  'RASPBERRY PI IOT ENTHUSIAST',
  'SMKN 2 PURWAKARTA · RPL',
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

// Handcrafted 16-bit Pixel Character Sprite of Razief coding with a laptop & floating mini Raspberry Pi
function PixelHeroCharacter() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-28 h-28 sm:w-36 sm:h-36 pixelated select-none drop-shadow-[4px_4px_0px_rgba(15,23,42,0.55)]"
      aria-hidden="true"
    >
      {/* Floating mini Raspberry Pi companion sprite */}
      <g className="animate-pixel-bob">
        <rect x="36" y="6" width="10" height="7" fill="#111827" />
        <rect x="37" y="7" width="8" height="5" fill="#15803D" />
        <rect x="38" y="8" width="3" height="3" fill="#CBD5E1" />
        <rect x="42" y="8" width="2" height="1" fill="#FACC15" />
        <rect x="43" y="10" width="1" height="1" fill="#4ADE80" className="animate-led-blink" />
      </g>

      {/* Character body (bobbing idle sprite) */}
      <g className="animate-pixel-hop">
        {/* Ground shadow */}
        <rect x="12" y="42" width="20" height="3" fill="rgba(15,23,42,0.35)" />

        {/* Hair */}
        <rect x="15" y="7" width="14" height="4" fill="#111827" />
        <rect x="13" y="9" width="18" height="4" fill="#1E293B" />
        <rect x="13" y="13" width="2" height="4" fill="#1E293B" />
        <rect x="29" y="13" width="2" height="4" fill="#1E293B" />

        {/* Face */}
        <rect x="15" y="13" width="14" height="10" fill="#FDE4C8" />
        {/* Eyes */}
        <rect x="17" y="16" width="2" height="2" fill="#111827" />
        <rect x="25" y="16" width="2" height="2" fill="#111827" />
        <rect x="17" y="16" width="1" height="1" fill="#FFFFFF" />
        <rect x="25" y="16" width="1" height="1" fill="#FFFFFF" />
        {/* Smile */}
        <rect x="20" y="20" width="4" height="1" fill="#B45309" />

        {/* Cobalt Developer Jacket + White Tee */}
        <rect x="13" y="23" width="18" height="11" fill="#1D4ED8" />
        <rect x="18" y="23" width="8" height="11" fill="#EFF6FF" />
        <rect x="20" y="26" width="4" height="2" fill="#38BDF8" />
        {/* Arms holding pixel laptop */}
        <rect x="10" y="25" width="3" height="6" fill="#1E40AF" />
        <rect x="31" y="25" width="3" height="6" fill="#1E40AF" />
        <rect x="10" y="30" width="3" height="2" fill="#FDE4C8" />
        <rect x="31" y="30" width="3" height="2" fill="#FDE4C8" />

        {/* Glowing Pixel Laptop in Front */}
        <rect x="14" y="28" width="16" height="9" fill="#0F172A" />
        <rect x="15" y="29" width="14" height="7" fill="#38BDF8" />
        <rect x="17" y="31" width="4" height="1" fill="#FEF08A" />
        <rect x="17" y="33" width="8" height="1" fill="#FFFFFF" />
        <rect x="12" y="37" width="20" height="2" fill="#334155" />

        {/* Legs + Sneakers */}
        <rect x="15" y="37" width="5" height="4" fill="#1E293B" />
        <rect x="24" y="37" width="5" height="4" fill="#1E293B" />
        <rect x="14" y="40" width="6" height="2" fill="#E0532C" />
        <rect x="24" y="40" width="6" height="2" fill="#E0532C" />
      </g>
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

  // Smooth scroll-linked parallax choreography for Hero meadow + foreground HUD
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.35 })
  const bgY = useTransform(smoothScroll, [0, 1], [0, 56])
  const bgScale = useTransform(smoothScroll, [0, 1], [1, 1.05])
  const contentY = useTransform(smoothScroll, [0, 1], [0, -54])
  const contentOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.3])
  const charY = useTransform(smoothScroll, [0, 1], [0, -24])

  useEffect(() => {
    modeRef.current = skyMode
    petalsRef.current.push({ x: -10, y: -10, vx: 0, vy: 0, life: 1, color: '#FFFFFF' })
  }, [skyMode])

  useEffect(() => {
    pausedRef.current = isPaused
  }, [isPaused])

  // Cycle role ticker smoothly
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLE_LINES.length)
    }, 3000)
    return () => clearInterval(id)
  }, [prefersReducedMotion, isPaused])

  // Real-time crisp square-pixel Aseprite-style meadow background renderer
  useEffect(() => {
    const canvas = canvasRef.current
    const container = stageRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let cols = 160
    let rows = 88
    let pxSize = 8
    let rafId = 0
    let tick = 0
    let lastDraw = 0

    const clouds = [
      { x: 0.06, y: 0.14, r: 0.19, speed: 0.00018, puffs: 7 },
      { x: 0.22, y: 0.36, r: 0.23, speed: 0.00014, puffs: 8 },
      { x: 0.56, y: 0.12, r: 0.12, speed: 0.00024, puffs: 5 },
      { x: 0.84, y: 0.22, r: 0.16, speed: 0.00016, puffs: 6 },
      { x: 0.94, y: 0.44, r: 0.14, speed: 0.0002, puffs: 5 },
    ]

    const stars = Array.from({ length: 44 }, (_, i) => ({
      u: ((i * 73 + 17) % 100) / 100,
      v: ((i * 41 + 9) % 52) / 100,
      phase: i * 0.7,
    }))

    const flowers = Array.from({ length: 36 }, (_, i) => ({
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
      const h = Math.max(440, Math.floor(rect.height))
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
        const sx = Math.floor(cols * 0.22)
        const sy = Math.floor(rows * 0.46)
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
        const mx = Math.floor(cols * 0.15)
        const my = Math.floor(rows * 0.19)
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

      // 3. Drifting pixel clouds
      clouds.forEach((cl, idx) => {
        const drift = ((cl.x + t * cl.speed) % 1.32) - 0.16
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
        const fy = Math.floor(hTop + 3 + f.depth * (rows - hTop - 6))
        if (fy < rows - 2) {
          const nod = Math.sin(t * 0.06 + f.phase) > 0.5 ? 1 : 0
          drawPixel(fx + nod, fy, pal.flowers[f.colorIdx])
        }
      })

      // 8. Dark grass foreground silhouette
      for (let x = Math.floor(cols * 0.62); x < cols; x++) {
        const u = (x - cols * 0.62) / (cols * 0.38)
        const fgTop = Math.floor(rows - u * rows * 0.28 - Math.sin(x * 0.45) * 2.2)
        if ((x * 5) % 3 === 0) drawPixel(x, fgTop - 1, pal.foreMid)
        if ((x * 9) % 7 === 0) drawPixel(x, fgTop - 2, pal.foreDark)
        for (let y = fgTop; y < rows; y++) {
          ctx.fillStyle = y - fgTop < 2 ? pal.foreMid : pal.foreDark
          ctx.fillRect(x, y, 1, 1)
        }
      }

      // 9. Birds or fireflies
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
      className="relative w-full max-w-full bg-[#FAF9F5] overflow-hidden border-b-4 border-[#111827]"
    >
      <div
        ref={stageRef}
        className="relative w-full min-h-[calc(100svh-64px)] lg:min-h-[640px] flex flex-col justify-between overflow-hidden select-none"
      >
        {/* Parallax Pixel-Art Meadow Background Canvas */}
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

        {/* Original Indie-RPG Pixel Title Screen Foreground (NOT Royyan's flag layout!) */}
        <div className="relative z-20 max-w-7xl mx-auto w-full flex-1 px-4 sm:px-6 md:px-12 lg:pl-14 lg:pr-44 2xl:px-20 pt-10 sm:pt-14 pb-8 flex flex-col justify-between pointer-events-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
            {/* Left (7 cols): Extruded Pixel Title + Live Role Ticker + RPG Start Menu */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 pointer-events-auto"
            >
              {/* Main 8-bit Extruded Display Title */}
              <h1 className="font-arcade text-[1.45rem] xs:text-[1.85rem] sm:text-[2.4rem] md:text-[2.85rem] text-white leading-[1.35] pixel-title-shadow tracking-tight">
                RAZIEF AFKAR
                <span className="block text-[#FEF08A] text-[1.05rem] xs:text-[1.25rem] sm:text-[1.6rem] mt-2">
                  RUSLI.DEV
                </span>
              </h1>

              {/* Live Pixel Dialogue Status Box */}
              <div className="mt-5 max-w-xl pixel-window bg-[#FAF9F5] p-4 sm:p-5">
                <div className="flex items-center gap-2 font-pixel text-[11px] sm:text-xs text-[#1D4ED8] mb-2">
                  <span className="animate-cursor-blink" aria-hidden="true">&gt;</span>
                  <span className="truncate">{ROLE_LINES[roleIdx]}</span>
                </div>
                <p className="text-sm sm:text-base font-medium text-[#111827] leading-relaxed">
                  Pelajar RPL SMKN 2 Purwakarta &amp; Application Developer Intern di Diskominfo
                  Purwakarta. Merancang web full-stack, aplikasi mobile Flutter, dan eksperimen IoT
                  Raspberry Pi.
                </p>
              </div>

              {/* RPG Command Start Menu */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="pixel-btn inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#1D4ED8] text-white font-pixel text-xs sm:text-[13px] hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2"
                >
                  <span className="animate-cursor-blink" aria-hidden="true">▶</span>
                  <span>LIHAT 6 PROYEK</span>
                </a>

                <a
                  href="/CV-Razief-Afkar-Rusli.pdf"
                  download="CV-Razief-Afkar-Rusli.pdf"
                  className="pixel-btn inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#FEF08A] text-[#111827] font-pixel text-xs sm:text-[13px] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>UNDUH CV</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="pixel-btn inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 bg-[#111827] text-white font-pixel text-xs sm:text-[13px] hover:bg-[#E0532C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>HUBUNGI</span>
                </button>
              </div>
            </motion.div>

            {/* Right (5 cols): Animated 16-Bit Character Sprite Card + Verified Real Stats HUD */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: charY }}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex lg:justify-end pointer-events-auto"
            >
              <div className="pixel-window-dark bg-[#0F172A]/95 text-white p-4 sm:p-5 w-full max-w-[330px]">
                <div className="flex items-center justify-between border-b-2 border-slate-700 pb-2 mb-3">
                  <span className="font-pixel text-[10px] text-[#4ADE80]">PLAYER 01</span>
                  <span className="font-pixel text-[10px] text-sky-300">PURWAKARTA</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-[#1E293B] border-2 border-slate-600 p-1.5 flex items-center justify-center flex-none">
                    <PixelHeroCharacter />
                  </div>

                  <dl className="flex-1 space-y-2 text-xs">
                    <div className="border-b border-slate-700/80 pb-1">
                      <dt className="font-pixel text-[9px] text-slate-400">PROJECTS</dt>
                      <dd className="font-pixel text-sm text-[#FEF08A]">6 LIVE / REPO</dd>
                    </div>
                    <div className="border-b border-slate-700/80 pb-1">
                      <dt className="font-pixel text-[9px] text-slate-400">TOEFL SCORE</dt>
                      <dd className="font-pixel text-sm text-[#4ADE80]">557</dd>
                    </div>
                    <div>
                      <dt className="font-pixel text-[9px] text-slate-400">INTERNSHIP</dt>
                      <dd className="font-pixel text-[11px] text-sky-300">DISKOMINFO</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar: Interactive Sky Cycle + Scroll Down Cue + Motion Pause (R-39) */}
          <div className="mt-8 pt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href="#pond"
              className="pointer-events-auto pixel-btn inline-flex items-center gap-2 min-h-[42px] px-3.5 py-1.5 bg-[#FAF9F5] text-[#111827] font-pixel text-[10.5px] hover:bg-[#FEF08A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <span>SCROLL KE KOLAM</span>
              <ChevronDown className="w-4 h-4 animate-pixel-bob" aria-hidden="true" />
            </a>

            <div className="pointer-events-auto flex items-center gap-1 bg-[#FAF9F5] border-[3px] border-[#111827] shadow-[4px_4px_0px_#111827] p-1">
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
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1 font-pixel text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        active
                          ? 'bg-[#1D4ED8] text-white'
                          : 'text-[#111827] hover:bg-[#FEF08A]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden xs:inline">{m.label}</span>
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
                title={isPaused ? 'Lanjutkan animasi' : 'Jeda animasi'}
                className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] text-[#111827] hover:bg-[#FEF08A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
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
    </section>
  )
}
