"use client";

import { useEffect, useState } from "react";

interface LaunchCountdownProps {
  targetDate?: string;
  pluginName?: string;
}

const INITIAL_SLOTS = [
  { u: "Days", v: "--" },
  { u: "Hours", v: "--" },
  { u: "Mins", v: "--" },
  { u: "Secs", v: "--" },
];

function getTimeLeft(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const pad = (n: number) => String(n).padStart(2, "0");

  return [
    { u: "Days", v: pad(days) },
    { u: "Hours", v: pad(hours) },
    { u: "Mins", v: pad(minutes) },
    { u: "Secs", v: pad(seconds) },
  ];
}

export function LaunchCountdown({
  targetDate = "2027-01-10T18:00:00+01:00",
  pluginName,
}: LaunchCountdownProps) {
  const [slots, setSlots] = useState(INITIAL_SLOTS);

  useEffect(() => {
    setSlots(getTimeLeft(targetDate));
    const interval = setInterval(() => {
      setSlots(getTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="w-full rounded-xl border border-white/10 bg-black/40 p-5 text-center backdrop-blur-sm">
      {pluginName ? (
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          {pluginName}
        </p>
      ) : null}

      <div className="grid grid-cols-4 gap-3">
        {slots.map((slot) => (
          <div
            key={slot.u}
            className="flex flex-col items-center rounded-lg border border-white/10 bg-white/5 py-3"
          >
            <span className="font-mono text-2xl font-bold tabular-nums tracking-wider text-white sm:text-3xl">
              {slot.v}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-widest text-white/50">
              {slot.u}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LaunchCountdown;
