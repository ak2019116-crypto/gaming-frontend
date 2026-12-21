'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  Plus,
  ArrowDownToLine,
  HelpCircle,
  Headphones,
  Calendar,
  MessageSquare,
  Settings,
  Gift,
  Sparkles,
  Crown,
} from 'lucide-react';
import { ALL_GAMES } from '@/lib/games-data';
import { loadSessionUser } from '@/lib/session';
import { formatPkr } from '@/lib/bot-lobby';

export default function HomeLobby() {
  const [showRules, setShowRules] = useState(false);
  const user = useMemo(() => loadSessionUser(), []);

  const { rowOne, rowTwo, extraTiles } = useMemo(() => {
    const main = ALL_GAMES.filter(
      (g) => g.slug !== 'lucky-loto' && g.slug !== 'red-vs-black'
    );
    const extras = ALL_GAMES.filter(
      (g) => g.slug === 'lucky-loto' || g.slug === 'red-vs-black'
    );
    return {
      rowOne: main.filter((_, i) => i % 2 === 0),
      rowTwo: main.filter((_, i) => i % 2 === 1),
      extraTiles: extras,
    };
  }, []);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#241c63_0%,#111336_55%,#090b1f_100%)] text-white flex flex-col justify-between overflow-x-hidden pb-16">
      <header className="flex items-center justify-between gap-2 px-3 py-2 bg-[#0d102a]/85 border-b border-indigo-400/20 backdrop-blur-md">
        <Link href="/settings" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-purple-600 p-[2px]">
            <div className="w-full h-full rounded-[6px] bg-[#141738] flex items-center justify-center font-extrabold text-sm">
              {(user?.username || 'AM').slice(0, 2).toUpperCase()}
            </div>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-bold">{user?.username || 'Player_Demo'}</p>
            <p className="text-[10px] text-cyan-300">ID: {user?.uid || '23647736'}</p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 bg-[#181c46] border border-amber-400/30 rounded-full pl-2.5 pr-1 py-1">
          <span className="text-xs font-extrabold text-amber-300">
            {formatPkr(user?.balancePkr ?? 25000)}
          </span>
          <Link
            href="/wallet?action=add"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-0.5"
          >
            <Plus className="w-3 h-3" /> ADD
          </Link>
          <Link
            href="/wallet?action=withdraw"
            className="relative bg-emerald-500 hover:bg-emerald-400 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-0.5"
          >
            <ArrowDownToLine className="w-3 h-3" /> WITHDRAW
          </Link>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setShowRules(true)}
            className="hidden sm:flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/15"
          >
            HOW TO PLAY <HelpCircle className="w-3.5 h-3.5 text-cyan-300" />
          </button>
          <Link href="/messages" className="p-2 rounded-full bg-white/10 relative" aria-label="Support">
            <Headphones className="w-4 h-4 text-indigo-200" />
            <Bell className="w-2.5 h-2.5 text-amber-300 absolute top-1 right-1" />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-stretch gap-3 px-3 py-3 overflow-x-auto">
        <aside className="flex flex-col justify-between items-center w-16 shrink-0 py-1">
          <Link href="/events" className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-amber-300 to-orange-600 flex items-center justify-center shadow-lg">
              <Crown className="w-6 h-6 text-slate-950" />
            </div>
            <span className="text-[10px] font-bold text-amber-200 mt-1">Bonus Quest</span>
          </Link>
          <Link href="/wallet" className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-700 flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-slate-950" />
            </div>
            <span className="text-[10px] font-bold text-yellow-200 mt-1">VIP Pass</span>
          </Link>
        </aside>

        <Link
          href="/refer"
          className="w-36 sm:w-44 shrink-0 rounded-2xl bg-gradient-to-b from-red-600 via-rose-700 to-amber-900 border-2 border-amber-300/70 p-3 flex flex-col justify-between shadow-2xl"
        >
          <div className="text-center">
            <p className="text-[11px] font-extrabold text-amber-200">REFER AND EARN</p>
            <p className="text-lg font-black text-white leading-tight mt-0.5">DEMO PKR</p>
            <p className="text-[10px] text-amber-100/90">FOR EACH FRIEND</p>
          </div>
          <div className="my-auto flex flex-col items-center">
            <Gift className="w-12 h-12 text-amber-300" />
            <span className="mt-1 text-[10px] bg-black/30 px-2 py-0.5 rounded-full text-amber-200">
              Admin Controlled
            </span>
          </div>
          <div className="bg-gradient-to-r from-amber-300 to-yellow-500 text-slate-950 font-black text-xs text-center py-2 rounded-lg">
            INVITE NOW
          </div>
        </Link>

        <section className="flex flex-col justify-center gap-2.5 shrink-0 pr-2">
          <div className="flex gap-2.5">
            {rowOne.map((game) => (
              <GameTile key={game.slug} game={game} />
            ))}
          </div>
          <div className="flex gap-2.5">
            {rowTwo.map((game) => (
              <GameTile key={game.slug} game={game} />
            ))}
          </div>
        </section>
      </main>

      <footer className="flex items-end justify-between gap-2 px-3 pt-1 pb-2 bg-[#090c22]/95 border-t border-purple-500/25">
        <div className="flex items-center gap-4">
          <Link href="/events" className="flex flex-col items-center text-slate-300">
            <Calendar className="w-5 h-5" />
            <span className="text-[10px]">Events</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center text-slate-300">
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px]">Message</span>
          </Link>
          <Link href="/settings" className="flex flex-col items-center text-slate-300">
            <Settings className="w-5 h-5" />
            <span className="text-[10px]">Setting</span>
          </Link>
          <Link href="/refer" className="flex flex-col items-center text-amber-300">
            <Gift className="w-5 h-5" />
            <span className="text-[10px]">Refer</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {extraTiles.map((tile) => (
            <Link
              key={tile.slug}
              href={`/games/${tile.slug}`}
              className={`px-3 py-1.5 rounded-xl bg-gradient-to-br ${tile.gradient} border border-amber-300/40 text-center leading-tight`}
            >
              <span className="block text-[9px] font-black text-amber-200">
                {tile.slug === 'lucky-loto' ? 'JACKPOT' : 'QUICK'}
              </span>
              <span className="text-[10px] font-extrabold">{tile.title}</span>
            </Link>
          ))}
          <Link
            href="/wallet?action=add"
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs px-4 py-2.5 rounded-tl-2xl rounded-tr-md"
          >
            ADD CASH
          </Link>
        </div>
      </footer>

      {showRules && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#15183d] border border-purple-400/30 rounded-2xl max-w-md w-full p-5 space-y-3">
            <h3 className="text-base font-extrabold text-amber-300">How To Play (Demo PKR)</h3>
            <p className="text-xs text-slate-200">
              Kisi bhi game par tap karein, 15 live players ke sath demo PKR mein khelein.
            </p>
            <button onClick={() => setShowRules(false)} className="w-full py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs">
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function GameTile({ game }: { game: (typeof ALL_GAMES)[number] }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br ${game.gradient} border border-white/15 p-2.5 flex flex-col items-center justify-between shadow-xl`}
    >
      {game.badge && (
        <span className="absolute -top-1.5 -left-1.5 text-[9px] font-black px-2 py-0.5 rounded-md bg-rose-600 text-white">
          {game.badge}
        </span>
      )}
      <span className="text-4xl mt-1">{game.icon}</span>
      <span className="w-full text-center text-[11px] font-extrabold bg-black/35 rounded-lg py-1 truncate px-1">
        {game.title.toUpperCase()}
      </span>
    </Link>
  );
}
