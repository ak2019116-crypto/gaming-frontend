'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Volume2, VolumeX, Home, Info, Settings, TrendingUp, Users } from 'lucide-react';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { useGameTable } from '@/hooks/useGameTable';
import { formatCoins } from '@/lib/coins';

type Zone = 'dragon' | 'tie' | 'tiger';

const CHOICES: Zone[] = ['dragon', 'tie', 'tiger'];
const CHIPS = [10, 50, 100, 500, 1000, 2000];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = ['♠', '♥', '♦', '♣'];

interface PlacedChip {
  id: string;
  zone: Zone;
  amount: number;
}

const VIP_LEFT = [
  { tag: 'RICHIE RICH', name: 'Aarav_01', avatar: '👑', coins: 59735 },
  { tag: 'MILLIONAIRE', name: 'Zoya_02', avatar: '🦊', coins: 52328 },
  { tag: 'HIGH ROLLER', name: 'Bilal_03', avatar: '🦁', coins: 30011 },
];

const VIP_RIGHT = [
  { tag: 'CALCULATOR', name: 'Kabir_04', avatar: '🦉', coins: 25111 },
  { tag: 'PRO BOT', name: 'Maya_05', avatar: '🐼', coins: 28690 },
  { tag: 'LUCKY SEAT', name: 'Sana_06', avatar: '🦄', coins: 32429 },
];

