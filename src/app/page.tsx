'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const PROJECTS = [
  {
    title: 'Inv1c Core Systems',
    subtitle: 'High-performance Minecraft plugin architecture & custom HUD frameworks.',
    tag: 'Flagship',
    href: 'https://builtbybit.com',
  },
  {
    title: 'Custom Gamemodes',
    subtitle: 'Bespoke server mechanics built for retention and competitive play.',
    tag: 'Plugins',
    href: 'https://builtbybit.com',
  },
  {
    title: 'MMO UI Overhaul',
    subtitle: 'Clean, responsive in-game menus and resource-pack interfaces.',
    tag: 'UI / UX',
    href: 'https://builtbybit.com',
  },
  {
    title: 'Event Arenas',
    subtitle: 'Interactive worlds, lighting rigs and scripted live experiences.',
    tag: 'Experiences',
    href: 'https://builtbybit.com',
  },
  {
    title: 'Server Optimization',
    subtitle: 'Profiling, async pipelines and lag-free scaling for growing networks.',
    tag: 'Systems',
    href: 'https://builtbybit.com',
  },
]

const STATS = [
  { value: '10+', label: 'Custom systems shipped' },
  { value: '24/7', label: 'Active dev & support' },
  { value: '100%', label: 'Performance focused' },
]

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const maxScroll = Math.max(heroRef.current.offsetHeight - window.innerHeight, 1)
      const p = Math.min(Math.max(-rect.top / maxScroll, 0), 1)
      setProgress(p)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  // Escala de la máscara SVG (de estrella pequeña a pantalla abierta)
  const maskScale = 1 + Math.pow(progress, 2.2) * 28
  const maskOpacity = progress > 0.85 ? Math.max(0, 1 - (progress - 0.85) / 0.15) : 1
  const arrowOpacity = Math.max(0, 1 - progress * 4)

  const featured = PROJECTS[0]
  const rest = PROJECTS.slice(1)

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f4f4f5] antialiased selection:bg-[#e11d48] selection:text-white">
      {/* Navbar flotante estilo Starfish */}
      <header className="fixed inset-x-0 top-0 z-50 p-4 sm:p-6">
        <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-3xl border border-white/12 bg-[#0a0a0c]/75 px-4 backdrop-blur-md sm:h-[72px] sm:px-10">
          <div className="flex items-center gap-4 sm:gap-10">
            <a
              href="#work"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-all duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Projects
            </a>
            <a
              href="#about"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-all duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              About
            </a>
          </div>

          <Link
            href="/"
            aria-label="Inv1c home"
            className="mx-2 flex h-9 w-24 shrink-0 items-center justify-center sm:w-32 transition-transform duration-200 hover:scale-105 hover:-rotate-2"
          >
            <span className="text-lg sm:text-xl font-bold tracking-[0.18em] text-white">
              INV<span className="text-[#e11d48]">1</span>C
            </span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-10">
            <a
              href="#stats"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-all duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Studio
            </a>
            <a
              href="#contact"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-all duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero con máscara de estrella que se abre al hacer scroll */}
        <section ref={heroRef} className="relative h-[250vh] bg-[#0a0a0c]">
          <div className="sticky top-0 h-svh overflow-hidden">
            {/* Fondo revelado (puedes cambiar este div por un <video> o <img> cuando quieras) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(225,29,72,0.42),transparent_48%),radial-gradient(circle_at_75%_70%,rgba(159,18,57,0.35),transparent_52%),linear-gradient(135deg,#0f0a0e_0%,#1c0a12_50%,#09090b_100%)]" />
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
              <div className="max-w-4xl">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#fb7185] mb-4">
                  Inv1c Creative Studio
                </p>
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold uppercase leading-[0.95] tracking-tight text-white">
                  Crafting next-gen worlds
                </h1>
              </div>
            </div>

            {/* Máscara SVG con hueco en forma de estrella (fill-rule evenodd) */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              style={{ opacity: maskOpacity }}
            >
              <svg
                viewBox="-500 -500 1000 1000"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
                style={{
                  transform: `scale(${maskScale})`,
                  transformOrigin: '50% 50%',
                  willChange: 'transform',
                }}
              >
                <path
                  fillRule="evenodd"
                  d="M-5000 -5000 H5000 V5000 H-5000 Z M0 -160 L44 -48 L162 -44 L68 30 L100 144 L0 78 L-100 144 L-68 30 L-162 -44 L-44 -48 Z"
                  fill="#0a0a0c"
                />
              </svg>
            </div>

            {/* Flecha inferior */}
            <a
              href="#manifesto"
              aria-label="Scroll to next section"
              className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#fb7185] transition-opacity duration-200 animate-pulse"
              style={{ opacity: arrowOpacity }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-9 w-9"
              >
                <path d="M5 9l7 7 7-7" />
              </svg>
            </a>
          </div>
        </section>

        {/* Manifiesto en carmesí refinado */}
        <section id="manifesto" className="relative h-[180vh] bg-[#be123c] text-[#f4f4f5]">
          <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden px-6 sm:px-20">
            <div className="mx-auto w-full max-w-7xl">
              <h2 className="max-w-3xl text-4xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.95]">
                The studio behind standout Minecraft experiences
              </h2>

              <div className="mt-20 flex justify-end sm:mt-32">
                <div className="max-w-[820px] space-y-6 text-right text-[20px] font-medium uppercase leading-[1.3] tracking-[-0.02em] sm:text-[clamp(24px,2.2vw,34px)]">
                  <p>
                    Inv1c started with a simple idea: build the plugins, HUDs and worlds we'd want to play ourselves.
                  </p>
                  <p className="text-rose-100/85">
                    Clean architecture, unmistakable visual identity and zero bloat in every release.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Work */}
        <section id="work" className="bg-[#0a0a0c] px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Our <span className="text-[#e11d48]">Work</span>
            </h2>

            <div className="mt-14 space-y-8">
              <a
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[2rem] border border-white/12 bg-zinc-950/90 p-6 transition-all duration-200 hover:-rotate-1 hover:scale-[1.015] hover:border-[#e11d48]/70 hover:shadow-[0_0_40px_rgba(225,29,72,0.16)] sm:p-10"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#2a0b14] via-zinc-950 to-black aspect-video flex items-center justify-center">
                  <span className="text-2xl sm:text-4xl font-bold uppercase tracking-[0.22em] text-white/90 transition-transform duration-300 group-hover:scale-105">
                    {featured.tag}
                  </span>
                </div>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold uppercase text-white sm:text-3xl">
                      {featured.title}
                    </h3>
                    <p className="mt-2 text-base text-zinc-400">{featured.subtitle}</p>
                  </div>
                  <span className="shrink-0 font-mono text-sm text-[#fb7185]">↗</span>
                </div>
              </a>

              <div className="grid gap-8 sm:grid-cols-2">
                {rest.map((project) => (
                  <a
                    key={project.title}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-[2rem] border border-white/10 bg-zinc-950/80 p-6 transition-all duration-200 hover:-rotate-1 hover:scale-[1.015] hover:border-[#e11d48]/60 hover:shadow-[0_0_28px_rgba(225,29,72,0.12)] sm:p-10"
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#1e0a10] via-zinc-900 to-black aspect-video flex items-center justify-center p-6">
                      <span className="text-xl sm:text-2xl font-bold uppercase tracking-[0.2em] text-rose-300/80 transition-transform duration-300 group-hover:scale-105 group-hover:text-white">
                        {project.tag}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-bold uppercase text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-base text-zinc-400">{project.subtitle}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Scoreboard */}
        <section id="stats" className="border-y border-white/10 bg-zinc-950/60 px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-3xl font-bold uppercase text-white sm:text-4xl">
              The Scoreboard
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3 text-center">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[2rem] border border-white/10 bg-[#0a0a0c] p-8"
                >
                  <div className="text-5xl font-bold sm:text-6xl text-white">
                    {stat.value}
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#fb7185]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-[#0a0a0c] px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold uppercase text-white sm:text-5xl">
              About <span className="text-[#e11d48]">Inv1c</span>
            </h2>
            <p className="mt-8 text-lg sm:text-xl leading-relaxed text-zinc-300">
              We craft custom Minecraft plugins, interfaces and interactive experiences with a sharp focus on feel, performance and visual identity. If we wouldn't play it ourselves, we don't ship it.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/10 bg-zinc-950/70 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-4xl font-bold uppercase text-white sm:text-5xl">
              Get in touch
            </h2>
            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              <div className="rounded-[2rem] border border-white/10 bg-[#0a0a0c] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold uppercase text-[#fb7185]">Work with us</h3>
                  <p className="mt-3 text-sm text-zinc-400">
                    Custom plugins, server systems and collaborations.
                  </p>
                </div>
                <a
                  href="https://inv1c.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-[#e11d48] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#be123c]"
                >
                  Open Links ↗
                </a>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#0a0a0c] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold uppercase text-[#fb7185]">Marketplace</h3>
                  <p className="mt-3 text-sm text-zinc-400">
                    Browse our released plugins and resources on BuiltByBit.
                  </p>
                </div>
                <a
                  href="https://builtbybit.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-zinc-900 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#e11d48]"
                >
                  BuiltByBit ↗
                </a>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#0a0a0c] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold uppercase text-[#fb7185]">Need a hand?</h3>
                  <p className="mt-3 text-sm text-zinc-400">
                    For support and updates, join our community channels.
                  </p>
                </div>
                <a
                  href="https://inv1c.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-zinc-900 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#e11d48]"
                >
                  Join Discord ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0a0a0c] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-zinc-500">
            © 2026 Inv1c Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs uppercase tracking-wider text-zinc-400">
            <a href="#work" className="hover:text-white transition">Projects</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="https://inv1c.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Link-in-bio</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
