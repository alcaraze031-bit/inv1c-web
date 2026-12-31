import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#0a0a0c] px-6 py-16 text-[#f4f4f5]">
      {/* Fondo sutil en tono oscuro con acento rojo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(190,18,60,0.22),transparent_55%)]" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Emblema / Marca */}
        <span className="mb-3 inline-block rounded-full border border-[#fb7185]/30 bg-[#be123c]/15 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-[#fb7185] uppercase">
          Invic Studio
        </span>

        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
          INV1C
        </h1>
        <p className="mt-2 text-sm text-[#a1a1aa]">
          Custom Minecraft plugins built for performance and real gameplay.
        </p>

        {/* Presentación del primer plugin */}
        <div className="mt-8 w-full rounded-xl border border-white/10 bg-white/[0.04] p-6 text-left backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold tracking-wider text-[#fb7185] uppercase">
              First Release
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#e4e4e7]">
              Jan 2027
            </span>
          </div>

          <h2 className="mt-2 text-xl font-extrabold text-white">
            Teams Plugin
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4d8]">
            Competitive team system featuring 15+ dynamic gameplay events, ready to drop into your server.
          </p>
        </div>

        {/* Botones principales estilo Linktree */}
        <div className="mt-6 flex w-full flex-col gap-3">
          <Link
            href="/builtbybit"
            className="flex w-full items-center justify-center rounded-xl bg-[#be123c] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#e11d48]"
          >
            Ver en BuiltByBit
          </Link>

          <Link
            href="/links"
            className="flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/[0.1]"
          >
            Join Discord & Socials
          </Link>
        </div>
      </div>
    </main>
  );
}
