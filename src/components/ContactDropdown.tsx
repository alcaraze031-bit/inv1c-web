'use client';

import { useState } from 'react';

interface ContactDropdownProps {
  discordHandle?: string;
  discordUrl?: string;
  supportEmail?: string;
  contactEmail?: string;
}

export function ContactDropdown({
  discordHandle = '@Inv1c',
  discordUrl = 'https://discord.gg/Xd9wQctFa',
  supportEmail = 'support@inv1c.com',
  contactEmail = 'contact@inv1c.com',
}: ContactDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border border-white/15 bg-neutral-950/75 px-5 py-4 text-left backdrop-blur-md transition hover:border-red-500/40"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] transition-transform duration-700 ease-out group-hover:translate-x-full" />
        <span className="relative flex items-center gap-2.5 text-sm font-medium text-white">
          <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          Contact us
        </span>
        <span
          className="relative text-xs text-red-200/80 transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          ▼
        </span>
      </button>

      {open && (
        <div className="mt-2.5 flex flex-col gap-3 rounded-xl border border-white/15 bg-neutral-950/90 p-4 text-sm text-white backdrop-blur-md">
          {/* Discord */}
          <div className="flex flex-col gap-2.5 border-b border-white/10 pb-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">Official channel</p>
              <p className="font-semibold text-white">Discord · {discordHandle}</p>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400">
              For fast ticket support, community questions, and live updates.
            </p>
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-lg bg-white px-4 py-2.5 text-center text-xs font-semibold text-black transition hover:bg-neutral-200"
            >
              Open Discord ↗
            </a>
          </div>

          {/* Support Email */}
          <div className="flex flex-col gap-2.5 border-b border-white/10 pb-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">Technical support</p>
              <p className="font-semibold text-white">{supportEmail}</p>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400">
              For plugin issues, bugs, installation or configuration errors, licenses, billing, payments, and technical help.
            </p>
            <a
              href={`mailto:${supportEmail}`}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-center text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Email support ↗
            </a>
          </div>

          {/* Contact Email */}
          <div className="flex flex-col gap-2.5">
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">General inquiries</p>
              <p className="font-semibold text-white">{contactEmail}</p>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400">
              For general inquiries, partnerships, quotes, custom commissions, or press.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-center text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Send general email ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactDropdown;
