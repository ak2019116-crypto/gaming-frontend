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
  Flame,
  Spade,
  Users,
  Home,
  Landmark,
  Trophy,
  Mail,
  Megaphone,
} from 'lucide-react';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { ALL_GAMES, type GameItem } from '@/lib/games-data';
import { loadSessionUser } from '@/lib/session';
import { DEFAULT_COINS_BALANCE, formatCoins } from '@/lib/coins';

type CategoryFilter = 'ALL' | GameItem['category'];

const SIDE_TABS: ReadonlyArray<{
  key: CategoryFilter;
  label: string;
  icon: typeof Home;
}> = [
  { key: 'ALL', label: 'HOME', icon: Home },
  { key: 'Quick', label: 'HOT', icon: Flame },
  { key: 'Card', label: 'CARDS', icon: Spade },
  { key: 'Slots & Loto', label: 'SLOTS', icon: Sparkles },
  { key: 'Dice & Wheel', label: 'SOCIAL', icon: Users },
];

export default function HomeLobby() {
  const [showRules, setShowRules] = useState(false);
  const [activeTab, setActiveTab] = useState<CategoryFilter>('ALL');
  const user = useMemo(() => loadSessionUser(), []);

  const filteredGames = useMemo<GameItem[]>(() => {
    if (activeTab === 'ALL') return ALL_GAMES;
    return ALL_GAMES.filter((g) => g.category === activeTab);
  }, [activeTab]);

  const balanceCoins = user?.balanceCoins ?? DEFAULT_COINS_BALANCE;

  return (
    <div className="min-h-[100dvh] w-full bg-[radial-gradient(circle_at_top,#4c1d95_0%,#241152_55%,#0e0824_100%)] text-white flex flex-col justify-between select-none">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 px-3 py-2 bg-gradient-to-r from-[#1b1140] via-[#34186b] to-[#1b1140] border-b-2 border-amber-400/60 shrink-0">
        <Link href="/settings" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700 p-[2px]">
            <div className="w-full h-full rounded-[10px] bg-[#171038] flex items-center justify-center font-black text-xs">
              {user?.avatar || (user?.username || 'UL').slice(0, 2).toUpperCase()}
            </div>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-black truncate max-w-[105px]">
              {user?.username || 'GuestPlayer'}
            </p>
            <p className="text-[9px] text-amber-300 font-semibold">
              ID: {user?.uid || '23647736'}
            </p>
          </div>
        </Link>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5 bg-[#120b29] border-2 border-amber-400/80 rounded-full pl-3 pr-1 py-0.5">
            <span className="text-xs font-black text-amber-300">
              {formatCoins(balanceCoins)}
            </span>
            <Link
              href="/wallet"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-0.5"
            >
              <Plus className="w-3 h-3" /> WALLET
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center">
          <div className="px-4 py-1 rounded-full bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-700 border border-amber-100 shadow">
            <span className="text-xs font-black tracking-widest text-slate-950">U LUCK</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowRules(true)}
            className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white/10 border border-amber-300/30"
          >
            HOW TO PLAY <HelpCircle className="w-3 h-3 text-amber-300" />
          </button>
          <Link
            href="/messages"
            className="p-1.5 rounded-full bg-white/10 relative border border-amber-300/25"
            aria-label="Messages"
          >
            <Headphones className="w-4 h-4 text-purple-100" />
            <Bell className="w-2 h-2 text-amber-300 absolute top-0.5 right-0.5" />
          </Link>
        </div>
      </header>

      {/* Main Layout: Sidebar + Golden Game Cards */}
      <main className="flex-1 flex gap-3 p-3 max-w-7xl w-full mx-auto">
        <aside className="w-24 sm:w-28 shrink-0 flex flex-col justify-between gap-2">
          <div className="flex flex-col gap-1.5">
            {SIDE_TABS.map(({ key, label, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-xl font-black text-[11px] border transition ${
                    active
                      ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-600 text-slate-950 border-amber-100 shadow'
                      : 'bg-[#1b1240]/90 text-amber-100 border-amber-400/25 hover:border-amber-400/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <Link
            href="/wallet"
            className="rounded-xl bg-gradient-to-b from-purple-700 via-indigo-900 to-amber-950 border border-amber-300/70 p-2 text-center shadow-lg"
          >
            <Gift className="w-6 h-6 text-amber-300 mx-auto" />
            <p className="text-[9px] font-black text-amber-200 mt-1">FREE COINS</p>
            <p className="text-[8px] text-purple-100/90">No Cash Value</p>
          </Link>
        </aside>

        <section className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 auto-rows-fr">
          {filteredGames.map((game) => (
            <GameTile key={game.slug} game={game} />
          ))}
        </section>
      </main>

      {/* Bottom Ribbon */}
      <footer className="px-3 pb-2 pt-1 bg-[#09071a]/95 border-t border-amber-400/30 shrink-0">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-around gap-2 py-1.5 px-3 rounded-2xl bg-gradient-to-r from-emerald-800 via-teal-700 to-emerald-800 border border-amber-300/60 shadow">
          <Link href="/events" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <Gift className="w-3.5 h-3.5 text-amber-300" /> REWARDS
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <Crown className="w-3.5 h-3.5 text-amber-300" /> VIP
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <Landmark className="w-3.5 h-3.5 text-amber-300" /> BANK
          </Link>
          <Link href="/events" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <Trophy className="w-3.5 h-3.5 text-amber-300" /> RANKING
          </Link>
          <Link href="/messages" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <Mail className="w-3.5 h-3.5 text-amber-300" /> MAIL
          </Link>
          <Link href="/events" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <Calendar className="w-3.5 h-3.5 text-amber-300" /> EVENTS
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <Megaphone className="w-3.5 h-3.5 text-amber-300" /> PROMOTE
          </Link>
          <Link href="/settings" className="flex items-center gap-1 text-[10px] font-black text-amber-100">
            <MessageSquare className="w-3.5 h-3.5 text-amber-300" /> SETTING
          </Link>
        </div>
        <VirtualCoinsNotice className="mt-1.5 text-center text-[10px]" />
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

function GameTile({ game }: { game: GameItem }) {
  const isNew = game.slug === 'aviator' || game.slug === 'mines';
  const badgeLabel = game.badge || (isNew ? 'NEW' : undefined);

  return (
    <Link
      href={`/games/${game.slug}`}
      className={`group relative rounded-2xl bg-gradient-to-br ${game.gradient} border-2 border-amber-400/75 p-2.5 flex flex-col items-center justify-between shadow-xl hover:scale-[1.03] hover:border-amber-200 transition min-h-[124px]`}
    >
      {badgeLabel && (
        <span className="absolute -top-1.5 -left-1.5 text-[9px] font-black px-2 py-0.5 rounded bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow">
          {badgeLabel}
        </span>
      )}
      <span className="text-4xl leading-none mt-2 drop-shadow">{game.icon}</span>
      <span className="w-full text-center text-[10px] font-black tracking-wide bg-black/50 border border-amber-300/25 rounded-lg py-1 px-1.5 whitespace-nowrap overflow-hidden text-ellipsis text-amber-100">
        {game.title.toUpperCase()}
      </span>
    </Link>
  );
}
