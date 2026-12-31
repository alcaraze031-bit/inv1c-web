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

const NEWSLETTER_NOTES = [
  {
    code: 'PATCH // 04.2',
    title: 'Async Packet & HUD Pipeline',
    detail: 'Sustituye aquí el resumen de tu newsletter sobre rendimiento o releases.',
  },
  {
    code: 'DEVLOG // 09',
    title: 'Crimson Realm Lighting & Menus',
    detail: 'Añade aquí el segundo bloque de texto de tu newsletter (sin carrusel).',
  },
  {
    code: 'ROADMAP // Q1',
    title: 'Marketplace Drops & SDK',
    detail: 'Incluye aquí el aviso o enlace de tu newsletter para creadores.',
  },
]

const REALM_DISCIPLINES = [
  { name: 'Vanguard Core', role: 'Systems & Async', tier: 'Tier IV' },
  { name: 'HUD Weaver', role: 'Resource Packs & UI', tier: 'Tier III' },
  { name: 'World Architect', role: 'Arenas & Events', tier: 'Tier IV' },
  { name: 'Profiler', role: 'TPS & Scaling', tier: 'Tier II' },
]

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const [copiedIp, setCopiedIp] = useState(false)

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

  const maskScale = 1 + Math.pow(progress, 2.2) * 28
  const maskOpacity = progress > 0.85 ? Math.max(0, 1 - (progress - 0.85) / 0.15) : 1
  const arrowOpacity = Math.max(0, 1 - progress * 4)

  const featured = PROJECTS[0]
  const rest = PROJECTS.slice(1)

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText('play.inv1c.studio')
      setCopiedIp(true)
      setTimeout(() => setCopiedIp(false), 1800)
    } catch {
      setCopiedIp(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f4f4f5] antialiased selection:bg-[#e11d48] selection:text-white">
      {/* Navbar flotante estilo Starfish */}
      <header className="fixed inset-x-0 top-0 z-50 p-4 sm:p-6">
        <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-3xl border border-white/12 bg-[#0a0a0c]/75 px-4 backdrop-blur-md sm:h-[72px] sm:px-10">
          <div className="flex items-center gap-4 sm:gap-10">
            <a
              href="#work"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Projects
            </a>
            <a
              href="#newsletter"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Dispatch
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
              href="#realms"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Realms
            </a>
            <a
              href="#contact"
              className="text-sm sm:text-[16px] font-medium uppercase tracking-wider text-zinc-300 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero con máscara glitch + fondo HUD/Wynncraft (sin carrusel) */}
        <section ref={heroRef} className="relative h-[250vh] bg-[#0a0a0c]">
          <div className="sticky top-0 h-svh overflow-hidden">
            {/* Fondo revelado */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(225,29,72,0.42),transparent_48%),radial-gradient(circle_at_75%_70%,rgba(159,18,57,0.35),transparent_52%),linear-gradient(135deg,#0f0a0e_0%,#1c0a12_50%,#09090b_100%)]" />
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
            <div className="pointer-events-none absolute inset-x-6 top-28 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-rose-200/60 sm:inset-x-12">
              <span>SEC // INV1C-REALM-01</span>
              <span className="hidden sm:inline">MODE // RPG-SYSTEMS</span>
              <span>EU-WEST · 99.9%</span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
              <div className="max-w-4xl">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#fb7185] mb-4">
                  Inv1c Creative Studio
                </p>
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold uppercase leading-[0.95] tracking-tight text-white">
                  Crafting next-gen worlds
                </h1>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyIp}
                    className="rounded-xl border border-[#fb7185]/40 bg-[#0a0a0c]/85 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-rose-100 transition hover:border-[#e11d48] hover:bg-[#e11d48]/15"
                  >
                    {copiedIp ? 'IP COPIADA · play.inv1c.studio' : 'IP · play.inv1c.studio'}
                  </button>
                  <a
                    href="#newsletter"
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-zinc-200 transition hover:border-white/35"
                  >
                    Latest Dispatch ↓
                  </a>
                </div>
              </div>
            </div>

            {/* Máscara SVG con corte glitch */}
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
                  d="M-5000 -5000 H5000 V5000 H-5000 Z M-190 -150 H95 V-105 H-190 Z M-110 -105 H195 V-55 H-110 Z M-230 -55 H60 V-5 H-230 Z M-65 -5 H225 V45 H-65 Z M-175 45 H140 V95 H-175 Z M-80 95 H185 V140 H-80 Z M-210 140 H45 V175 H-210 Z"
                  fill="#0a0a0c"
                />
              </svg>
            </div>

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

        {/* Elementos de newsletter (sin imágenes de carrusel) + estética Wynncraft */}
        <section id="newsletter" className="border-b border-white/10 bg-[#0d0a0d] px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#fb7185]">
                  Newsletter Dispatch · No Carousel
                </p>
                <h2 className="mt-2 text-3xl font-bold uppercase text-white sm:text-5xl">
                  Chronicles & <span className="text-[#e11d48]">Patch Notes</span>
                </h2>
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Issue #12 · Winter Build
              </span>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {NEWSLETTER_NOTES.map((item) => (
                <article
                  key={item.code}
                  className="rounded-[1.75rem] border border-white/10 bg-[#0a0a0c] p-7 transition duration-200 hover:-translate-y-1 hover:border-[#e11d48]/60"
                >
                  <span className="inline-block rounded-md border border-[#e11d48]/35 bg-[#e11d48]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#fb7185]">
                    {item.code}
                  </span>
                  <h3 className="mt-4 text-xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Disciplinas estilo Wynncraft (Realms & Archetypes) */}
        <section id="realms" className="bg-[#0a0a0c] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <h2 className="text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                Archetypes & Systems
              </h2>
              <span className="font-mono text-xs uppercase tracking-widest text-[#fb7185]">
                Wynncraft-inspired HUD
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REALM_DISCIPLINES.map((disc) => (
                <div
                  key={disc.name}
                  className="rounded-2xl border border-white/10 bg-zinc-950/90 p-5 transition hover:border-[#e11d48]/60"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    <span>{disc.tier}</span>
                    <span className="text-[#fb7185]">● ONLINE</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold uppercase text-white">
                    {disc.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                    {disc.role}
                  </p>
                </div>
              ))}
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
            <a href="#newsletter" className="hover:text-white transition">Dispatch</a>
            <a href="https://inv1c.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Link-in-bio</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
