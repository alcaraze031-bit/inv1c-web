"use client";

import { useEffect, useState } from "react";

const GLITCH_TOKENS = ["??", "--", "ER", "00", "99", "XX", "##"];

function randomDigits() {
  return String(Math.floor(Math.random() * 100)).padStart(2, "0");
}

function randomToken() {
  return Math.random() < 0.22
    ? GLITCH_TOKENS[Math.floor(Math.random() * GLITCH_TOKENS.length)]
    : randomDigits();
}

export function LaunchCountdown(_props?: { targetDate?: string; pluginName?: string }) {
  const [slots, setSlots] = useState([
    { u: "Days", v: "--" },
    { u: "Hours", v: "--" },
    { u: "Mins", v: "--" },
    { u: "Secs", v: "--" },
  ]);
  const [progress, setProgress] = useState(42);
  const [statusLabel, setStatusLabel] = useState("ERR_DATE_CORRUPTED");

  useEffect(() => {
    const interval = setInterval(() => {
      setSlots([
        { u: "Days", v: randomToken() },
        { u: "Hours", v: randomToken() },
        { u: "Mins", v: randomToken() },
        { u: "Secs", v: randomToken() },
      ]);
      setProgress(Math.floor(Math.random() * 96) + 2);
      setStatusLabel(
        Math.random() < 0.15 ? "SIGNAL_LOST" : "ERR_DATE_CORRUPTED"
      );
    }, 85);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full max-w-md mx-auto">
      <div className="rounded-2xl border border-white/10 bg-black/50 p-4 backdrop-blur-md">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2 text-[#fb7185]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#e11d48] shadow-[0_0_8px_#e11d48]" />
            Launch Sequence
          </span>
          <span className="text-zinc-500">{statusLabel}</span>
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
            <span className="text-[#fb7185]">{progress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9f1239] via-[#e11d48] to-[#fb7185] shadow-[0_0_10px_rgba(225,29,72,0.8)] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* CTA message */}
        <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
          Follow our <span className="text-[#fb7185]">socials below</span> to uncover the launch date
        </p>
      </div>
    </section>
  );
}

export default LaunchCountdown;
