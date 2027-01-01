"use client";

import { useEffect, useState } from "react";

interface GlitchCountdownProps {
  label?: string;
  message?: string;
}

export function GlitchCountdown({
  label = "TEAMSPLUGIN // RELEASE DATE",
  message = "Stay tuned on our socials for the official release date.",
}: GlitchCountdownProps) {
  const [digits, setDigits] = useState({
    days: "??",
    hours: "??",
    mins: "??",
    secs: "??",
  });

  useEffect(() => {
    const rand = () => Math.floor(Math.random() * 99).toString().padStart(2, "0");
    const interval = setInterval(() => {
      setDigits({
        days: rand(),
        hours: rand(),
        mins: rand(),
        secs: rand(),
      });
    }, 90);

    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "DAYS", value: digits.days },
    { label: "HOURS", value: digits.hours },
    { label: "MINS", value: digits.mins },
    { label: "SECS", value: digits.secs },
  ];

  return (
    <div className="w-full rounded-xl border border-red-500/20 bg-black/40 p-5 text-center backdrop-blur-sm">
      <p className="font-display mb-4 text-xs uppercase tracking-[0.22em] text-red-200/80">
        {label}
      </p>

      <div className="grid grid-cols-4 gap-3">
        {units.map((u) => (
          <div
            key={u.label}
            className="flex flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5 py-3"
          >
            <span className="font-mono text-2xl font-bold tracking-wider text-red-400 animate-pulse sm:text-3xl">
              {u.value}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/50">
              {u.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs tracking-wide text-white/60">
        {message}
      </p>
    </div>
  );
}
