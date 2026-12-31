'use client';

import { useState } from 'react';
import { NavTab } from './TopNav';

const NEWS_POSTS = [
  {
    id: 1,
    tag: 'ANNOUNCEMENT',
    title: 'Invic Studio v2.0 — AI & Automated WorldGen Engine',
    date: 'Dec 30, 2026',
    excerpt:
      'Presentamos la nueva arquitectura modular de IA integrada dentro de Minecraft con generación automática de estructuras y eventos en tiempo real.',
  },
  {
    id: 2,
    tag: 'PLUGIN',
    title: 'Teams Plugin: 15+ Gameplay Events Ready for Release',
    date: 'Dec 22, 2026',
    excerpt:
      'Nuevas mecánicas competitivas, HUDs interactivos y sincronización con Discord listas para el lanzamiento oficial.',
  },
  {
    id: 3,
    tag: 'CHANGELOG',
    title: 'Performance Patch #14 — Async Chunk Handling',
    date: 'Dec 15, 2026',
    excerpt:
      'Reducción del uso de CPU en eventos masivos y mejoras en el renderizado de hologramas y entidades dinámicas.',
  },
];

const ITEMS_LIST = [
  { name: 'Vanguard Core', tier: 'MYTHIC', type: 'Engine', level: '100', color: 'text-[#d946ef]' },
  { name: 'Auto-Builder Mk.IV', tier: 'FABLED', type: 'AI Module', level: '92', color: 'text-[#ef4444]' },
  { name: 'HUD Weaver Pro', tier: 'LEGENDARY', type: 'UI Pack', level: '85', color: 'text-[#38bdf8]' },
  { name: 'World Architect', tier: 'RARE', type: 'Generator', level: '78', color: 'text-[#facc15]' },
  { name: 'Async Profiler', tier: 'UNIQUE', type: 'Utility', level: '64', color: 'text-[#4ade80]' },
  { name: 'Teams Event Kit', tier: 'LEGENDARY', type: 'Plugin', level: '95', color: 'text-[#38bdf8]' },
];

const CLASSES_LIST = [
  {
    id: 'warrior',
    name: 'Warrior',
    role: 'Vanguard & Systems',
    damage: 4,
    defense: 5,
    range: 2,
    spells: 3,
    desc: 'Base sólida y arquitectura de alto rendimiento diseñada para aguantar servidores con cientos de jugadores simultáneos.',
  },
  {
    id: 'mage',
    name: 'Mage',
    role: 'AI & Automation',
    damage: 3,
    defense: 3,
    range: 4,
    spells: 5,
    desc: 'Inteligencia artificial integrada y automatización inteligente de construcciones y eventos dinámicos.',
  },
  {
    id: 'archer',
    name: 'Archer',
    role: 'Precision & UI',
    damage: 5,
    defense: 2,
    range: 5,
    spells: 3,
    desc: 'Interfaces milimétricas, resource packs optimizados y HUDs reactivos con latencia cero.',
  },
  {
    id: 'assassin',
    name: 'Assassin',
    role: 'Speed & Scaling',
    damage: 5,
    defense: 2,
    range: 1,
    spells: 4,
    desc: 'Ejecución asíncrona ultrarrápida y optimización de TPS para que ningún evento frene tu servidor.',
  },
  {
    id: 'shaman',
    name: 'Shaman',
    role: 'WorldGen & Events',
    damage: 4,
    defense: 2,
    range: 4,
    spells: 5,
    desc: 'Control total del entorno con más de 15 eventos interactivos y arenas que se generan solas.',
  },
];

interface SecondaryViewsProps {
  tab: NavTab;
  onCopyIp: () => void;
  copiedIp: boolean;
}

