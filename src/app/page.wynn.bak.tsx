'use client';

import { useState } from 'react';
import StarIntro from '@/components/StarIntro';
import TopNav, { NavTab } from '@/components/TopNav';
import SecondaryViews from '@/components/SecondaryViews';

const STORE_ITEMS = [
  { id: 'ranks', label: 'Ranks', badge: 'TIER' },
  { id: 'crates', label: 'Crates', badge: 'BOX' },
  { id: 'shares', label: 'Shares', badge: 'PRO' },
  { id: 'silverbull', label: 'Silverbull', badge: 'PASS' },
  { id: 'bombs', label: 'Bombs', badge: 'BUFF' },
  { id: 'pets', label: 'Pets', badge: 'COMP' },
  { id: 'giftcards', label: 'Gift Cards', badge: 'CARD' },
];

const PROFESSIONS = [
  'Woodcutting',
  'Mining',
  'Fishing',
  'Farming',
  'Alchemism',
  'Armouring',
  'Cooking',
  'Jeweling',
  'Scribing',
  'Tailoring',
  'Weaponsmithing',
  'Woodworking',
];

const RAIDS = ['NOTG Raid', 'TNA Raid', 'TCC Raid', 'NOL Raid', 'WTP Raid'];

const LEADERBOARD_ROWS = [
  { rank: '#1', name: 'nasan_', content: '1,315', level: '1,705', xp: '388,163,603,294', time: '588 hours', char: 'Shaman' },
  { rank: '#2', name: 'Coyot', content: '1,315', level: '1,705', xp: '268,400,911,477', time: '4,432 hours', char: 'Mage' },
  { rank: '#3', name: 'koprr', content: '1,315', level: '1,705', xp: '221,660,562,298', time: '1,919 hours', char: 'Shaman' },
  { rank: '#4', name: 'muffinsko', content: '1,315', level: '1,705', xp: '101,014,537,183', time: '1,784 hours', char: 'Mage' },
  { rank: '#5', name: 'MrHmar', content: '1,315', level: '1,705', xp: '100,650,993,567', time: '1,817 hours', char: 'Archer' },
  { rank: '#6', name: 'Zeralie', content: '1,315', level: '1,705', xp: '99,890,404,469', time: '1,319 hours', char: 'Mage' },
  { rank: '#7', name: 'N3phyr', content: '1,315', level: '1,705', xp: '57,544,944,784', time: '896 hours', char: 'Mage' },
  { rank: '#8', name: 'souany', content: '1,315', level: '1,705', xp: '37,033,718,528', time: '1,399 hours', char: 'Mage' },
  { rank: '#9', name: 'RealAlex', content: '1,315', level: '1,705', xp: '24,707,732,647', time: '8,521 hours', char: 'Archer' },
  { rank: '#10', name: 'sum00', content: '1,315', level: '1,705', xp: '22,740,825,332', time: '1,383 hours', char: 'Mage' },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTab>('store');
  const [copiedIp, setCopiedIp] = useState(false);
  const [statsCategory, setStatsCategory] = useState<'guild' | 'player' | 'gamemode'>('player');
  const [statsPage, setStatsPage] = useState(1);
  const [statsSearch, setStatsSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Total Content");
  const [mapCoords, setMapCoords] = useState({ x: 0, z: 0 });
  const [showMarkers, setShowMarkers] = useState(true);
  const [mapPanel, setMapPanel] = useState<"none" | "show" | "add">("none");
  const [currency, setCurrency] = useState<"USD" | "EUR">("USD");

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText('play.inv1c.com');
      setCopiedIp(true);
      setTimeout(() => setCopiedIp(false), 1800);
    } catch {
      setCopiedIp(false);
    }
  };

  return (
    <StarIntro nextSectionId="main-content">
      <div
        id="main-content"
        className="flex min-h-full w-full flex-col bg-[#3f3124] text-[#2a231c]"
      >
        <TopNav activeTab={activeTab} onSelectTab={setActiveTab} />

        {/* VISTA: STORE */}
        {activeTab === 'store' && (
          <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-0 lg:grid-cols-[320px_1fr_280px]">
            {/* Columna izquierda: Escaparate */}
            <aside className="relative hidden flex-col justify-end overflow-hidden border-r-4 border-[#2a231c] bg-gradient-to-b from-[#4f3d2d] via-[#3c2f23] to-[#2a2017] p-6 lg:flex">
              <div className="pointer-events-none absolute inset-x-0 top-12 flex flex-col gap-16 px-6 opacity-40">
                <div className="h-3.5 w-full rounded-xs border-2 border-[#1f1812] bg-[#69523d] shadow-[0_3px_0_rgba(0,0,0,0.4)]" />
                <div className="h-3.5 w-full rounded-xs border-2 border-[#1f1812] bg-[#69523d] shadow-[0_3px_0_rgba(0,0,0,0.4)]" />
                <div className="h-3.5 w-full rounded-xs border-2 border-[#1f1812] bg-[#69523d] shadow-[0_3px_0_rgba(0,0,0,0.4)]" />
              </div>

              <div className="relative z-10 flex h-[360px] w-full flex-col items-center justify-center rounded-sm border-2 border-dashed border-[#a08d6c]/50 bg-black/20 p-4 text-center">
                <span className="text-xs font-black tracking-widest text-[#e5d5b0]/80 uppercase">
                  Showcase Slot
                </span>
                <span className="mt-1 text-xs text-[#b9a684]">
                  Personaje / render principal
                </span>
              </div>

              <div className="relative z-10 -mx-6 mt-4 h-14 border-t-4 border-[#2a231c] bg-[#6d533b] shadow-[inset_0_2px_0_rgba(255,255,255,0.14)]" />
            </aside>

            {/* Centro: Pestaña IP + Estantería */}
            <section className="flex flex-col bg-[#5c4836] px-4 pb-6 pt-0 sm:px-6">
              <div className="mb-4 flex justify-center">
                <button
                  type="button"
                  onClick={handleCopyIp}
                  className="flex items-center gap-2 rounded-b-sm border-x-2 border-b-2 border-[#2a231c] bg-[#b9a684] px-6 py-1.5 text-xs font-bold text-[#2a231c] shadow-[0_2px_0_#1e1914] transition hover:bg-[#c8b695] active:translate-y-[1px]"
                >
                  <span className="font-mono">
                    {copiedIp ? 'Copied!' : 'play.wynncraft.com'}
                  </span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-3.5 w-3.5">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-sm border-4 border-[#2a231c] bg-[#48382a] p-5 shadow-[inset_0_4px_14px_rgba(0,0,0,0.45)]">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {STORE_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="group flex flex-col items-center justify-between rounded-sm border-2 border-[#2a231c] bg-[#5a4635] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_3px_0_#211a14] transition hover:-translate-y-0.5 hover:bg-[#69523f] active:translate-y-0"
                    >
                      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-sm border-2 border-[#2a231c] bg-[#3a2d22] text-xs font-black tracking-wider text-[#f8e7b4] transition group-hover:scale-105">
                        {item.badge}
                      </div>
                      <span className="w-full rounded-xs border border-[#2a231c] bg-[#fff2a8] px-2 py-0.5 text-center text-[11px] font-extrabold text-[#2a231c] shadow-[0_2px_0_#2a231c]">
                        • {item.label} •
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-8 rounded-sm border-2 border-[#2a231c] bg-[#9b8c76] px-4 py-5 text-center text-xs font-semibold text-[#2a231c] shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]">
                  Support for store purchases can be found by contacting{' '}
                  <a href="mailto:support@wynncraft.com" className="font-bold underline">
                    support@wynncraft.com
                  </a>
                </div>
              </div>
            </section>

            {/* Derecha: Cuenta + Cesta (SOLO EN STORE) */}
            <aside className="flex flex-col justify-between border-l-4 border-[#2a231c] bg-[#b9a684] p-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 rounded-sm border-2 border-[#2a231c] bg-[#362c23] p-2.5 text-[#f4ebd4] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xs border border-[#5e4d3e] bg-[#1f1914] text-lg font-black">
                    ?
                  </div>
                  <span className="text-sm font-bold">Guest</span>
                </div>

                <button
                  type="button"
                  className="w-full rounded-sm border-2 border-[#2a231c] bg-[#7a6953] py-2 text-xs font-extrabold tracking-wider text-[#f4ebd4] uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_0_#1e1914] transition hover:bg-[#8a7860] active:translate-y-[1px]"
                >
                  Choose Account
                </button>

                <button
                  type="button"
                  onClick={() => setCurrency((c) => (c === 'USD' ? 'EUR' : 'USD'))}
                  className="w-full rounded-sm border-2 border-[#2a231c] bg-[#6e5e4b] p-2.5 text-left text-[#f4ebd4] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_2px_0_#1e1914] transition hover:bg-[#7d6c57]"
                >
                  <div className="text-[10px] font-bold tracking-wider text-[#e5d5b0] uppercase">
                    Change Currency
                  </div>
                  <div className="mt-1 flex items-center justify-between text-sm font-extrabold">
                    <span>{currency === 'USD' ? '($) USD' : '(€) EUR'}</span>
                    <span>▾</span>
                  </div>
                </button>

                <div className="mt-1 flex min-h-[220px] flex-col rounded-sm border-2 border-[#2a231c] bg-[#cbb896] p-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]">
                  <span className="border-b border-[#2a231c]/30 pb-1.5 text-xs font-extrabold tracking-wider text-[#2a231c] uppercase">
                    Basket
                  </span>
                  <div className="flex flex-1 items-center justify-center text-xs font-extrabold tracking-wide text-[#5a4a39] uppercase">
                    Not Logged In
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between px-1 text-xs font-extrabold tracking-wide text-[#2a231c] uppercase">
                  <span>Total:</span>
                  <span>{currency === 'USD' ? '$0' : '0€'}</span>
                </div>
                <button
                  type="button"
                  className="w-full rounded-sm border-2 border-[#2a231c] bg-[#8b7f6e] py-2.5 text-xs font-extrabold tracking-wider text-[#e5d5b0] uppercase shadow-[0_2px_0_#1e1914]"
                >
                  Go to Checkout
                </button>
              </div>
            </aside>
          </main>
        )}

        {/* VISTA: STATS */}
        {activeTab === 'stats' && (
          <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-0 lg:grid-cols-[400px_1fr]">
            {/* Panel izquierdo de filtros */}
            <aside className="flex flex-col gap-4 border-r-4 border-[#2a231c] bg-[#b9a684] p-4">
              {/* 3 Tarjetas de categoría */}
              <div className="grid grid-cols-3 gap-2">
                {(['guild', 'player', 'gamemode'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setStatsCategory(cat)}
                    className={`rounded-sm border-2 border-[#2a231c] px-2 py-5 text-center text-sm font-black capitalize shadow-[inset_0_2px_0_rgba(255,255,255,0.22),0_2px_0_#1e1914] transition active:translate-y-[1px] ${
                      statsCategory === cat
                        ? 'bg-[#69b55c] text-white'
                        : 'bg-[#7f6e59] text-[#f4ebd4] hover:bg-[#917e66]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Buscador */}
              <div className="rounded-sm border-2 border-[#2a231c] bg-[#9b8c76] p-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.18)]">
                <div className="text-[10px] font-black tracking-wider text-[#f4ebd4] uppercase">
                  Search
                </div>
                <input
                  type="text"
                  value={statsSearch}
                  onChange={(e) => setStatsSearch(e.target.value)}
                  placeholder="Type a player / guild name"
                  className="mt-1 w-full bg-transparent text-sm font-bold text-[#2a231c] outline-none placeholder:text-[#4f4335]"
                />
              </div>

              {/* Profession Levels */}
              <div>
                <div className="mb-2 text-[11px] font-black tracking-wider text-[#4a3e31] uppercase">
                  Profession Levels
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {PROFESSIONS.map((prof) => {
                    const isActive = activeFilter === prof;
                    return (
                      <button
                        key={prof}
                        type="button"
                        onClick={() => setActiveFilter(prof)}
                        className={`rounded-sm border-2 border-[#2a231c] px-2 py-2 text-left text-[10px] font-extrabold uppercase shadow-[0_2px_0_#1e1914] transition active:translate-y-[1px] ${
                          isActive
                            ? 'bg-[#fff2a8] text-[#2a231c]'
                            : 'bg-[#8d7d68] text-[#f4ebd4] hover:bg-[#9e8d76]'
                        }`}
                      >
                        {prof}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Raids */}
              <div>
                <div className="mb-2 text-[11px] font-black tracking-wider text-[#4a3e31] uppercase">
                  Raids
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {RAIDS.map((raid) => {
                    const isActive = activeFilter === raid;
                    return (
                      <button
                        key={raid}
                        type="button"
                        onClick={() => setActiveFilter(raid)}
                        className={`rounded-sm border-2 border-[#2a231c] px-2 py-2 text-left text-[10px] font-extrabold uppercase shadow-[0_2px_0_#1e1914] transition active:translate-y-[1px] ${
                          isActive
                            ? 'bg-[#fff2a8] text-[#2a231c]'
                            : 'bg-[#6e5f4f] text-[#f4ebd4] hover:bg-[#7d6d5b]'
                        }`}
                      >
                        {raid}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Panel derecho: Tabla de Leaderboard */}
            <section className="flex flex-col bg-[#3d3126] px-4 pb-6 pt-0 text-[#f4ebd4] sm:px-6">
              <div className="mb-4 flex justify-center">
                <button
                  type="button"
                  onClick={handleCopyIp}
                  className="flex items-center gap-2 rounded-b-sm border-x-2 border-b-2 border-[#2a231c] bg-[#b9a684] px-6 py-1.5 text-xs font-bold text-[#2a231c] shadow-[0_2px_0_#1e1914] transition hover:bg-[#c8b695] active:translate-y-[1px]"
                >
                  <span className="font-mono">{copiedIp ? 'Copied!' : 'play.wynncraft.com'}</span>
                </button>
              </div>

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold tracking-wide uppercase">
                <div>
                  <span className="text-[#f8d775]">{activeFilter}</span> · {statsCategory} leaderboard
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('Total Content');
                    setStatsSearch('');
                  }}
                  className="text-[10px] font-bold text-[#cbb896] underline hover:text-white"
                >
                  Reset filters
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-1.5 text-left text-xs">
                  <thead>
                    <tr className="text-[10px] font-bold tracking-wider text-[#c5b59b] uppercase">
                      <th className="px-2 py-1">Rank</th>
                      <th className="px-2 py-1">Name</th>
                      <th className="px-2 py-1">Content</th>
                      <th className="px-2 py-1">Total Level</th>
                      <th className="px-2 py-1">XP</th>
                      <th className="px-2 py-1">Playtime</th>
                      <th className="px-2 py-1">Character</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LEADERBOARD_ROWS.filter((r) =>
                      r.name.toLowerCase().includes(statsSearch.toLowerCase())
                    ).map((row, idx) => (
                      <tr
                        key={row.name}
                        className={`font-bold ${
                          idx < 6
                            ? 'bg-gradient-to-r from-[#f4e7be] via-[#e2ca8b] to-[#c7ad71] text-[#2a231c]'
                            : 'bg-[#7d684f] text-[#f4ebd4]'
                        }`}
                      >
                        <td className="rounded-l-sm border-y-2 border-l-2 border-[#2a231c] px-2 py-2.5">{row.rank}</td>
                        <td className="border-y-2 border-[#2a231c] px-2 py-2.5 font-mono">{row.name}</td>
                        <td className="border-y-2 border-[#2a231c] px-2 py-2.5">{row.content}</td>
                        <td className="border-y-2 border-[#2a231c] px-2 py-2.5">{row.level}</td>
                        <td className="border-y-2 border-[#2a231c] px-2 py-2.5 font-mono">{row.xp}</td>
                        <td className="border-y-2 border-[#2a231c] px-2 py-2.5">{row.time}</td>
                        <td className="rounded-r-sm border-y-2 border-r-2 border-[#2a231c] px-2 py-2.5">{row.char}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Paginación */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setStatsPage(p)}
                    className={`flex h-8 w-8 items-center justify-center rounded-sm border-2 border-[#2a231c] text-xs font-extrabold shadow-[0_2px_0_#1e1914] transition active:translate-y-[1px] ${
                      statsPage === p
                        ? 'bg-[#fff2a8] text-[#2a231c]'
                        : 'bg-[#544435] text-[#f4ebd4] hover:bg-[#665240]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </section>
          </main>
        )}

        {/* VISTA: MAP */}
        {activeTab === 'map' && (
          <main className="relative flex min-h-[calc(100svh-56px)] w-full flex-1 flex-col bg-[#1b3c52]">
            {/* Lienzo del mapa */}
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.round(((e.clientX - rect.left) / rect.width - 0.5) * 4000);
                const z = Math.round(((e.clientY - rect.top) / rect.height - 0.5) * 4000);
                setMapCoords({ x, z });
              }}
              className="relative flex flex-1 cursor-crosshair items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#2f6653_0%,#1f4b66_58%,#142c3d_100%)] p-8 text-center text-[#f4ebd4]"
            >
              {/* Cuadrícula sutil de mapa */}
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />

              {/* Marcadores de ejemplo si Show está activo */}
              {showMarkers && (
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-[32%] top-[38%] flex items-center gap-1 rounded-xs border border-[#2a231c] bg-[#fff2a8] px-2 py-0.5 text-[10px] font-black text-[#2a231c] shadow-[0_2px_0_#1e1914]">
                    Detlas
                  </div>
                  <div className="absolute left-[58%] top-[28%] flex items-center gap-1 rounded-xs border border-[#2a231c] bg-[#e5d5b0] px-2 py-0.5 text-[10px] font-black text-[#2a231c] shadow-[0_2px_0_#1e1914]">
                    Cinfras
                  </div>
                  <div className="absolute left-[64%] top-[62%] flex items-center gap-1 rounded-xs border border-[#2a231c] bg-[#a3d94f] px-2 py-0.5 text-[10px] font-black text-[#2a231c] shadow-[0_2px_0_#1e1914]">
                    Lutho
                  </div>
                </div>
              )}

              <div className="relative z-10 max-w-md rounded-sm border-2 border-[#2a231c] bg-[#2a231c]/75 px-6 py-4 backdrop-blur-xs">
                <div className="text-2xl font-black tracking-wide text-[#f8d775]">
                  The Province of Wynn
                </div>
                <p className="mt-1 text-xs font-medium text-[#e5d5b0]/90">
                  Lienzo interactivo a pantalla completa listo para tus mapas y coordenadas reales.
                </p>
              </div>

              {/* Panel flotante Show / Add */}
              {mapPanel !== 'none' && (
                <div className="absolute bottom-4 left-4 z-20 w-64 rounded-sm border-2 border-[#2a231c] bg-[#b9a684] p-3 text-left text-[#2a231c] shadow-[0_4px_0_#1e1914]">
                  {mapPanel === 'show' ? (
                    <div className="flex flex-col gap-2">
                      <div className="text-[11px] font-black uppercase tracking-wider">
                        Map Layers
                      </div>
                      <label className="flex cursor-pointer items-center gap-2 text-xs font-bold">
                        <input
                          type="checkbox"
                          checked={showMarkers}
                          onChange={(e) => setShowMarkers(e.target.checked)}
                          className="accent-[#526942]"
                        />
                        Cities & Towns
                      </label>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <div className="text-[11px] font-black uppercase tracking-wider">
                        Add Marker
                      </div>
                      <input
                        type="text"
                        placeholder="Marker name..."
                        className="rounded-sm border-2 border-[#2a231c] bg-[#f4ebd4] px-2 py-1 text-xs font-bold outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setMapPanel('none')}
                        className="rounded-sm border-2 border-[#2a231c] bg-[#69b55c] py-1 text-[11px] font-black uppercase text-white"
                      >
                        Save Pin
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Barra inferior de controles del mapa */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t-4 border-[#2a231c] bg-[#698258] px-4 py-2 text-xs font-extrabold text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.18)]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMapPanel((p) => (p === 'show' ? 'none' : 'show'))}
                  className={`rounded-sm border-2 border-[#2a231c] px-3 py-1 transition active:translate-y-[1px] ${
                    mapPanel === 'show' ? 'bg-[#fff2a8] text-[#2a231c]' : 'bg-[#526942] hover:bg-[#5e784c]'
                  }`}
                >
                  Show
                </button>
                <button
                  type="button"
                  onClick={() => setMapPanel((p) => (p === 'add' ? 'none' : 'add'))}
                  className={`rounded-sm border-2 border-[#2a231c] px-3 py-1 transition active:translate-y-[1px] ${
                    mapPanel === 'add' ? 'bg-[#fff2a8] text-[#2a231c]' : 'bg-[#526942] hover:bg-[#5e784c]'
                  }`}
                >
                  Add
                </button>
              </div>
              <div className="flex items-center gap-3 font-mono">
                <span className="rounded-sm border-2 border-[#2a231c] bg-[#526942] px-3 py-1">
                  X: {mapCoords.x} · Z: {mapCoords.z}
                </span>
                <button
                  type="button"
                  onClick={() => setMapCoords({ x: 0, z: 0 })}
                  className="rounded-sm border-2 border-[#2a231c] bg-[#526942] px-3 py-1 font-sans transition hover:bg-[#5e784c] active:translate-y-[1px]"
                >
                  Center
                </button>
              </div>
            </div>
          </main>
        )}

        {/* RESTO DE PESTAÑAS */}
        {activeTab !== 'store' && activeTab !== 'stats' && activeTab !== 'map' && (
          <SecondaryViews tab={activeTab} onCopyIp={handleCopyIp} copiedIp={copiedIp} />
        )}
      </div>
    </StarIntro>
  );
}
