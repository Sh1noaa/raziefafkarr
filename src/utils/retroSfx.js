// Pure Web Audio API 8-bit Chiptune SFX & Boombox Synth (Zero external assets, 100% CSP safe)

let sharedCtx = null
let boomboxTimer = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!sharedCtx) {
    try {
      sharedCtx = new Ctx()
    } catch {
      return null
    }
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

// Classic 8-bit Mario-style joyful jump sweep
export function playJumpSfx() {
  const ctx = getAudioContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(240, now)
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.14)

    gain.gain.setValueAtTime(0.06, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.17)
  } catch {
    // Ignore audio context errors
  }
}

// Classic 8-bit golden coin chime (B5 -> E6)
export function playCoinSfx() {
  const ctx = getAudioContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(987.77, now)
    osc.frequency.setValueAtTime(1318.51, now + 0.075)

    gain.gain.setValueAtTime(0.055, now)
    gain.gain.setValueAtTime(0.055, now + 0.075)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.3)
  } catch {
    // Ignore audio context errors
  }
}

// Crisp retro menu swipe / tick
export function playSwipeSfx() {
  const ctx = getAudioContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(520, now)
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.06)

    gain.gain.setValueAtTime(0.05, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.08)
  } catch {
    // Ignore audio context errors
  }
}

// 1986 Arcade Starfighter Twin Laser Pew SFX
export function playLaserSfx() {
  const ctx = getAudioContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(1180, now)
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.12)

    gain.gain.setValueAtTime(0.05, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.14)
  } catch {
    // Ignore audio context errors
  }
}

// Cozy 8-bit chiptune loop for Studio Boombox
const MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 739.99, 880.0, 739.99,
  493.88, 659.25, 783.99, 987.77,
  880.0, 783.99, 659.25, 587.33,
]

export function startBoomboxLoop() {
  stopBoomboxLoop()
  const ctx = getAudioContext()
  if (!ctx) return
  let step = 0

  const playNote = () => {
    const c = getAudioContext()
    if (!c) return
    try {
      const now = c.currentTime
      const osc = c.createOscillator()
      const gain = c.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(MELODY_NOTES[step % MELODY_NOTES.length], now)
      gain.gain.setValueAtTime(0.045, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.21)
      osc.connect(gain)
      gain.connect(c.destination)
      osc.start(now)
      osc.stop(now + 0.22)
      step += 1
    } catch {
      // Ignore audio errors
    }
  }

  playNote()
  boomboxTimer = setInterval(playNote, 240)
}

export function stopBoomboxLoop() {
  if (boomboxTimer) {
    clearInterval(boomboxTimer)
    boomboxTimer = null
  }
}