export default function SecondaryViews({
  tab,
  onCopyIp,
  copiedIp,
}: SecondaryViewsProps) {
  const [selectedClass, setSelectedClass] = useState(CLASSES_LIST[0].id);
  const [itemSearch, setItemSearch] = useState('');

  /* HOME */
  if (tab === 'home') {
    return (
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col bg-[#2c2219]">
        {/* Hero a pantalla completa estilo Wynncraft */}
        <section className="relative flex min-h-[calc(100svh-56px)] flex-col items-center justify-between overflow-hidden border-b-4 border-[#2a231c] bg-[linear-gradient(180deg,#5b9ea6_0%,#7bb3b8_35%,#4a7a5c_70%,#2a3b2c_100%)] px-6 pb-16 pt-0 text-center">
          {/* Barra de IP pegada arriba */}
          <button
            type="button"
            onClick={onCopyIp}
            className="z-20 flex items-center gap-2 rounded-b-sm border-x-2 border-b-2 border-[#2a231c] bg-[#b9a684] px-6 py-1.5 text-xs font-bold text-[#2a231c] shadow-[0_2px_0_#1e1914] transition hover:bg-[#c8b695] active:translate-y-[1px]"
          >
            <span className="font-mono">
              {copiedIp ? 'Copied!' : 'play.wynncraft.com'}
            </span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-3.5 w-3.5">
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          </button>

          {/* Capas visuales placeholder (fondo / paisaje) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_bottom,#1d2d1f_0%,transparent_75%)] opacity-80" />

          {/* Bloque central: Logo + Subtítulo */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-8">
            <h1 className="text-5xl font-black tracking-tight text-[#b7e266] drop-shadow-[0_4px_0_#2a231c] sm:text-7xl">
              WYNN<span className="text-[#f5c84c]">CRAFT</span>
            </h1>
            <p className="mt-2 text-xl font-black tracking-wide text-[#3b2f23] drop-shadow-[0_2px_0_rgba(255,255,255,0.25)] sm:text-3xl">
              The Minecraft MMORPG
            </p>

            {/* Botones compactos como en la original */}
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onCopyIp}
                className="rounded-sm border-2 border-[#2a231c] bg-[#a3d94f] px-5 py-2 text-[11px] font-black uppercase tracking-wider text-[#2a231c] shadow-[inset_0_2px_0_rgba(255,255,255,0.45),0_2px_0_#1e1914] transition hover:brightness-105 active:translate-y-[1px]"
              >
                Begin Your Journey
              </button>
              <a
                href="/links"
                className="rounded-sm border-2 border-[#2a231c] bg-[#2a5c8a] px-5 py-2 text-[11px] font-black uppercase tracking-wider text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.25),0_2px_0_#1e1914] transition hover:brightness-110 active:translate-y-[1px]"
              >
                Latest Expansion
              </a>
            </div>
          </div>

          <div className="h-4" />
        </section>

        {/* Secciones inferiores que aparecen al bajar */}
        <section className="grid grid-cols-1 gap-4 border-b-4 border-[#2a231c] bg-[#b9a684] p-6 md:grid-cols-3">
          {[
            { title: 'Vast Open World', desc: 'Explore custom provinces, cities, dungeons and secret areas.' },
            { title: 'Unique Classes', desc: 'Master 5 playable classes with custom spells and archetypes.' },
            { title: 'Quests & Raids', desc: 'Complete over 100 story quests and team up for endgame raids.' },
          ].map((feat) => (
            <div
              key={feat.title}
              className="rounded-sm border-2 border-[#2a231c] bg-[#48382a] p-5 text-[#f4ebd4] shadow-[0_3px_0_#1e1914]"
            >
              <h3 className="text-base font-black uppercase text-[#fff2a8]">
                {feat.title}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-[#e5d5b0]">
                {feat.desc}
              </p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-4 bg-[#5c4836] p-6 md:grid-cols-3">
          {NEWS_POSTS.map((post) => (
            <div
              key={post.id}
              className="flex flex-col justify-between rounded-sm border-2 border-[#2a231c] bg-[#48382a] p-4 text-[#f4ebd4] shadow-[0_3px_0_#1e1914]"
            >
              <div>
                <span className="inline-block rounded-xs border border-[#2a231c] bg-[#fff2a8] px-2 py-0.5 text-[10px] font-black text-[#2a231c]">
                  {post.tag}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#f8e7b4]">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#cbb896]">{post.excerpt}</p>
              </div>
              <div className="mt-4 text-[11px] font-bold text-[#a08d6c]">
                {post.date}
              </div>
            </div>
          ))}
        </section>
      </main>
    );
  }

  /* NEWS */
  if (tab === 'news') {
    return (
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col bg-[#5c4836] px-4 pb-8 pt-0 sm:px-6">
        <div className="mb-5 flex justify-center">
          <button
            type="button"
            onClick={onCopyIp}
            className="flex items-center gap-2 rounded-b-sm border-x-2 border-b-2 border-[#2a231c] bg-[#b9a684] px-6 py-1.5 text-xs font-bold text-[#2a231c] shadow-[0_2px_0_#1e1914] transition hover:bg-[#c8b695] active:translate-y-[1px]"
          >
            <span className="font-mono">
              {copiedIp ? 'Copied!' : 'play.wynncraft.com'}
            </span>
          </button>
        </div>

        <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
          <div className="flex items-center justify-between border-b-2 border-[#2a231c]/40 pb-2">
            <h2 className="text-xl font-black uppercase tracking-wider text-[#fff2a8]">
              Latest News
            </h2>
            <span className="text-xs font-bold uppercase tracking-wide text-[#e5d5b0]">
              Announcements & Changelogs
            </span>
          </div>

          {NEWS_POSTS.map((post) => (
            <article
              key={post.id}
              className="flex flex-col gap-2 rounded-sm border-2 border-[#2a231c] bg-[#48382a] p-5 text-[#f4ebd4] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_3px_0_#1e1914] transition hover:-translate-y-0.5 hover:bg-[#524030]"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-xs border border-[#2a231c] bg-[#fff2a8] px-2 py-0.5 font-black text-[#2a231c] shadow-[0_1px_0_#1e1914]">
                  {post.tag}
                </span>
                <span className="font-bold text-[#b9a684]">{post.date}</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#f8e7b4]">
                {post.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#e5d5b0]">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </main>
    );
  }

  /* COMMUNITY */
  if (tab === 'community') {
    return (
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col bg-[#5c4836] px-4 pb-8 pt-0 sm:px-6">
        <div className="mb-5 flex justify-center">
          <button
            type="button"
            onClick={onCopyIp}
            className="flex items-center gap-2 rounded-b-sm border-x-2 border-b-2 border-[#2a231c] bg-[#b9a684] px-6 py-1.5 text-xs font-bold text-[#2a231c] shadow-[0_2px_0_#1e1914] transition hover:bg-[#c8b695] active:translate-y-[1px]"
          >
            <span className="font-mono">
              {copiedIp ? 'Copied!' : 'play.wynncraft.com'}
            </span>
          </button>
        </div>

        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { name: 'Discord Server', desc: 'Soporte directo, teasers y lanzamientos de plugins.', cta: 'Open Discord', href: '/links' },
            { name: 'BuiltByBit', desc: 'Fichas oficiales de productos y descargas comerciales.', cta: 'View Store', href: '/builtbybit' },
            { name: 'Wiki & Docs', desc: 'Documentación técnica, comandos y configuración.', cta: 'Read Docs', href: '/links' },
          ].map((box) => (
            <div
              key={box.name}
              className="flex flex-col justify-between rounded-sm border-4 border-[#2a231c] bg-[#b9a684] p-5 text-[#2a231c] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_3px_0_#1e1914]"
            >
              <div>
                <h3 className="text-lg font-black uppercase">{box.name}</h3>
                <p className="mt-2 text-sm font-semibold text-[#4a3e31]">
                  {box.desc}
                </p>
              </div>
              <a
                href={box.href}
                className="mt-6 block rounded-sm border-2 border-[#2a231c] bg-[#362c23] py-2 text-center text-xs font-extrabold uppercase tracking-wider text-[#fff2a8] shadow-[0_2px_0_#1e1914] transition hover:bg-[#4a3c30] active:translate-y-[1px]"
              >
                {box.cta}
              </a>
            </div>
          ))}
        </div>
      </main>
    );
  }

  /* ITEMS */
  if (tab === 'items') {
    const tiers = ['ALL', 'MYTHIC', 'FABLED', 'LEGENDARY', 'RARE', 'UNIQUE'];
    const filtered = ITEMS_LIST.filter((i) => {
      const matchesName = i.name.toLowerCase().includes(itemSearch.toLowerCase());
      const matchesTier = selectedTier === 'ALL' || i.tier === selectedTier;
      return matchesName && matchesTier;
    });

    return (
      <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 bg-[#3d3126] lg:grid-cols-[320px_1fr]">
        {/* Panel izquierdo de filtros */}
        <aside className="flex flex-col gap-4 border-r-4 border-[#2a231c] bg-[#b9a684] p-4">
          <div className="rounded-sm border-2 border-[#2a231c] bg-[#9b8c76] p-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.18)]">
            <div className="text-[10px] font-black uppercase tracking-wider text-[#f4ebd4]">
              Search Items
            </div>
            <input
              type="text"
              value={itemSearch}
              onChange={(e) => setItemSearch(e.target.value)}
              placeholder="Filter by name..."
              className="mt-1 w-full bg-transparent text-sm font-bold text-[#2a231c] outline-none placeholder:text-[#4f4335]"
            />
          </div>

          <div>
            <div className="mb-2 text-[11px] font-black uppercase tracking-wider text-[#4a3e31]">
              Rarity / Tier
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {tiers.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`rounded-sm border-2 border-[#2a231c] px-2 py-2 text-left text-[10px] font-extrabold uppercase shadow-[0_2px_0_#1e1914] transition active:translate-y-[1px] ${
                    selectedTier === tier
                      ? 'bg-[#fff2a8] text-[#2a231c]'
                      : 'bg-[#7f6e59] text-[#f4ebd4] hover:bg-[#917e66]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Derecha: Pestaña IP + Tarjetas */}
        <section className="flex flex-col px-4 pb-6 pt-0 sm:px-6">
          <div className="mb-4 flex justify-center">
            <button
              type="button"
              onClick={onCopyIp}
              className="flex items-center gap-2 rounded-b-sm border-x-2 border-b-2 border-[#2a231c] bg-[#b9a684] px-6 py-1.5 text-xs font-bold text-[#2a231c] shadow-[0_2px_0_#1e1914] transition hover:bg-[#c8b695] active:translate-y-[1px]"
            >
              <span className="font-mono">
                {copiedIp ? 'Copied!' : 'play.wynncraft.com'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-sm border-2 border-[#2a231c] bg-[#241c15] p-4 text-[#f4ebd4] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_3px_0_#140f0b] transition hover:-translate-y-0.5"
              >
                <div>
                  <div className={`text-base font-black ${item.color}`}>
                    {item.name}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#b9a684]">
                    {item.tier} · {item.type}
                  </div>
                </div>
                <div className="mt-4 border-t border-[#3d3126] pt-2 text-xs font-mono text-[#e5d5b0]">
                  Combat Lv. Min: {item.level}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  /* CLASSES */
  const activeClass =
    CLASSES_LIST.find((c) => c.id === selectedClass) || CLASSES_LIST[0];

  return (
    <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 bg-[#48382a] lg:grid-cols-[280px_1fr]">
      <aside className="flex flex-col gap-2 border-r-4 border-[#2a231c] bg-[#b9a684] p-4">
        <div className="mb-1 text-[11px] font-black uppercase tracking-wider text-[#4a3e31]">
          Choose a Class
        </div>
        {CLASSES_LIST.map((cls) => (
          <button
            key={cls.id}
            type="button"
            onClick={() => setSelectedClass(cls.id)}
            className={`rounded-sm border-2 border-[#2a231c] px-4 py-3 text-left text-sm font-black uppercase shadow-[0_2px_0_#1e1914] transition active:translate-y-[1px] ${
              selectedClass === cls.id
                ? 'bg-[#fff2a8] text-[#2a231c]'
                : 'bg-[#7f6e59] text-[#f4ebd4] hover:bg-[#917e66]'
            }`}
          >
            <div>{cls.name}</div>
            <div className="text-[10px] font-bold opacity-80">{cls.role}</div>
          </button>
        ))}
      </aside>

      <section className="flex flex-col px-6 pb-8 pt-0 text-[#f4ebd4]">
        <div className="mb-6 flex justify-center">
          <button
            type="button"
            onClick={onCopyIp}
            className="flex items-center gap-2 rounded-b-sm border-x-2 border-b-2 border-[#2a231c] bg-[#b9a684] px-6 py-1.5 text-xs font-bold text-[#2a231c] shadow-[0_2px_0_#1e1914] transition hover:bg-[#c8b695] active:translate-y-[1px]"
          >
            <span className="font-mono">
              {copiedIp ? 'Copied!' : 'play.wynncraft.com'}
            </span>
          </button>
        </div>

        <div className="my-auto flex flex-col justify-center gap-4">
          <h2 className="text-4xl font-black uppercase tracking-tight text-[#fff2a8] drop-shadow-[0_3px_0_#2a231c]">
            {activeClass.name}
          </h2>
          <div className="text-xs font-bold uppercase tracking-widest text-[#b9a684]">
            {activeClass.role}
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#e5d5b0]">
            {activeClass.desc}
          </p>
          <div className="mt-2 grid max-w-md grid-cols-2 gap-3 text-xs font-bold uppercase">
            <div className="rounded-sm border-2 border-[#2a231c] bg-[#362c23] p-3 shadow-[0_2px_0_#1e1914]">
              <div className="text-[10px] text-[#b9a684]">Damage</div>
              <div className="mt-1 text-sm text-[#f5c84c]">{'★'.repeat(activeClass.damage)}</div>
            </div>
            <div className="rounded-sm border-2 border-[#2a231c] bg-[#362c23] p-3 shadow-[0_2px_0_#1e1914]">
              <div className="text-[10px] text-[#b9a684]">Defense</div>
              <div className="mt-1 text-sm text-[#69b55c]">{'★'.repeat(activeClass.defense)}</div>
            </div>
            <div className="rounded-sm border-2 border-[#2a231c] bg-[#362c23] p-3 shadow-[0_2px_0_#1e1914]">
              <div className="text-[10px] text-[#b9a684]">Range</div>
              <div className="mt-1 text-sm text-[#38bdf8]">{'★'.repeat(activeClass.range)}</div>
            </div>
            <div className="rounded-sm border-2 border-[#2a231c] bg-[#362c23] p-3 shadow-[0_2px_0_#1e1914]">
              <div className="text-[10px] text-[#b9a684]">Spells</div>
              <div className="mt-1 text-sm text-[#d946ef]">{'★'.repeat(activeClass.spells)}</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
