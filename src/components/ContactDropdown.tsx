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
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback silencioso
    }
  };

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
          <div className="flex flex-col gap-2.5 pb-3 border-b border-white/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">Canal oficial</p>
                <p className="font-semibold text-white">Discord · {discordHandle}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(discordHandle, 'discord')}
                className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
              >
                {copiedKey === 'discord' ? 'Copiado ✓' : 'Copiar'}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400">
              Para soporte rápido mediante tickets, dudas con la comunidad y novedades en directo.
            </p>
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-lg bg-white px-4 py-2.5 text-center text-xs font-semibold text-black transition hover:bg-neutral-200"
            >
              Abrir Discord ↗
            </a>
          </div>

          {/* Support Email */}
          <div className="flex flex-col gap-2.5 pb-3 border-b border-white/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">Soporte técnico</p>
                <p className="font-semibold text-white">{supportEmail}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(supportEmail, 'support')}
                className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
              >
                {copiedKey === 'support' ? 'Copiado ✓' : 'Copiar'}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400">
              Para problemas con plugins, bugs, errores de instalación o configuración, licencias, facturación o pagos y ayuda técnica.
            </p>
            <a
              href={`mailto:${supportEmail}`}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-center text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Enviar correo de soporte ↗
            </a>
          </div>

          {/* Contact Email */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">Consultas generales</p>
                <p className="font-semibold text-white">{contactEmail}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(contactEmail, 'contact')}
                className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
              >
                {copiedKey === 'contact' ? 'Copiado ✓' : 'Copiar'}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400">
              Para consultas generales, alianzas, presupuestos, encargos a medida o prensa.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-center text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Enviar correo general ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactDropdown;
