'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  Plus,
  HelpCircle,
  Headphones,
  Calendar,
  MessageSquare,
  Settings,
  Gift,
  Sparkles,
  Crown,
} from 'lucide-react';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { ALL_GAMES } from '@/lib/games-data';
import { loadSessionUser } from '@/lib/session';
import { DEFAULT_COINS_BALANCE, formatCoins } from '@/lib/coins';

const EXTRA_SLUGS = new Set(['lucky-loto', 'red-vs-black']);

export default function HomeLobby() {
  const [showRules, setShowRules] = useState(false);
  const [filter, setFilter] = useState<'all' | 'new'>('all');
  const user = useMemo(() => loadSessionUser(), []);

  const { rowOne, rowTwo, extraTiles } = useMemo(() => {
    const filtered =
      filter === 'new'
        ? ALL_GAMES.filter(
            (g) => g.slug === 'aviator' || g.slug === 'mines' || g.badge === 'NEW'
          )
        : ALL_GAMES;

    const main = filtered.filter((g) => !EXTRA_SLUGS.has(g.slug));
    const extras = ALL_GAMES.filter((g) => EXTRA_SLUGS.has(g.slug));

    return {
      rowOne: main.filter((_, i) => i % 2 === 0),
      rowTwo: main.filter((_, i) => i % 2 === 1),
      extraTiles: extras,
    };
  }, [filter]);

  const balanceCoins = user?.balanceCoins ?? DEFAULT_COINS_BALANCE;

  return (
    <div className="h-[100dvh] w-full bg-[radial-gradient(circle_at_top,#3b1d7a_0%,#19113d_55%,#0b071e_100%)] text-white flex flex-col justify-between overflow-hidden select-none">
      {/* Compact Top Bar */}
      <header className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 bg-[#0d0a24]/90 border-b border-amber-400/25 shrink-0">
        <Link href="/settings" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-amber-400 to-purple-600 p-[1.5px]">
            <div className="w-full h-full rounded-[5px] bg-[#171038] flex items-center justify-center font-extrabold text-xs">
              {user?.avatar || (user?.username || 'UL').slice(0, 2).toUpperCase()}
            </div>
          </div>
          <div className="leading-none">
            <p className="text-[11px] font-bold truncate max-w-[96px]">
              {user?.username || 'GuestPlayer'}
            </p>
            <p className="text-[9px] text-amber-300 mt-0.5">
              ID: {user?.uid || '23647736'}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 bg-[#1b1442] border border-amber-400/35 rounded-full pl-2.5 pr-1 py-0.5 shrink-0">
          <span className="text-[11px] font-extrabold text-amber-300">
            {formatCoins(balanceCoins)}
          </span>
          <Link
            href="/wallet"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-0.5"
          >
            <Plus className="w-2.5 h-2.5" /> WALLET
          </Link>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setFilter((f) => (f === 'all' ? 'new' : 'all'))}
            className={`text-[10px] font-bold px-2 py-1 rounded-md border ${
              filter === 'new'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-white/10 text-amber-200 border-white/15'
            }`}
          >
            {filter === 'new' ? 'NEW: ON' : 'NEW'}
          </button>
          <button
            type="button"
            onClick={() => setShowRules(true)}
            className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md bg-white/10 border border-white/15"
          >
            HOW TO PLAY <HelpCircle className="w-3 h-3 text-amber-300" />
          </button>
          <Link
            href="/messages"
            className="p-1.5 rounded-full bg-white/10 relative"
            aria-label="Messages"
          >
            <Headphones className="w-3.5 h-3.5 text-purple-100" />
            <Bell className="w-2 h-2 text-amber-300 absolute top-0.5 right-0.5" />
          </Link>
        </div>
      </header>

      {/* Main Lobby: Fits cleanly inside landscape viewport */}
      <main className="flex-1 min-h-0 flex items-center gap-2 px-2.5 py-2 overflow-x-auto no-scrollbar">
        {/* Promo Icons */}
        <aside className="h-full flex flex-col justify-between items-center w-12 shrink-0 py-0.5">
          <Link href="/events" className="flex flex-col items-center text-center">
            <div className="w-9 h-9 rounded-full bg-gradient-to-b from-amber-300 to-orange-600 flex items-center justify-center shadow">
              <Crown className="w-4 h-4 text-slate-950" />
            </div>
            <span className="text-[8px] font-bold text-amber-200 mt-0.5 leading-tight">
              Daily Quest
            </span>
          </Link>

          <Link href="/wallet" className="flex flex-col items-center text-center">
            <div className="w-9 h-9 rounded-full bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-700 flex items-center justify-center shadow">
              <Sparkles className="w-4 h-4 text-slate-950" />
            </div>
            <span className="text-[8px] font-bold text-yellow-200 mt-0.5 leading-tight">
              Free Coins
            </span>
          </Link>
        </aside>

        {/* U Luck Social Banner */}
        <Link
          href="/wallet"
          className="h-full max-h-[260px] w-28 sm:w-36 shrink-0 rounded-xl bg-gradient-to-b from-purple-700 via-indigo-900 to-amber-950 border border-amber-300/70 p-2 flex flex-col justify-between shadow-xl"
        >
          <div className="text-center leading-tight">
            <p className="text-[9px] font-extrabold text-amber-200">U LUCK LOUNGE</p>
            <p className="text-sm font-black text-white">FREE COINS</p>
            <p className="text-[8px] text-purple-100/90">SOCIAL PLAY</p>
          </div>
          <div className="flex flex-col items-center">
            <Gift className="w-8 h-8 text-amber-300" />
            <span className="mt-1 text-[8px] bg-black/35 px-1.5 py-0.5 rounded-full text-amber-200">
              No Cash Value
            </span>
          </div>
          <div className="bg-gradient-to-r from-amber-300 to-yellow-500 text-slate-950 font-black text-[10px] text-center py-1.5 rounded-md">
            OPEN WALLET
          </div>
        </Link>

        {/* 2-Row Game Grid */}
        <section className="flex-1 min-w-max flex flex-col justify-center gap-2 pr-1">
          <div className="flex gap-2">
            {rowOne.map((game) => (
              <GameTile key={game.slug} game={game} />
            ))}
          </div>
          <div className="flex gap-2">
            {rowTwo.map((game) => (
              <GameTile key={game.slug} game={game} />
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Bar (Single clean dock for landscape) */}
      <footer className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[#09071a]/95 border-t border-amber-400/25 shrink-0">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link href="/events" className="flex items-center gap-1 text-purple-100 text-[10px]">
            <Calendar className="w-3.5 h-3.5 text-amber-300" /> Events
          </Link>
          <Link href="/messages" className="flex items-center gap-1 text-purple-100 text-[10px]">
            <MessageSquare className="w-3.5 h-3.5 text-amber-300" /> Message
          </Link>
          <Link href="/settings" className="flex items-center gap-1 text-purple-100 text-[10px]">
            <Settings className="w-3.5 h-3.5 text-amber-300" /> Setting
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 text-amber-300 text-[10px] font-bold">
            <Gift className="w-3.5 h-3.5" /> Wallet
          </Link>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {extraTiles.map((tile) => (
            <Link
              key={tile.slug}
              href={`/games/${tile.slug}`}
              className={`px-2.5 py-1 rounded-lg bg-gradient-to-br ${tile.gradient} border border-amber-300/40 text-center leading-none`}
            >
              <span className="block text-[7px] font-black text-amber-200">
                {tile.slug === 'lucky-loto' ? 'BONUS' : 'QUICK'}
              </span>
              <span className="text-[9px] font-extrabold whitespace-nowrap">{tile.title}</span>
            </Link>
          ))}
          <VirtualCoinsNotice className="hidden md:block py-0.5 text-[9px]" />
        </div>
      </footer>

      {showRules && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3">
          <div className="bg-[#18123b] border border-amber-400/35 rounded-2xl max-w-sm w-full p-4 space-y-2.5">
            <h3 className="text-sm font-extrabold text-amber-300">How To Play (U Luck)</h3>
            <p className="text-xs text-purple-100">
              Kisi bhi game card par tap karein aur free virtual coins ke sath social tables explore karein.
            </p>
            <VirtualCoinsNotice />
            <button
              type="button"
              onClick={() => setShowRules(false)}
              className="w-full py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function GameTile({ game }: { game: (typeof ALL_GAMES)[number] }) {
  const isNew = game.slug === 'aviator' || game.slug === 'mines';
  const badgeLabel = game.badge || (isNew ? 'NEW' : undefined);

  return (
    <Link
      href={`/games/${game.slug}`}
      className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-gradient-to-br ${game.gradient} border border-white/15 p-2 flex flex-col items-center justify-between shadow-lg hover:scale-[1.03] transition shrink-0`}
    >
      {badgeLabel && (
        <span className="absolute -top-1 -left-1 text-[8px] font-black px-1.5 py-0.5 rounded bg-rose-600 text-white">
          {badgeLabel}
        </span>
      )}
      <span className="text-3xl leading-none mt-1">{game.icon}</span>
      <span className="w-full text-center text-[9px] font-extrabold bg-black/40 rounded py-0.5 px-1 whitespace-nowrap overflow-hidden text-ellipsis">
        {game.title.toUpperCase()}
      </span>
    </Link>
  );
}
