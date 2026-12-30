'use client'

import { useState } from 'react'

type ContactDropdownProps = {
  discordUrl?: string
  discordHandle?: string
}

export default function ContactDropdown({
  discordUrl = 'https://discord.gg/Xd9wQctFa',
  discordHandle = '@Inv1c',
}: ContactDropdownProps) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(discordHandle)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group relative w-full overflow-hidden py-4 px-5 rounded-xl border border-red-500/30 bg-neutral-950/80 backdrop-blur-md text-white font-semibold text-sm flex items-center justify-between transition hover:border-white/50"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]" />
        <span className="relative flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          Contact us
        </span>
        <span className="relative text-xs text-red-200/80 transition-transform duration-200" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          ▼
        </span>
      </button>

      {open && (
        <div className="mt-2.5 rounded-xl border border-white/15 bg-neutral-950/90 backdrop-blur-md p-4 text-sm text-white flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">Canal oficial</p>
              <p className="font-semibold text-white">Discord · {discordHandle}</p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg border border-white/25 bg-white/10 text-xs font-medium text-white hover:bg-white/20 transition"
            >
              {copied ? 'Copiado ✓' : 'Copiar'}
            </button>
          </div>

          <a
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-lg bg-white text-black font-semibold text-center text-xs hover:bg-neutral-200 transition"
          >
            Abrir Discord ↗
          </a>
        </div>
      )}
    </div>
  )
}
