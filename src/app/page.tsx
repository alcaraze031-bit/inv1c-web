import Link from 'next/link'

const PROJECTS = [
  {
    title: 'Inv1c Core Systems',
    subtitle: 'High-performance Minecraft plugin architecture & custom HUD frameworks.',
    tag: 'Flagship',
    href: 'https://builtbybit.com',
    image: '/logo-ic.png',
    featured: true,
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

export default function OficialPage() {
  const featured = PROJECTS[0]
  const rest = PROJECTS.slice(1)

  return (
    <div className="min-h-screen bg-[#070709] text-white antialiased selection:bg-red-600 selection:text-white">
      <header className="fixed inset-x-0 top-0 z-50 p-4 sm:p-6">
        <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-3xl border-2 border-red-500/45 bg-[#070709]/80 px-4 backdrop-blur-md sm:h-[72px] sm:px-10">
          <div className="flex items-center gap-3 sm:gap-10">
            <a
              href="#work"
              className="font-display text-sm sm:text-[18px] uppercase tracking-wide text-red-400 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Projects
            </a>
            <a
              href="#about"
              className="font-display text-sm sm:text-[18px] uppercase tracking-wide text-red-400 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              About
            </a>
          </div>

          <Link
            href="/"
            aria-label="Inv1c home"
            className="mx-2 flex h-9 w-24 shrink-0 items-center justify-center sm:w-32 transition-transform duration-200 hover:scale-105 hover:-rotate-2"
          >
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.14em] text-white drop-shadow-[0_0_12px_rgba(239,68,68,0.55)]">
              INV<span className="text-red-500">1</span>C
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-10">
            <a
              href="#stats"
              className="font-display text-sm sm:text-[18px] uppercase tracking-wide text-red-400 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Studio
            </a>
            <a
              href="#contact"
              className="font-display text-sm sm:text-[18px] uppercase tracking-wide text-red-400 transition-transform duration-150 hover:-rotate-2 hover:scale-105 hover:text-white"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative h-[220vh] bg-[#070709]">
          <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden px-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.22),transparent_62%)]" />
            <div className="relative z-10 text-center max-w-4xl">
              <div className="mx-auto mb-8 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center overflow-hidden rounded-2xl border-2 border-red-500/55 bg-neutral-950/90 shadow-[0_0_45px_rgba(239,68,68,0.35)]">
                <img src="/logo-ic.png" alt="Inv1c" className="h-full w-full object-cover" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-red-300/80 mb-4">
                Minecraft Creative Studio
              </p>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.95] tracking-tight">
                Redefining what's <span className="text-red-500">possible</span>
              </h1>
            </div>

            <a
              href="#manifesto"
              aria-label="Scroll to next section"
              className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-red-400 animate-pulse"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-10 w-10"
              >
                <path d="M5 9l7 7 7-7" />
              </svg>
            </a>
          </div>
        </section>

        <section id="manifesto" className="relative h-[180vh] bg-red-600 text-white">
          <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden px-6 sm:px-20">
            <div className="mx-auto w-full max-w-7xl">
              <h2 className="font-display max-w-3xl text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.95]">
                The studio behind next-gen Minecraft experiences
              </h2>

              <div className="mt-20 flex justify-end sm:mt-32">
                <div className="max-w-[820px] space-y-6 text-right font-display text-[20px] uppercase leading-[1.3] tracking-[-0.02em] sm:text-[clamp(24px,2.2vw,36px)]">
                  <p>
                    Inv1c started with a simple idea: build the plugins, HUDs and worlds we'd want to play ourselves.
                  </p>
                  <p className="text-red-100/90">
                    Clean architecture, unmistakable visual identity and zero bloat in every release.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="bg-[#070709] px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-center text-4xl uppercase text-red-500 sm:text-5xl">
              Our Work
            </h2>

            <div className="mt-14 space-y-8">
              <a
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[2rem] border-2 border-red-500/45 bg-neutral-950/90 p-6 transition-all duration-200 hover:-rotate-1 hover:scale-[1.015] hover:border-red-400 hover:shadow-[0_0_38px_rgba(239,68,68,0.22)] sm:p-10"
              >
                <div className="relative overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-950/60 via-neutral-950 to-black aspect-video flex items-center justify-center">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="h-32 w-32 sm:h-44 sm:w-44 rounded-2xl object-cover shadow-[0_0_40px_rgba(239,68,68,0.35)] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl uppercase text-white sm:text-3xl">
                      {featured.title}
                    </h3>
                    <p className="mt-2 text-base text-neutral-300">{featured.subtitle}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-red-400">
                    ↗
                  </span>
                </div>
              </a>

              <div className="grid gap-8 sm:grid-cols-2">
                {rest.map((project) => (
                  <a
                    key={project.title}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-[2rem] border-2 border-red-500/30 bg-neutral-950/80 p-6 transition-all duration-200 hover:-rotate-1 hover:scale-[1.015] hover:border-red-400/80 hover:shadow-[0_0_28px_rgba(239,68,68,0.18)] sm:p-10"
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-red-500/15 bg-gradient-to-br from-red-950/40 via-neutral-900 to-black aspect-video flex items-center justify-center p-6">
                      <span className="font-display text-xl sm:text-2xl uppercase tracking-widest text-red-400/75 transition-transform duration-300 group-hover:scale-105 group-hover:text-red-300">
                        {project.tag}
                      </span>
                    </div>
                    <h3 className="font-display mt-6 text-2xl uppercase text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-base text-neutral-400">{project.subtitle}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="stats" className="border-y-2 border-red-500/25 bg-neutral-950/70 px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-center text-3xl uppercase text-red-400 sm:text-4xl">
              The Scoreboard
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3 text-center">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[2rem] border-2 border-red-500/25 bg-[#070709] p-8"
                >
                  <div className="font-display text-5xl sm:text-6xl text-white">
                    {stat.value}
                  </div>
                  <p className="mt-3 text-sm uppercase tracking-widest text-red-300/80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#070709] px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-4xl uppercase text-red-500 sm:text-5xl">
              About Inv1c
            </h2>
            <p className="mt-8 text-lg sm:text-xl leading-relaxed text-neutral-300">
              We craft custom Minecraft plugins, interfaces and interactive experiences with a sharp focus on feel, performance and visual identity. If we wouldn't play it ourselves, we don't ship it.
            </p>
          </div>
        </section>

        <section id="contact" className="border-t-2 border-red-500/25 bg-neutral-950/80 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-center text-4xl uppercase text-white sm:text-5xl">
              Get in touch
            </h2>
            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              <div className="rounded-[2rem] border-2 border-red-500/30 bg-[#070709] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl uppercase text-red-400">Work with us</h3>
                  <p className="mt-3 text-sm text-neutral-400">
                    Custom plugins, server systems and collaborations.
                  </p>
                </div>
                <Link
                  href="/"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl border border-red-500/45 bg-red-600/90 px-5 py-3 font-display text-xs uppercase tracking-wider text-white transition hover:bg-red-500"
                >
                  Open Links ↗
                </Link>
              </div>

              <div className="rounded-[2rem] border-2 border-red-500/30 bg-[#070709] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl uppercase text-red-400">Marketplace</h3>
                  <p className="mt-3 text-sm text-neutral-400">
                    Browse our released plugins and resources on BuiltByBit.
                  </p>
                </div>
                <a
                  href="https://builtbybit.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl border border-red-500/40 bg-neutral-900 px-5 py-3 font-display text-xs uppercase tracking-wider text-white transition hover:border-red-400"
                >
                  BuiltByBit ↗
                </a>
              </div>

              <div className="rounded-[2rem] border-2 border-red-500/30 bg-[#070709] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl uppercase text-red-400">Need a hand?</h3>
                  <p className="mt-3 text-sm text-neutral-400">
                    For support and updates, join our community channels.
                  </p>
                </div>
                <Link
                  href="/"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl border border-red-500/40 bg-neutral-900 px-5 py-3 font-display text-xs uppercase tracking-wider text-white transition hover:border-red-400"
                >
                  Join Discord ↗
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-red-500/20 bg-[#070709] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-neutral-500">
            © 2026 Inv1c Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs uppercase tracking-wider text-neutral-400">
            <a href="#work" className="hover:text-red-400 transition">Projects</a>
            <a href="#about" className="hover:text-red-400 transition">About</a>
            <Link href="/" className="hover:text-red-400 transition">Link-in-bio</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
