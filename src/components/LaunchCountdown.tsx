"use client";

import { useEffect, useState } from "react";

function randomDigits() {
  return String(Math.floor(Math.random() * 100)).padStart(2, "0");
}

export function LaunchCountdown(_props?: { targetDate?: string; pluginName?: string }) {
  const [slots, setSlots] = useState([
    { u: "Days", v: "00" },
    { u: "Hours", v: "00" },
    { u: "Mins", v: "00" },
    { u: "Secs", v: "00" },
  ]);
  const [progress, setProgress] = useState(64);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlots([
        { u: "Days", v: randomDigits() },
        { u: "Hours", v: randomDigits() },
        { u: "Mins", v: randomDigits() },
        { u: "Secs", v: randomDigits() },
      ]);
      // Hace que la barra oscile suavemente entre 52% y 78%
      setProgress(Math.floor(52 + Math.random() * 26));
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-red-500/25 bg-black/60 p-5 shadow-[0_0_30px_rgba(220,38,38,0.12)] backdrop-blur-md">
      {/* Línea superior de acento */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />

      {/* Cabecera de estado */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-red-400">
            Launch Signal Encrypted
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
          {progress}%
        </span>
      </div>

      {/* Contadores numéricos */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {slots.map((slot) => (
          <div
            key={slot.u}
            className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] py-3.5 shadow-inner"
          >
            <span className="font-mono text-2xl font-bold tabular-nums tracking-wider text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] sm:text-3xl">
              {slot.v}
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45 sm:text-[10px]">
              {slot.u}
            </span>
          </div>
        ))}
      </div>

      {/* Barra de progreso */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full border border-white/10 bg-white/5 p-[1px]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-500 to-rose-400 shadow-[0_0_12px_rgba(239,68,68,0.65)] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Copy */}
      <p className="mt-4 text-center text-xs leading-relaxed text-white/75 sm:text-sm">
        The launch date is set. Follow{" "}
        <span className="font-semibold text-white">INV1C</span> on social media to
        discover the reveal, sneak peeks, and more.
      </p>
    </div>
  );
}

export default LaunchCountdown;
