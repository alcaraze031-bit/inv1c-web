'use client'

import { useRef, useState } from 'react'

type ReactiveLinkProps = {
  href: string
  children: React.ReactNode
  className?: string
  external?: boolean
}

export default function ReactiveLink({
  href,
  children,
  className = '',
  external = true,
}: ReactiveLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === 'touch') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  const onLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
  }

  return (
    <a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerUp={onLeave}
      className={`group relative overflow-hidden select-none rounded-xl border border-red-500/25 bg-black/60 backdrop-blur-md transition-all duration-200 touch-manipulation active:scale-[0.985] active:border-red-400/80 active:bg-red-950/45 hover:border-red-400/70 hover:shadow-[0_0_24px_rgba(239,68,68,0.22)] ${className}`}
      style={{
        transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.005 : 1})`,
      }}
    >
      {/* Foco blanco que sigue al cursor */}
      <span
        className="pointer-events-none absolute inset-0 hidden sm:block transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(85px circle at ${tilt.gx}% ${tilt.gy}%, rgba(248, 113, 113, 0.16), transparent 70%)`,
        }}
      />

      {/* Barrido diagonal blanco al pasar/arrastrar */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-22deg]" />

      {/* Borde interior luminoso */}
      <span className="pointer-events-none absolute inset-[1px] rounded-[inherit] border border-white/0 group-hover:border-white/30 transition-colors duration-200" />

      <span className="relative z-10 flex items-center justify-center gap-2 w-full">
        {children}
      </span>
    </a>
  )
}
