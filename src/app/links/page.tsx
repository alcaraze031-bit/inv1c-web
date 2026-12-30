import { LaunchCountdown } from "@/components/LaunchCountdown"
import { Suspense } from 'react'
import { supabase } from '@/lib/supabase'
import HologramBackdrop from '@/components/HologramBackdrop'
import ReactiveLink from '@/components/ReactiveLink'
import ContactDropdown from '@/components/ContactDropdown'

async function LinkBioContent() {
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .limit(1)
    .single()

  const { data: links } = await supabase
    .from('social_links')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  const { data: blocks } = await supabase
    .from('blocks')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  const avatarSrc = profile?.avatar_url || '/logo-ic.png'

  return (
    <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-6">
      {/* Avatar IC con halo rojo y glitch al hover */}
      <div className="ic-glitch-hover relative w-28 h-28 rounded-2xl bg-neutral-950/90 border border-red-500/45 shadow-[0_0_35px_rgba(239,68,68,0.28)] overflow-hidden flex items-center justify-center">
        <img
          src={avatarSrc}
          alt={profile?.display_name || 'Inv1c'}
          className="ic-glitch-layer w-full h-full object-cover"
        />
      </div>

      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-[0_0_14px_rgba(239,68,68,0.35)]">
          {profile?.display_name || 'Inv1c'}
        </h1>
        <p className="text-sm text-red-300/80">
          @{profile?.username || 'Inv1c'}
        </p>
        {profile?.bio && (
          <p className="text-sm pt-2 font-display ic-bio-shimmer tracking-[0.06em] whitespace-pre-line">{profile.bio}</p>
        )}
      </div>

      {/* Redes en píldora reactivas */}
      {links && links.length > 0 && (
        <div className="w-full flex flex-col gap-3">
          {links.filter((link) => !/correo|email|mail/i.test(link.title || "") && !(link.url || "").startsWith("mailto:")).map((link) => (
            <ReactiveLink
              key={link.id}
              href={link.url}
              external={!link.url.startsWith('mailto:')}
             className="w-full py-4 px-5 rounded-xl border border-red-500/25 bg-neutral-950/75 backdrop-blur-md text-white font-display uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center hover:border-red-400/60 transition">
              {link.platform || link.title}
            </ReactiveLink>
          ))}
        </div>
      )}

      {/* Bloques principales */}
        <div className="w-full mt-6 mb-2 text-center">
          <h2 className="font-display text-xs uppercase tracking-[0.22em] text-red-200/80">
            {/* Buy the pluggin */}
          </h2>
        </div>
      <div className="w-full"><LaunchCountdown targetDate="2027-01-10T18:00:00+01:00" pluginName="TeamsPlugin" /></div>
        <div className="w-full flex flex-col gap-3 mb-7">
        {blocks && blocks.length > 0 ? (
          blocks.map((block) => {
            if (block.type === 'divider') {
              return (
                <div
                  key={block.id}
                  className="pt-4 pb-1 text-center text-xs uppercase tracking-widest text-red-300/70 font-semibold"
                >
                  {block.title}
                </div>
              )
            }

            if (block.url) {
              return (
                <ReactiveLink
                  key={block.id}
                  href={block.url}
                  external={true}
                  className={`w-full py-4 px-5 rounded-xl border backdrop-blur-md text-center block ${
                    block.is_featured
                      ? 'bg-red-600/90 text-white border-red-400/70 shadow-[0_0_28px_rgba(220,38,38,0.35)]'
                      : 'bg-neutral-950/75 text-white border-red-500/25'
                  }`}
                >
                  <div className="font-display uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    <span>{block.title}</span>
                    <span className="text-xs opacity-75">↗</span>
                  </div>
                  {block.subtitle && (
                    <div
                      className={`text-xs mt-0.5 ${
                        block.is_featured ? 'text-red-100' : 'text-neutral-400'
                      }`}
                    >
                      {block.subtitle}
                    </div>
                  )}
                </ReactiveLink>
              )
            }

            return (
              <div
                key={block.id}
                className="w-full py-3.5 px-5 rounded-xl bg-neutral-950/70 backdrop-blur-md border border-neutral-800 text-center"
              >
                <div className="font-semibold text-sm">{block.title}</div>
                {block.subtitle && (
                  <div className="text-xs text-neutral-400 mt-0.5">
                    {block.subtitle}
                  </div>
                )}
              </div>
            )
          })
        ) : (
          <div className="text-center text-sm text-neutral-400 border border-dashed border-red-500/30 rounded-xl p-6 bg-neutral-950/60">
            No hay bloques activos todavía en la tabla blocks.
          </div>
        )}
      </div>

      {links && links.length > 0 && (
          <div className="w-full mt-4">
            <ContactDropdown />
          </div>
        )}
    </div>
  )
}

export default function Home() {
  return (
    <main className="relative min-h-screen text-white flex flex-col items-center py-16 px-4 overflow-x-hidden">
      <HologramBackdrop />
      <Suspense
        fallback={
          <div className="relative z-10 text-sm text-red-200/80">
            Cargando perfil...
          </div>
        }
      >
        <LinkBioContent />
      </Suspense>
    </main>
  )
}
