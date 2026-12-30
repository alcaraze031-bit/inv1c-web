'use client'

import { useEffect, useRef, useState } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
}

type Shockwave = {
  x: number
  y: number
  radius: number
  alpha: number
}

type TrailPoint = {
  x: number
  y: number
  alpha: number
}

const BACKGROUNDS = [
  '/backgrounds/bg-1.jpg',
  '/backgrounds/bg-2.jpg',
  '/backgrounds/bg-3.jpg',
  '/backgrounds/bg-4.jpg',
]

export default function HologramBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [cursor, setCursor] = useState({ x: 50, y: 42 })
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [orbitAngle, setOrbitAngle] = useState(0)
  const [hiddenMap, setHiddenMap] = useState<Record<string, boolean>>({})

  const mouseRef = useRef({ x: -1000, y: -1000, active: false })
  const wavesRef = useRef<Shockwave[]>([])
  const trailRef = useRef<TrailPoint[]>([])

  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()
    const speedDegPerSec = 8.5

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      setOrbitAngle((prev) => (prev + dt * speedDegPerSec) % 360)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth
      const h = window.innerHeight
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true }
      trailRef.current.push({ x: e.clientX, y: e.clientY, alpha: 0.7 })
      if (trailRef.current.length > 18) trailRef.current.shift()
      setCursor({ x: (e.clientX / w) * 100, y: (e.clientY / h) * 100 })
      setOffset({ x: (e.clientX / w - 0.5) * 34, y: (e.clientY / h - 0.5) * 34 })
    }

    const onLeave = () => {
      mouseRef.current.active = false
    }

    const onDown = (e: PointerEvent) => {
      wavesRef.current.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.9 })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = Math.min(72, Math.floor((window.innerWidth * window.innerHeight) / 14000))
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.15 - Math.random() * 0.45,
      size: Math.random() > 0.72 ? 4 : 2.5,
      alpha: 0.25 + Math.random() * 0.55,
    }))

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const { x: mx, y: my, active } = mouseRef.current

      if (trailRef.current.length > 1) {
        for (let i = 1; i < trailRef.current.length; i++) {
          const p0 = trailRef.current[i - 1]
          const p1 = trailRef.current[i]
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(239, 68, 68, ${p1.alpha * 0.45})`
          ctx.lineWidth = (i / trailRef.current.length) * 3.5
          ctx.stroke()
          p1.alpha *= 0.9
        }
        trailRef.current = trailRef.current.filter((p) => p.alpha > 0.04)
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (active) {
          const dx = p.x - mx
          const dy = p.y - my
          const dist = Math.hypot(dx, dy)
          if (dist < 170 && dist > 0) {
            const force = (170 - dist) / 170
            p.x += (dx / dist) * force * 1.4
            p.y += (dy / dist) * force * 1.4
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mx, my)
            ctx.strokeStyle = `rgba(248, 113, 113, ${force * 0.55})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }

        if (p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist < 115) {
            const lineAlpha = (1 - dist / 115) * 0.28
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(220, 38, 38, ${lineAlpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        ctx.fillStyle = `rgba(248, 113, 113, ${p.alpha})`
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size)
      }

      for (const wave of wavesRef.current) {
        wave.radius += 9
        wave.alpha *= 0.94
        ctx.beginPath()
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(248, 113, 113, ${wave.alpha})`
        ctx.lineWidth = 2
        ctx.stroke()
      }
      wavesRef.current = wavesRef.current.filter((wv) => wv.alpha > 0.03)

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const visibleBackgrounds = BACKGROUNDS.filter((src) => !hiddenMap[src])
  const total = visibleBackgrounds.length

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0 bg-[#050304]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(185, 28, 28, 0.28), rgba(14, 6, 8, 0.92) 60%, #040203 100%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(420px circle at ${cursor.x}% ${cursor.y}%, rgba(239, 68, 68, 0.24), transparent 65%)`,
        }}
      />

      <div className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[min(88vw,540px)] h-[min(88vw,540px)] opacity-25">
        <div
          className="w-full h-full rounded-full border border-dashed border-red-500/45 animate-spin"
          style={{ animationDuration: '42s' }}
        />
        <div
          className="absolute inset-8 rounded-full border border-red-400/30 animate-spin"
          style={{ animationDuration: '28s', animationDirection: 'reverse' }}
        />
      </div>

      <div
        className="absolute inset-x-[-20%] bottom-[-8%] h-[46vh] opacity-35 transition-transform duration-300 ease-out"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(239,68,68,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,68,68,0.28) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          transform: `perspective(420px) rotateX(68deg) translateX(${offset.x * -0.6}px)`,
          maskImage: 'linear-gradient(to top, black 25%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to top, black 25%, transparent 95%)',
        }}
      />

      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          perspective: '1100px',
          transform: `translate3d(${offset.x * -0.35}px, ${offset.y * -0.35}px, 0)`,
        }}
      >
        {BACKGROUNDS.map((src) => {
          if (hiddenMap[src]) return null
          const slot = visibleBackgrounds.indexOf(src)
          const baseAngle = total > 0 ? (360 / total) * slot : 0
          const rad = ((orbitAngle + baseAngle) * Math.PI) / 180

          const depth = Math.cos(rad)
          const xOrbit = Math.sin(rad) * 340
          const yOrbit = depth * 65
          const zOrbit = depth * 170
          const scale = 0.72 + (depth + 1) * 0.22
          const blur = depth < -0.25 ? (Math.abs(depth + 0.25) * 4.5).toFixed(1) : '0'
          const zIndex = Math.round((depth + 1) * 10)

          return (
            <div
              key={src}
              className="absolute w-[min(76vw,460px)] aspect-video mix-blend-screen"
              style={{
                zIndex,
                opacity: Math.max(0.08, Math.min(0.65, 0.14 + (depth + 1) * 0.24)),
                filter: `blur(${blur}px) contrast(1.25) saturate(1.2)`,
                transform: `translate3d(${xOrbit}px, ${yOrbit}px, ${zOrbit}px) rotateY(${-Math.sin(rad) * 28}deg) scale(${scale})`,
                WebkitMaskImage:
                  'radial-gradient(ellipse 72% 68% at 50% 50%, #000 42%, rgba(0,0,0,0.45) 70%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 72% 68% at 50% 50%, #000 42%, rgba(0,0,0,0.45) 70%, transparent 100%)',
              }}
            >
              <img
                src={src}
                alt=""
                aria-hidden="true"
                onError={() => setHiddenMap((prev) => ({ ...prev, [src]: true }))}
                className="w-full h-full object-contain select-none"
              />
            </div>
          )
        })}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(5, 3, 4, 0.35) 0%, rgba(5, 3, 4, 0.78) 68%, #040203 100%)',
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="ic-scanlines absolute inset-0 opacity-60" />
</div>
  )
}
