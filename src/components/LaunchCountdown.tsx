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

  useEffect(() => {
    const interval = setInterval(() => {
      setSlots([
        { u: "Days", v: randomDigits() },
        { u: "Hours", v: randomDigits() },
        { u: "Mins", v: randomDigits() },
        { u: "Secs", v: randomDigits() },
      ]);
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full rounded-xl border border-white/10 bg-black/40 p-5 text-center backdrop-blur-sm">
      <div className="grid grid-cols-4 gap-3">
        {slots.map((slot) => (
          <div
            key={slot.u}
            className="flex flex-col items-center rounded-lg border border-white/10 bg-white/5 py-3"
          >
            <span className="font-mono text-2xl font-bold tracking-wider text-white sm:text-3xl">
              {slot.v}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-widest text-white/50">
              {slot.u}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-white/70 sm:text-sm">
        The launch date is set. Follow <span className="font-semibold text-white">INV1C</span> on social media to discover the reveal, sneak peeks, and more.
      </p>
    </div>
  );
}

export default LaunchCountdown;
