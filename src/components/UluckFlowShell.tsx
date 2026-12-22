'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Settings,
  Gift,
  Flame,
  Spade,
  Sparkles,
  Users,
  Home,
  Crown,
  Landmark,
  Trophy,
  Mail,
  Calendar,
  Megaphone,
  Headphones,
} from 'lucide-react';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { ALL_GAMES, type GameItem } from '@/lib/games-data';
import { loadSessionUser } from '@/lib/session';
import { DEFAULT_COINS_BALANCE, formatCoins } from '@/lib/coins';

type TabKey = 'HOME' | 'HOT' | 'CARDS' | 'SLOTS' | 'SOCIAL';

const TABS: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: 'HOME', label: 'HOME', icon: Home },
  { key: 'HOT', label: 'HOT', icon: Flame },
  { key: 'CARDS', label: 'CARDS', icon: Spade },
  { key: 'SLOTS', label: 'SLOTS', icon: Sparkles },
  { key: 'SOCIAL', label: 'SOCIAL', icon: Users },
];

export default function UluckFlowShell() {
  const [activeTab, setActiveTab] = useState<TabKey>('HOME');
  const user = useMemo(() => loadSessionUser(), []);

  const filteredGames = useMemo(() => {
    if (activeTab === 'HOME') return ALL_GAMES;
    return ALL_GAMES.filter((g) => g.category === activeTab);
  }, [activeTab]);

  const balanceCoins = user?.balanceCoins ?? DEFAULT_COINS_BALANCE;

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(circle_at_top,#4c1d95_0%,#241152_55%,#0e0824_100%)] text-white flex flex-col justify-between select-none">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-2 px-3 py-2 bg-gradient-to-r from-[#1b1140] via-[#34186b] to-[#1b1140] border-b-2 border-amber-400/60">
        <Link href="/settings" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700 p-[2px] shadow">
            <div className="w-full h-full rounded-[10px] bg-[#1a103c] flex items-center justify-center font-black text-sm">
              {user?.avatar || '👑'}
            </div>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-black tracking-wide truncate max-w-[120px]">
              {user?.username || 'GuestPlayer'}
            </p>
            <p className="text-[10px] text-amber-300 font-semibold">
              ID: {user?.uid || '23647736'}
            </p>
          </div>
        </Link>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 bg-[#120b29] border-2 border-amber-400/80 rounded-full px-3 py-1 shadow-inner">
            <span className="text-xs sm:text-sm font-black text-amber-300">
              {formatCoins(balanceCoins)}
            </span>
            <Link
              href="/wallet"
              className="w-5 h-5 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 text-slate-950 flex items-center justify-center"
              aria-label="Open Wallet"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </Link>
          </div>
          <Link
            href="/wallet"
            className="mt-0.5 text-[9px] font-black tracking-wider bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full"
          >
            GET COINS
          </Link>
        </div>

        <div className="hidden md:flex items-center">
          <div className="px-5 py-1 rounded-full bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-700 border-2 border-amber-100 shadow-lg">
            <span className="text-sm font-black tracking-widest text-slate-950">U LUCK</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link href="/events" className="flex flex-col items-center text-[9px] font-bold text-amber-100">
            <Gift className="w-4 h-4 text-amber-300" />
            <span>GIFT</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center text-[9px] font-bold text-amber-100">
            <Headphones className="w-4 h-4 text-amber-300" />
            <span>SUPPORT</span>
          </Link>
          <Link href="/settings" className="flex flex-col items-center text-[9px] font-bold text-amber-100">
            <Settings className="w-4 h-4 text-amber-300" />
            <span>SETTINGS</span>
          </Link>
        </div>
      </header>

      {/* Body: Left Rail + Game Grid */}
      <main className="flex-1 flex gap-3 p-3 max-w-7xl w-full mx-auto">
        <aside className="w-24 sm:w-28 shrink-0 flex flex-col justify-between gap-2">
          <div className="flex flex-col gap-1.5">
            {TABS.map(({ key, label, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center gap-2 px-2.5 py-2.5 rounded-xl font-black text-xs border transition ${
                    active
                      ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-600 text-slate-950 border-amber-100 shadow-md'
                      : 'bg-[#1b1240]/90 text-amber-100 border-amber-400/25 hover:border-amber-400/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <Link
            href="/wallet"
            className="rounded-2xl bg-gradient-to-b from-amber-500/30 to-purple-950 border-2 border-amber-400/60 p-2 text-center shadow-lg"
          >
            <Gift className="w-7 h-7 text-amber-300 mx-auto" />
            <p className="text-[10px] font-black text-amber-200 mt-1">INVITE BONUS</p>
          </Link>
        </aside>

        <section className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 auto-rows-fr">
          {filteredGames.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </section>
      </main>

      {/* Bottom Dock */}
      <footer className="px-3 pb-2 pt-1 bg-[#0b071d]/95 border-t border-amber-400/30">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-around gap-2 py-1.5 px-3 rounded-2xl bg-gradient-to-r from-emerald-800 via-teal-700 to-emerald-800 border border-amber-300/60 shadow-lg">
          <Link href="/events" className="flex items-center gap-1 text-[11px] font-black text-amber-100">
            <Gift className="w-4 h-4 text-amber-300" /> REWARDS
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 text-[11px] font-black text-amber-100">
            <Crown className="w-4 h-4 text-amber-300" /> VIP
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 text-[11px] font-black text-amber-100">
            <Landmark className="w-4 h-4 text-amber-300" /> BANK
          </Link>
          <Link href="/events" className="flex items-center gap-1 text-[11px] font-black text-amber-100">
            <Trophy className="w-4 h-4 text-amber-300" /> RANKING
          </Link>
          <Link href="/messages" className="flex items-center gap-1 text-[11px] font-black text-amber-100">
            <Mail className="w-4 h-4 text-amber-300" /> MAIL
          </Link>
          <Link href="/events" className="flex items-center gap-1 text-[11px] font-black text-amber-100">
            <Calendar className="w-4 h-4 text-amber-300" /> EVENTS
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 text-[11px] font-black text-amber-100">
            <Megaphone className="w-4 h-4 text-amber-300" /> PROMOTE
          </Link>
        </div>
        <VirtualCoinsNotice className="mt-1.5 text-center text-[10px]" />
      </footer>
    </div>
  );
}

function GameCard({ game }: { game: GameItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Link
      href={`/games/${game.slug}`}
      className={`group relative rounded-2xl overflow-hidden border-2 border-amber-400/75 bg-gradient-to-br ${game.gradient} shadow-xl flex flex-col justify-end min-h-[148px] hover:scale-[1.02] hover:border-amber-200 transition`}
    >
      {!imgFailed && (
        <img
          src={game.image}
          alt={game.title}
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition"
        />
      )}

      {imgFailed && (
        <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-80">
          {game.icon}
        </div>
      )}

      {game.badge && (
        <span className="absolute top-2 left-2 z-10 text-[9px] font-black px-2 py-0.5 rounded bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow">
          {game.badge}
        </span>
      )}

      <div className="relative z-10 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-2.5 py-2 text-center">
        <span className="text-xs font-black tracking-wide uppercase text-amber-200 drop-shadow">
          {game.title}
        </span>
      </div>
    </Link>
  );
}
