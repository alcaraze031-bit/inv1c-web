'use client'

import { useEffect, useState } from 'react'

interface LaunchCountdownProps {
  targetDate: string
  pluginName?: string
  startDate?: string
}

export function LaunchCountdown({
  targetDate,
  pluginName = 'TeamsPlugin',
  startDate = '2026-12-01T00:00:00+01:00',
}: LaunchCountdownProps) {
  const [mounted, setMounted] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    progress: 0,
    finished: false,
  })

  useEffect(() => {
    setMounted(true)
    const target = new Date(targetDate).getTime()
    const start = new Date(startDate).getTime()
    const total = Math.max(target - start, 1)

    const tick = () => {
      const now = Date.now()
      const diff = target - now
      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          progress: 100,
          finished: true,
        })
        return
      }
      const elapsed = Math.min(Math.max(now - start, 0), total)
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff / 3_600_000) % 24),
        minutes: Math.floor((diff / 60_000) % 60),
        seconds: Math.floor((diff / 1_000) % 60),
        progress: Math.round((elapsed / total) * 100),
        finished: false,
      })
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetDate, startDate])

  if (!mounted) return null

  const pad = (n: number) => String(n).padStart(2, '0')
  const slots = [
    { v: pad(timeLeft.days), u: 'Days' },
    { v: pad(timeLeft.hours), u: 'Hours' },
    { v: pad(timeLeft.minutes), u: 'Mins' },
    { v: pad(timeLeft.seconds), u: 'Secs' },
  ]

  return (
    <section
      aria-label={`${pluginName} launch countdown`}
      className="group relative mb-5 w-full overflow-hidden rounded-2xl border border-[#e11d48]/30 bg-[#09090d]/95 p-[1px] shadow-[0_0_45px_-12px_rgba(225,29,72,0.5)] backdrop-blur-2xl"
    >
      {/* Animated outer border sheen */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(225,29,72,0.35),transparent_60%)]" />

      <div className="relative overflow-hidden rounded-[15px] bg-[#09090d]/95 px-4 py-4">
        {/* Micro-grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* HUD corner brackets */}
        <span className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l-2 border-t-2 border-[#e11d48]/80" />
        <span className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r-2 border-t-2 border-[#e11d48]/80" />
        <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-[#e11d48]/80" />
        <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-[#e11d48]/80" />

        {/* Ambient crimson spotlight */}
        <div className="pointer-events-none absolute -top-12 left-1/2 h-28 w-56 -translate-x-1/2 rounded-full bg-[#e11d48]/20 blur-3xl" />

        {timeLeft.finished ? (
          <div className="relative z-10 py-3 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e11d48]/40 bg-[#e11d48]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#fb7185]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#e11d48]" />
              Release Live
            </span>
            <p className="mt-2.5 text-lg font-extrabold tracking-tight text-white">
              {pluginName} is out now
            </p>
          </div>
        ) : (
          <div className="relative z-10">
            {/* Top header row */}
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e11d48]/35 bg-[#e11d48]/10 px-2.5 py-0.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e11d48] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e11d48]" />
                </span>
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[#fb7185]">
                  Upcoming Drop
                </span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                Jan 10 · 2027
              </span>
            </div>

            {/* Plugin Title */}
            <div className="mb-3.5 text-center">
              <h2 className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-lg font-black uppercase tracking-[0.08em] text-transparent">
                {pluginName}
              </h2>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                Official Release Countdown
              </p>
            </div>

            {/* Timer blocks */}
            <div className="grid grid-cols-4 gap-2">
              {slots.map((slot) => (
                <div
                  key={slot.u}
                  className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.01] py-2.5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  {/* Mid split line for digital flap vibe */}
                  <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/40" />
                  <span className="relative block font-mono text-2xl font-black tabular-nums leading-none tracking-tight text-white drop-shadow-[0_0_12px_rgba(225,29,72,0.35)]">
                    {slot.v}
                  </span>
                  <span className="relative mt-1.5 block font-mono text-[8px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                    {slot.u}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-3.5">
              <div className="mb-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                <span>Launch Progress</span>
                <span className="text-[#fb7185]">{timeLeft.progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#9f1239] via-[#e11d48] to-[#fb7185] shadow-[0_0_10px_rgba(225,29,72,0.8)] transition-all duration-700"
                  style={{ width: `${timeLeft.progress}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
