import Link from "next/link";
import { LaunchCountdown } from "@/components/LaunchCountdown";

export default function BuiltByBitCountdownPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#09090b] text-white flex flex-col items-center justify-center px-6 py-16">
      {/* Botón volver */}
      <Link
        href="/links"
        className="absolute top-6 left-6 z-20 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.18em] text-zinc-300 backdrop-blur-md transition hover:border-red-500/40 hover:text-white"
      >
        ← Back
      </Link>

      {/* Contenido principal */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-red-500/30 bg-red-950/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-red-200 backdrop-blur-md">
          BuiltByBit Release
        </div>

        <h1 className="font-display mb-3 text-3xl font-bold uppercase tracking-[0.14em] text-white sm:text-5xl">
          TeamsPlugin
        </h1>

        <p className="mb-10 max-w-md text-xs uppercase tracking-[0.2em] text-zinc-400 sm:text-sm">
          15+ gameplay events · Launching January 4, 2027 10:00:00 GMT+0100
        </p>

        {/* Tarjeta translúcida con el contador */}
        <div className="w-full rounded-2xl border border-red-500/20 bg-neutral-950/60 p-6 shadow-[0_0_80px_rgba(220,38,38,0.12)] backdrop-blur-xl sm:p-10">
          <LaunchCountdown
            targetDate="2027-01-04T10:00:00+01:00"
            pluginName="TeamsPlugin"
          />
        </div>
      </div>
    </main>
  );
}
