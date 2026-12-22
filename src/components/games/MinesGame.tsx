'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { useGameTable } from '@/hooks/useGameTable';
import { formatCoins } from '@/lib/coins';

const CHOICES = ['gem', 'mine'];

export default function MinesGame() {
  const choices = useMemo(() => CHOICES, []);
  const { walletPkr: coins, applyRoundResult } = useGameTable('mines', choices);

  const [betCoins, setBetCoins] = useState<number>(500);
  const [mineIndex, setMineIndex] = useState<number>(() => Math.floor(Math.random() * 9));
  const [revealed, setRevealed] = useState<number[]>([]);
  const [msg, setMsg] = useState<string>('Tap gems to build multiplier or cash out');

  function resetBoard() {
    setMineIndex(Math.floor(Math.random() * 9));
    setRevealed([]);
  }

  function pickTile(idx: number) {
    if (revealed.includes(idx)) return;
    if (coins < betCoins && revealed.length === 0) {
      setMsg('Not enough virtual coins. Refill in Wallet.');
      return;
    }

    if (idx === mineIndex) {
      applyRoundResult(betCoins, 'gem', 'mine', 0);
      setMsg(`Mine hit! -${formatCoins(betCoins)}`);
      resetBoard();
      return;
    }

    const nextRevealed = [...revealed, idx];
    setRevealed(nextRevealed);
    const mult = Number((1.15 + nextRevealed.length * 0.25).toFixed(2));
    setMsg(`Safe gem! Current multiplier: ${mult}x`);
  }

  function cashOut() {
    if (revealed.length === 0) return;
    const mult = Number((1.15 + revealed.length * 0.25).toFixed(2));
    const { payoutCoins } = applyRoundResult(betCoins, 'gem', 'gem', mult);
    setMsg(`Cashed out ${mult}x · +${formatCoins(payoutCoins)}`);
    resetBoard();
  }

  return (
    <div className="min-h-screen bg-[#120a2e] text-white p-4 flex flex-col justify-between max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-black text-amber-300">Mines</h1>
        <Link href="/" className="text-xs font-bold text-amber-200 underline">
          Lobby
        </Link>
      </div>

      <div className="my-6 bg-[#1e124a] border border-amber-400/40 rounded-2xl p-5 space-y-4 text-center">
        <p className="text-sm font-bold text-amber-200">{msg}</p>

        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
          {Array.from({ length: 9 }).map((_, idx) => {
            const isOpen = revealed.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => pickTile(idx)}
                className={`h-16 rounded-xl font-black text-lg border-2 ${
                  isOpen
                    ? 'bg-emerald-500 text-slate-950 border-white'
                    : 'bg-purple-950 text-amber-200 border-amber-400/35'
                }`}
              >
                {isOpen ? '💎' : '?'}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-2">
          {[100, 500, 1000, 2000].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setBetCoins(amt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                betCoins === amt ? 'bg-emerald-400 text-slate-950' : 'bg-white/10'
              }`}
            >
              {amt}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={revealed.length === 0}
          onClick={cashOut}
          className="w-full py-3 rounded-xl bg-amber-400 disabled:opacity-40 text-slate-950 font-black text-sm"
        >
          CASH OUT · {formatCoins(coins)}
        </button>
      </div>

      <VirtualCoinsNotice className="text-center" />
    </div>
  );
}