export default function DragonTigerGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, coins, applyRoundResult } = useGameTable('dragon-vs-tiger', choices);

  const [chipCoins, setChipCoins] = useState<number>(500);
  const [phase, setPhase] = useState<'betting' | 'dealing' | 'result'>('betting');
  const [timer, setTimer] = useState<number>(12);
  const [muted, setMuted] = useState<boolean>(false);
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const [showTrend, setShowTrend] = useState<boolean>(false);
  const [placedChips, setPlacedChips] = useState<PlacedChip[]>([]);
  const [lastChips, setLastChips] = useState<PlacedChip[]>([]);
  const [dragonCard, setDragonCard] = useState<{ label: string; red: boolean }>({ label: 'J♠', red: false });
  const [tigerCard, setTigerCard] = useState<{ label: string; red: boolean }>({ label: '6♦', red: true });
  const [winner, setWinner] = useState<Zone | null>(null);
  const [banner, setBanner] = useState<string>('Place virtual chips · Minimum 10 Coins');
  const [totals, setTotals] = useState({ dragon: 16960, tie: 4000, tiger: 46720 });
  const [history, setHistory] = useState<string[]>([
    'D', 'D', 'D', 'D', 'Tie', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'T',
  ]);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (phase !== 'betting') return;
    const id = window.setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          settleRound();
          return 12;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, placedChips]);

  const zoneTotal = (z: Zone) =>
    placedChips.filter((c) => c.zone === z).reduce((sum, c) => sum + c.amount, 0);

  const totalUserBet = placedChips.reduce((sum, c) => sum + c.amount, 0);

  function addChip(zone: Zone) {
    if (phase !== 'betting') return;
    if (coins < chipCoins) {
      setBanner("You'll need at least 10 Coins or refill in Wallet");
      return;
    }
    setPlacedChips((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, zone, amount: chipCoins },
    ]);
    setTotals((prev) => ({ ...prev, [zone]: prev[zone] + chipCoins }));
  }

  function repeatBets() {
    if (phase !== 'betting' || lastChips.length === 0) return;
    const needed = lastChips.reduce((s, c) => s + c.amount, 0);
    if (coins < needed) {
      setBanner('Not enough virtual coins to repeat last bets');
      return;
    }
    setPlacedChips(lastChips.map((c, i) => ({ ...c, id: `rep-${Date.now()}-${i}` })));
    setTotals((prev) => ({
      dragon: prev.dragon + lastChips.filter((c) => c.zone === 'dragon').reduce((s, c) => s + c.amount, 0),
      tie: prev.tie + lastChips.filter((c) => c.zone === 'tie').reduce((s, c) => s + c.amount, 0),
      tiger: prev.tiger + lastChips.filter((c) => c.zone === 'tiger').reduce((s, c) => s + c.amount, 0),
    }));
  }

  function settleRound() {
    clearTimers();
    setPhase('dealing');
    setBanner('Dealing Dragon & Tiger cards...');

    const dIdx = Math.floor(Math.random() * 13);
    const tIdx = Math.floor(Math.random() * 13);
    const dSuit = SUITS[Math.floor(Math.random() * 4)];
    const tSuit = SUITS[Math.floor(Math.random() * 4)];

    const roundWinner: Zone = dIdx > tIdx ? 'dragon' : tIdx > dIdx ? 'tiger' : 'tie';

    const t1 = window.setTimeout(() => {
      setDragonCard({ label: `${RANKS[dIdx]}${dSuit}`, red: dSuit === '♥' || dSuit === '♦' });
    }, 350);

    const t2 = window.setTimeout(() => {
      setTigerCard({ label: `${RANKS[tIdx]}${tSuit}`, red: tSuit === '♥' || tSuit === '♦' });
      setWinner(roundWinner);

      const dBet = zoneTotal('dragon');
      const tieBet = zoneTotal('tie');
      const tBet = zoneTotal('tiger');
      const stake = dBet + tieBet + tBet;

      if (stake > 0) {
        const primaryZone: Zone = dBet >= tBet && dBet >= tieBet ? 'dragon' : tBet >= tieBet ? 'tiger' : 'tie';
        const mult = roundWinner === 'tie' ? 8 : 1.95;
        const { payoutCoins } = applyRoundResult(stake, primaryZone, roundWinner, mult);
        setLastChips(placedChips);
        setBanner(
          payoutCoins > 0
            ? `${roundWinner.toUpperCase()} WINS · +${formatCoins(payoutCoins)}`
            : `${roundWinner.toUpperCase()} WINS · -${formatCoins(stake)}`
        );
      } else {
        setBanner(`${roundWinner.toUpperCase()} WINS · Congratulations!`);
      }

      setHistory((prev) => [
        ...prev.slice(-14),
        roundWinner === 'dragon' ? 'D' : roundWinner === 'tiger' ? 'T' : 'Tie',
      ]);
      setPhase('result');
    }, 850);

    const t3 = window.setTimeout(() => {
      setPlacedChips([]);
      setWinner(null);
      setTimer(12);
      setPhase('betting');
      setBanner('Place virtual chips · Minimum 10 Coins');
    }, 2800);

    timersRef.current.push(t1, t2, t3);
  }

  return (
    <div className="h-[100dvh] w-full bg-[radial-gradient(circle_at_top,#4c1d95_0%,#24104f_56%,#0d071f_100%)] text-white flex flex-col justify-between overflow-hidden select-none">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-black/55 border-b border-amber-400/35 shrink-0">
        <div className="flex items-center gap-1.5">
          <Link
            href="/"
            aria-label="Back to Lobby"
            className="w-8 h-8 rounded-full bg-purple-900/90 border border-amber-300/60 flex items-center justify-center"
          >
            <Home className="w-4 h-4 text-amber-200" />
          </Link>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label="Toggle Sound"
            className="px-2.5 py-1 rounded-full bg-black/50 border border-amber-300/40 flex items-center gap-1 text-[10px] font-bold"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5 text-rose-300" /> : <Volume2 className="w-3.5 h-3.5 text-amber-300" />}
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 bg-purple-950/85 px-3 py-1 rounded-full border border-amber-400/40 text-[10px] font-bold text-amber-200 truncate">
          <span className="truncate">{banner}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowTrend((s) => !s)}
            aria-label="Trend Road"
            className="w-8 h-8 rounded-full bg-purple-900/90 border border-amber-300/60 flex items-center justify-center"
          >
            <TrendingUp className="w-4 h-4 text-amber-200" />
          </button>
          <button
            type="button"
            onClick={() => setShowInfo(true)}
            aria-label="Rules"
            className="w-8 h-8 rounded-full bg-purple-900/90 border border-amber-300/60 flex items-center justify-center"
          >
            <Info className="w-4 h-4 text-amber-200" />
          </button>
          <Link
            href="/settings"
            aria-label="Settings"
            className="w-8 h-8 rounded-full bg-purple-900/90 border border-amber-300/60 flex items-center justify-center"
          >
            <Settings className="w-4 h-4 text-amber-200" />
          </Link>
        </div>
      </header>

      {/* Dragon vs Tiger VS Stage */}
      <div className="flex items-center justify-center gap-3 px-3 pt-1 shrink-0">
        <div className="flex items-center gap-1.5 bg-black/50 border border-amber-400/40 rounded-xl px-2.5 py-1">
          <span className="text-base">🐉</span>
          <span className={`px-1.5 py-0.5 rounded bg-white text-xs font-black ${dragonCard.red ? 'text-red-600' : 'text-slate-900'}`}>
            {dragonCard.label}
          </span>
        </div>

        <div className="bg-gradient-to-b from-amber-300 to-amber-600 text-slate-950 font-black text-xs px-3 py-1 rounded-full shadow">
          VS · {phase === 'betting' ? `PRIZEING ${timer}s` : phase.toUpperCase()}
        </div>

        <div className="flex items-center gap-1.5 bg-black/50 border border-amber-400/40 rounded-xl px-2.5 py-1">
          <span className={`px-1.5 py-0.5 rounded bg-white text-xs font-black ${tigerCard.red ? 'text-red-600' : 'text-slate-900'}`}>
            {tigerCard.label}
          </span>
          <span className="text-base">🐅</span>
        </div>
      </div>

      {/* Main Table: Left VIPs, 3 Zones + Road, Right VIPs */}
      <main className="flex-1 min-h-0 flex items-stretch gap-2 px-2 py-1.5">
        {/* Left Seats */}
        <aside className="flex flex-col justify-between gap-1.5 w-20 sm:w-24 shrink-0">
          {VIP_LEFT.map((p) => (
            <div key={p.name} className="bg-purple-950/80 border border-amber-400/35 rounded-xl p-1 text-center leading-tight">
              <span className="inline-block text-[7px] font-black bg-amber-400 text-slate-950 px-1 rounded">
                {p.tag}
              </span>
              <div className="text-base leading-none mt-0.5">{p.avatar}</div>
              <p className="text-[9px] font-bold text-purple-100 truncate">{p.name}</p>
              <p className="text-[9px] font-black text-amber-300">{p.coins.toLocaleString('en-US')}</p>
            </div>
          ))}
        </aside>

        {/* Center Board */}
        <section className="flex-1 min-w-0 flex flex-col justify-between rounded-2xl p-2 bg-[#23114b]/90 border-2 border-amber-400/70 shadow-2xl">
          <div className="flex-1 min-h-0 grid grid-cols-3 gap-1.5">
            {(['dragon', 'tie', 'tiger'] as Zone[]).map((zone) => {
              const isWin = winner === zone;
              const myBet = zoneTotal(zone);
              const chipsInZone = placedChips.filter((c) => c.zone === zone);
              const tone =
                zone === 'dragon'
                  ? 'from-indigo-700/85 to-purple-950 border-indigo-300/40'
                  : zone === 'tie'
                  ? 'from-emerald-700/85 to-emerald-950 border-emerald-300/40'
                  : 'from-rose-700/85 to-red-950 border-rose-300/40';

              return (
                <button
                  key={zone}
                  type="button"
                  disabled={phase !== 'betting'}
                  onClick={() => addChip(zone)}
                  className={`relative rounded-xl p-2 flex flex-col items-center justify-between border-2 bg-gradient-to-b transition ${tone} ${
                    isWin ? 'ring-2 ring-amber-300 border-amber-300' : ''
                  }`}
                >
                  <span className="text-xs font-black text-amber-200">
                    {totals[zone].toLocaleString('en-US')}
                  </span>

                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs font-black uppercase tracking-wider text-white/90">
                      {zone === 'tie' ? 'TIE (8x)' : `${zone} (1.95x)`}
                    </span>
                    <div className="flex flex-wrap justify-center gap-1 max-h-14 overflow-hidden">
                      {chipsInZone.slice(-8).map((c) => (
                        <span
                          key={c.id}
                          className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 border border-white text-[8px] font-black flex items-center justify-center shadow"
                        >
                          {c.amount >= 1000 ? `${c.amount / 1000}K` : c.amount}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {isWin && (
                      <span className="bg-amber-300 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded">
                        WIN
                      </span>
                    )}
                    <span className="text-[10px] font-bold text-amber-200">
                      {myBet > 0 ? formatCoins(myBet) : '0'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Road History Strip */}
          <div className="mt-1.5 flex items-center justify-center gap-1 overflow-x-auto pt-1 border-t border-amber-400/20">
            {history.map((h, i) => (
              <span
                key={i}
                className={`w-5 h-5 rounded-full text-[9px] font-black flex items-center justify-center shrink-0 ${
                  h === 'D' ? 'bg-indigo-500' : h === 'T' ? 'bg-rose-600' : 'bg-emerald-500 text-slate-950'
                }`}
              >
                {h === 'Tie' ? '🤝' : h}
              </span>
            ))}
          </div>
        </section>

        {/* Right Seats */}
        <aside className="flex flex-col justify-between gap-1.5 w-20 sm:w-24 shrink-0">
          {VIP_RIGHT.map((p) => (
            <div key={p.name} className="bg-purple-950/80 border border-amber-400/35 rounded-xl p-1 text-center leading-tight">
              <span className="inline-block text-[7px] font-black bg-amber-400 text-slate-950 px-1 rounded">
                {p.tag}
              </span>
              <div className="text-base leading-none mt-0.5">{p.avatar}</div>
              <p className="text-[9px] font-bold text-purple-100 truncate">{p.name}</p>
              <p className="text-[9px] font-black text-amber-300">{p.coins.toLocaleString('en-US')}</p>
            </div>
          ))}
        </aside>
      </main>

      {/* Bottom Dock */}
      <footer className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-black/80 border-t border-amber-400/35 shrink-0">
        <Link href="/wallet" className="bg-purple-950 border border-amber-400/35 rounded-xl px-2.5 py-1 leading-tight shrink-0">
          <p className="text-[9px] text-purple-200">GuestPlayer</p>
          <p className="text-xs font-black text-amber-300">{formatCoins(coins)}</p>
        </Link>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setChipCoins(c)}
              className={`w-10 h-10 rounded-full text-[10px] font-black border-2 shrink-0 transition ${
                chipCoins === c
                  ? 'bg-amber-400 text-slate-950 border-white scale-105'
                  : 'bg-purple-950 text-amber-200 border-amber-400/50'
              }`}
            >
              {c >= 1000 ? `${c / 1000}K` : c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={phase !== 'betting' || totalUserBet === 0}
            onClick={settleRound}
            className="bg-emerald-500 disabled:opacity-40 text-slate-950 text-[10px] font-black px-2.5 py-2 rounded-lg"
          >
            DEAL
          </button>
          <button
            type="button"
            disabled={phase !== 'betting' || lastChips.length === 0}
            onClick={repeatBets}
            className="bg-amber-400 disabled:opacity-40 text-slate-950 text-[10px] font-black px-2.5 py-2 rounded-lg"
          >
            Repeat
          </button>
          <span className="hidden sm:flex items-center gap-1 bg-white/10 px-2 py-1.5 rounded-lg text-[10px] font-bold">
            <Users className="w-3.5 h-3.5 text-amber-300" /> {players.length + 13}
          </span>
        </div>
      </footer>

      {showTrend && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3">
          <div className="bg-[#18123b] border border-amber-400/40 rounded-2xl max-w-sm w-full p-4 space-y-2.5">
            <h3 className="text-sm font-black text-amber-300">Recent Road Trend</h3>
            <div className="flex flex-wrap gap-1.5">
              {history.map((h, i) => (
                <span key={i} className="px-2 py-1 rounded bg-white/10 text-xs font-bold">
                  #{i + 1}: {h}
                </span>
              ))}
            </div>
            <button type="button" onClick={() => setShowTrend(false)} className="w-full py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs">
              Close
            </button>
          </div>
        </div>
      )}

      {showInfo && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3">
          <div className="bg-[#18123b] border border-amber-400/40 rounded-2xl max-w-sm w-full p-4 space-y-2.5">
            <h3 className="text-sm font-black text-amber-300">Dragon vs Tiger Rules</h3>
            <p className="text-xs text-purple-100">
              Select a chip and tap Dragon, Tie, or Tiger. Highest single card wins.
            </p>
            <VirtualCoinsNotice />
            <button type="button" onClick={() => setShowInfo(false)} className="w-full py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
