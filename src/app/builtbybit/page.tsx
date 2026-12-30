import Link from "next/link";
import { LaunchCountdown } from "@/components/LaunchCountdown";

export default function BuiltByBitCountdownPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#09090b] text-white flex flex-col items-center justify-center px-6 py-16">
      {/* Fondo: resplandor radial rojo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(220, 38, 38, 0.22) 0%, rgba(127, 29, 29, 0.08) 38%, transparent 72%)",
        }}
      />

      {/* Fondo: cuadrícula sutil difuminada */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(circle at center, black 35%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 35%, transparent 80%)",
        }}
      />

      {/* Viñeta oscura en bordes */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]" />

      {/* Botón volver */}
      <Link
        href="/links"
        className="absolute top-6 left-6 z-20 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.18em] text-zinc-300 backdrop-blur-md transition hover:border-red-500/40 hover:text-white"
      >
        ← Back
      </Link>

      {/* Contenido principal */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-red-200 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          BuiltByBit Release
        </div>

        <h1 className="font-display mb-3 text-3xl font-bold uppercase tracking-[0.14em] text-white sm:text-5xl">
          TeamsPlugin
        </h1>

        <p className="mb-10 max-w-md text-xs uppercase tracking-[0.2em] text-zinc-400 sm:text-sm">
          15+ gameplay events · Launching January 10, 2027
        </p>

        {/* Tarjeta translúcida con el contador */}
        <div className="w-full rounded-2xl border border-red-500/20 bg-neutral-950/60 p-6 shadow-[0_0_80px_rgba(220,38,38,0.12)] backdrop-blur-xl sm:p-10">
          <LaunchCountdown
            targetDate="2027-01-10T18:00:00+01:00"
            pluginName="TeamsPlugin"
          />
        </div>
      </div>
    </main>
  );
}
