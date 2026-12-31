'use client';

import Link from 'next/link';
import { useState } from 'react';

export type NavTab =
  | 'home'
  | 'news'
  | 'store'
  | 'community'
  | 'stats'
  | 'items'
  | 'classes'
  | 'map';

interface TopNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'news', label: 'News' },
  { id: 'store', label: 'Store' },
  { id: 'community', label: 'Community' },
  { id: 'stats', label: 'Stats' },
  { id: 'items', label: 'Items' },
  { id: 'classes', label: 'Classes' },
  { id: 'map', label: 'Map' },
];

export default function TopNav({ activeTab, onSelectTab }: TopNavProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-[3px] border-[#2a231c] bg-[#b9a684] px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_0_#1e1914]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 overflow-x-auto">
        {/* Bloque izquierdo: iconos sociales */}
        <div className="hidden shrink-0 items-center gap-1 px-1 text-[#4a3e31] xl:flex">
          <Link
            href="/links"
            aria-label="Discord"
            className="rounded-sm p-1 transition hover:bg-black/10 hover:text-[#231d16]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.028z" />
            </svg>
          </Link>
          <Link
            href="/links"
            aria-label="YouTube"
            className="rounded-sm p-1 transition hover:bg-black/10 hover:text-[#231d16]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </Link>
          <Link
            href="/links"
            aria-label="X"
            className="rounded-sm p-1 transition hover:bg-black/10 hover:text-[#231d16]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </Link>
          <Link
            href="/links"
            aria-label="Links"
            className="rounded-sm p-1 transition hover:bg-black/10 hover:text-[#231d16]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="h-4 w-4"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </Link>
        </div>

        {/* Bloque central: Emblema + 8 pestañas */}
        <nav className="flex flex-1 items-center justify-center gap-1 lg:gap-1.5">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex h-9 shrink-0 items-center justify-center rounded-sm border-2 border-[#2a231c] bg-[#2a5c8a] px-2.5 text-xs font-extrabold tracking-widest text-[#f8e7b4] shadow-[inset_0_2px_0_rgba(255,255,255,0.25),0_2px_0_#1e1914] transition hover:brightness-110 active:translate-y-[1px] lg:px-3 lg:text-sm"
          >
            WYNN
          </button>

          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex h-9 shrink-0 items-center rounded-sm border-2 border-[#2a231c] px-2 text-xs font-bold tracking-tight transition active:translate-y-[1px] lg:px-3 lg:text-sm ${
                  isActive
                    ? 'bg-[#fff2a8] text-[#2a231c] shadow-[inset_0_-2px_0_rgba(0,0,0,0.12),inset_0_2px_0_rgba(255,255,255,0.6),0_2px_0_#1e1914]'
                    : 'bg-[#a08d6c] text-[#2b241c] shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_2px_0_#1e1914] hover:bg-[#b5a17e]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Bloque derecho: Sign In + Lupa */}
        <div className="flex shrink-0 items-center gap-1 lg:gap-1.5">
          <button
            type="button"
            className="flex h-9 items-center gap-1.5 rounded-sm border-2 border-[#2a231c] bg-[#e5d5b0] px-2.5 text-xs font-bold text-[#2a231c] shadow-[inset_0_2px_0_rgba(255,255,255,0.45),0_2px_0_#1e1914] transition hover:bg-[#f0e2c0] active:translate-y-[1px] lg:px-3 lg:text-sm"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-xs bg-[#2a231c] text-xs font-black text-[#e5d5b0]">
              ?
            </span>
            <span className="hidden sm:inline">Sign In</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search"
            className="flex h-9 w-9 items-center justify-center rounded-sm border-2 border-[#2a231c] bg-[#a08d6c] text-[#2a231c] shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_2px_0_#1e1914] transition hover:bg-[#b5a17e] active:translate-y-[1px]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Buscador desplegable */}
      {searchOpen && (
        <div className="mx-auto mt-1.5 max-w-[1440px]">
          <input
            type="text"
            placeholder="Search..."
            autoFocus
            className="w-full rounded-sm border-2 border-[#2a231c] bg-[#f4ebd4] px-3 py-1.5 text-sm font-medium text-[#2a231c] outline-none placeholder:text-[#7c6a52]"
          />
        </div>
      )}
    </header>
  );
}
