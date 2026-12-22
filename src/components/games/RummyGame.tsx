'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { useGameTable } from '@/hooks/useGameTable';
import { formatCoins } from '@/lib/coins';

const CHOICES = ['declare', 'fold'];

export default function RummyGame() {
  const choices = useMemo(() => CHOICES, []);
  const { walletPkr: coins, applyRoundResult } = useGameTable('rummy', choices);

  const [pick, setPick] = useState<'declare' | 'fold'>('declare');
  const [betCoins, setBetCoins] = useState<number>(500);
  const [msg, setMsg] = useState<string>('Select Declare or Fold to play hand');

  function playHand() {
    if (coins < betCoins) {
      setMsg('Not enough virtual coins. Refill in Wallet.');
      return;
    }

    const winner = Math.random() < 0.55 ? 'declare' : 'fold';
    const { payoutCoins } = applyRoundResult(betCoins, pick, winner, 1.9);

    setMsg(
      `Result: ${winner.toUpperCase()} · ${
        payoutCoins > 0 ? `+${formatCoins(payoutCoins)}` : `-${formatCoins(betCoins)}`
      }`
    );
  }

  return (
    <div className="min-h-screen bg-[#120a2e] text-white p-4 flex flex-col justify-between max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-black text-amber-300">Rummy</h1>
        <Link href="/" className="text-xs font-bold text-amber-200 underline">
          Lobby
        </Link>
      </div>

      <div className="my-6 bg-[#1e124a] border border-amber-400/40 rounded-2xl p-5 space-y-4 text-center">
        <p className="text-sm font-bold text-amber-200">{msg}</p>

        <div className="grid grid-cols-2 gap-3">
          {(['declare', 'fold'] as const).map((side) => (
            <button
              key={side}
              type="button"
              onClick={() => setPick(side)}
              className={`py-4 rounded-xl font-black uppercase border-2 ${
                pick === side
                  ? 'bg-amber-400 text-slate-950 border-white'
                  : 'bg-purple-950 text-purple-100 border-amber-400/30'
              }`}
            >
              {side}
            </button>
          ))}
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
          onClick={playHand}
          className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm"
        >
          PLAY · {formatCoins(coins)}
        </button>
      </div>

      <VirtualCoinsNotice className="text-center" />
    </div>
  );
}
