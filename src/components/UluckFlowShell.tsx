'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  Gift,
  Headphones,
  HelpCircle,
  MessageSquare,
  Plus,
  Settings,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { ALL_GAMES } from '@/lib/games-data';
import { formatCoins } from '@/lib/coins';
import { loadSessionUser } from '@/lib/session';

type PopupStep = 'none' | 'bulletin' | 'bind' | 'starter';

const POPUP_SKIP_KEY = 'uluck_hide_popups_day';
const LOBBY_ART_SRC = '/u-luck-lobby-concept.png';

export default function UluckFlowShell() {
  const user = useMemo(() => loadSessionUser(), []);
  const [phase, setPhase] = useState<'splash' | 'lobby'>('splash');
  const [progress, setProgress] = useState(0);
  const [popup, setPopup] = useState<PopupStep>('none');
  const [hideToday, setHideToday] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'hot' | 'social' | 'slots'>('home');

  useEffect(() => {
    const startHold = window.setTimeout(() => {
      const startTime = performance.now();
      const duration = 1300;

      const tick = (now: number) => {
        const pct = Math.min(100, Math.round(((now - startTime) / duration) * 100));
        setProgress(pct);
        if (pct < 100) {
          requestAnimationFrame(tick);
        } else {
          window.setTimeout(() => {
            setPhase('lobby');
            const today = new Date().toISOString().slice(0, 10);
            if (window.localStorage.getItem(POPUP_SKIP_KEY) !== today) {
              setPopup('bulletin');
            }
          }, 200);
        }
      };

      requestAnimationFrame(tick);
    }, 2000);

    return () => window.clearTimeout(startHold);
  }, []);

  const visibleGames = useMemo(() => {
    if (activeTab === 'hot') return ALL_GAMES.filter((g) => g.badge === 'HOT' || g.badge === 'TOP');
    if (activeTab === 'social') return ALL_GAMES.filter((g) => g.category === 'Card');
    if (activeTab === 'slots') return ALL_GAMES.filter((g) => g.category === 'Slots & Loto');
    return ALL_GAMES;
  }, [activeTab]);

  const rowOne = visibleGames.filter((_, idx) => idx % 2 === 0);
  const rowTwo = visibleGames.filter((_, idx) => idx % 2 === 1);

  function closePopup(next: PopupStep) {
    if (hideToday) {
      window.localStorage.setItem(POPUP_SKIP_KEY, new Date().toISOString().slice(0, 10));
    }
    setPopup(next);
  }

  if (phase === 'splash') {
    return (
      <div className="h-[100dvh] w-full relative overflow-hidden bg-gradient-to-b from-sky-400 via-rose-400 to-purple-950 flex flex-col items-center justify-end p-6 text-white">
        <img
          src={LOBBY_ART_SRC}
          alt="U Luck Lobby Artwork"
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        />
        <div className="relative z-10 mb-auto mt-6 bg-purple-950/85 border-2 border-amber-300 rounded-2xl px-6 py-3 shadow-2xl">
          <p className="text-2xl font-black tracking-wide text-amber-300">U LUCK</p>
          <p className="text-[11px] text-purple-100 text-center">Free Social Lounge</p>
        </div>

        <div className="w-full max-w-xl space-y-2 z-10">
          <p className="text-center text-xs text-white/95 drop-shadow">
            If this is your first visit, loading assets may take a moment.
          </p>
          <div className="w-full h-5 rounded-full bg-black/55 border-2 border-amber-300 p-0.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-xs font-black text-amber-200">{progress}%</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-[100dvh] w-full relative bg-[#19113d] text-white flex flex-col justify-between overflow-hidden select-none"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(16,10,38,0.72) 0%, rgba(16,10,38,0.55) 50%, rgba(11,7,30,0.88) 100%), url('${LOBBY_ART_SRC}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 px-3 py-1.5 bg-black/65 backdrop-blur-sm border-b border-amber-400/35 shrink-0 z-10">
        <Link href="/settings" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-300 to-purple-600 flex items-center justify-center text-base font-black">
            {user?.avatar || '👑'}
          </div>
          <div className="leading-tight">
            <p className="text-xs font-extrabold">{user?.username || 'GuestPlayer'}</p>
            <p className="text-[10px] text-amber-200/85">ID: {user?.uid || '23647736'}</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 bg-purple-950/90 border border-amber-400/45 rounded-full pl-3 pr-1 py-0.5">
          <span className="text-xs font-black text-amber-300">
            {formatCoins(user?.balanceCoins ?? 25000)}
          </span>
          <Link
            href="/wallet"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-0.5"
          >
            <Plus className="w-3 h-3" /> GET COINS
          </Link>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setPopup('bulletin')}
            className="px-2 py-1 rounded-lg bg-white/15 text-[10px] font-bold flex items-center gap-1"
          >
            <Gift className="w-3.5 h-3.5 text-amber-300" /> Bonus
          </button>
          <Link href="/messages" className="p-1.5 rounded-lg bg-white/15 relative" aria-label="Support">
            <Headphones className="w-4 h-4 text-amber-200" />
            <Bell className="w-2 h-2 text-amber-400 absolute top-0.5 right-0.5" />
          </Link>
          <Link href="/settings" className="p-1.5 rounded-lg bg-white/15" aria-label="Settings">
            <Settings className="w-4 h-4 text-amber-200" />
          </Link>
        </div>
      </header>

      {/* Main Landscape Content */}
      <main className="flex-1 min-h-0 flex items-stretch gap-2.5 px-2.5 py-2 overflow-hidden z-10">
        {/* Left Category Rail */}
        <aside className="flex flex-col justify-around items-center w-14 bg-purple-950/75 backdrop-blur-sm border border-amber-400/30 rounded-2xl py-1 shrink-0">
          {(
            [
              ['home', 'Home'],
              ['hot', 'Hot'],
              ['social', 'Cards'],
              ['slots', 'Loto'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`w-11 py-1.5 rounded-xl text-[10px] font-extrabold transition ${
                activeTab === key
                  ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950'
                  : 'text-purple-100 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </aside>

        {/* 2-Row Game Grid */}
        <section className="flex-1 min-w-0 flex flex-col justify-center gap-2 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {rowOne.map((game) => (
              <Link
                key={game.slug}
                href={`/games/${game.slug}`}
                className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br ${game.gradient} border-2 border-amber-300/60 p-2 flex flex-col items-center justify-between shadow-xl shrink-0`}
              >
                {game.badge && (
                  <span className="absolute -top-1.5 -left-1.5 bg-rose-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                    {game.badge}
                  </span>
                )}
                <span className="text-3xl mt-1">{game.icon}</span>
                <span className="w-full text-center text-[10px] font-black bg-black/55 rounded-lg py-1 truncate px-1">
                  {game.title}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex gap-2 min-w-max">
            {rowTwo.map((game) => (
              <Link
                key={game.slug}
                href={`/games/${game.slug}`}
                className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br ${game.gradient} border-2 border-amber-300/60 p-2 flex flex-col items-center justify-between shadow-xl shrink-0`}
              >
                {game.badge && (
                  <span className="absolute -top-1.5 -left-1.5 bg-amber-400 text-slate-950 text-[9px] font-black px-1.5 py-0.5 rounded">
                    {game.badge}
                  </span>
                )}
                <span className="text-3xl mt-1">{game.icon}</span>
                <span className="w-full text-center text-[10px] font-black bg-black/55 rounded-lg py-1 truncate px-1">
                  {game.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Dock */}
      <footer className="flex items-center justify-between gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-950/90 via-purple-950/90 to-emerald-950/90 border-t border-amber-400/35 shrink-0 z-10">
        <div className="flex items-center gap-3 text-[10px] font-bold text-purple-100">
          <Link href="/events" className="flex items-center gap-1 hover:text-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Events
          </Link>
          <Link href="/messages" className="flex items-center gap-1 hover:text-amber-300">
            <MessageSquare className="w-3.5 h-3.5 text-amber-300" /> Messages
          </Link>
          <Link href="/wallet" className="flex items-center gap-1 hover:text-amber-300">
            <Trophy className="w-3.5 h-3.5 text-amber-300" /> Wallet
          </Link>
          <button
            type="button"
            onClick={() => setPopup('starter')}
            className="flex items-center gap-1 hover:text-amber-300"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-300" /> Guide
          </button>
        </div>

        <VirtualCoinsNotice className="hidden sm:block py-0.5 text-[10px]" />
      </footer>

      {/* Dismissible Activity / Bonus Popups */}
      {popup !== 'none' && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3">
          <div className="relative w-full max-w-lg rounded-2xl bg-gradient-to-b from-purple-900 to-indigo-950 border-2 border-amber-400 p-4 space-y-3 shadow-2xl">
            <button
              type="button"
              onClick={() => closePopup('none')}
              aria-label="Close popup"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-base font-black text-amber-300">
              {popup === 'bulletin' && 'U Luck Activity & Free Codes'}
              {popup === 'bind' && 'Save Guest Profile for Free Coins'}
              {popup === 'starter' && 'Free Social Starter Pack'}
            </h2>

            <p className="text-xs text-purple-100">
              {popup === 'bulletin' &&
                'Claim daily social coins, spin the free wheel, and explore all table modes.'}
              {popup === 'bind' &&
                'Keep your guest name and avatar saved locally so your coin refills stay intact.'}
              {popup === 'starter' &&
                'Start with virtual coins and refill whenever your balance drops below 100 Coins.'}
            </p>

            <VirtualCoinsNotice />

            <label className="flex items-center gap-2 text-[11px] text-purple-200 cursor-pointer">
              <input
                type="checkbox"
                checked={hideToday}
                onChange={(e) => setHideToday(e.target.checked)}
              />
              No pop-ups from today
            </label>

            <div className="flex items-center justify-end gap-2">
              {popup === 'bulletin' && (
                <button
                  type="button"
                  onClick={() => setPopup('bind')}
                  className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs"
                >
                  Next Bonus
                </button>
              )}
              {popup === 'bind' && (
                <button
                  type="button"
                  onClick={() => setPopup('starter')}
                  className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs"
                >
                  Continue
                </button>
              )}
              <button
                type="button"
                onClick={() => closePopup('none')}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs"
              >
                Enter Lobby
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
