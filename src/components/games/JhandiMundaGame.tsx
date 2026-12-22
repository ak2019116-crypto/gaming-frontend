'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { useGameTable } from '@/hooks/useGameTable';
import { formatCoins } from '@/lib/coins';

const CHOICES = ['crown', 'flag', 'heart', 'spade', 'diamond', 'club'];

export default function JhandiMundaGame() {
  const choices = useMemo(() => CHOICES, []);
  const { walletPkr: coins, applyRoundResult } = useGameTable('jhandi-munda', choices);

  const [pick, setPick] = useState<string>('crown');
  const [betCoins, setBetCoins] = useState<number>(500);
  const [msg, setMsg] = useState<string>('Pick a symbol and roll 6 dice');

  function rollRound() {
    if (coins < betCoins) {
      setMsg('Not enough virtual coins. Refill in Wallet.');
      return;
    }

    const rolls = Array.from({ length: 6 }, () => choices[Math.floor(Math.random() * choices.length)]);
    const matches = rolls.filter((r) => r === pick).length;
    const winner = matches > 0 ? pick : rolls[0];
    const mult = matches >= 2 ? 1.8 + matches * 0.4 : 1.9;
    const { payoutCoins } = applyRoundResult(betCoins, pick, winner, mult);

    setMsg(
      `Matches: ${matches}/6 · ${
        payoutCoins > 0 ? `+${formatCoins(payoutCoins)}` : `-${formatCoins(betCoins)}`
      }`
    );
  }

  return (
    <div className="min-h-screen bg-[#120a2e] text-white p-4 flex flex-col justify-between max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-black text-amber-300">Jhandi Munda</h1>
        <Link href="/" className="text-xs font-bold text-amber-200 underline">
          Lobby
        </Link>
      </div>

      <div className="my-6 bg-[#1e124a] border border-amber-400/40 rounded-2xl p-5 space-y-4 text-center">
        <p className="text-sm font-bold text-amber-200">{msg}</p>

        <div className="grid grid-cols-3 gap-2">
          {CHOICES.map((symbol) => (
            <button
              key={symbol}
              type="button"
              onClick={() => setPick(symbol)}
              className={`py-3 rounded-xl font-black uppercase border-2 text-xs ${
                pick === symbol
                  ? 'bg-amber-400 text-slate-950 border-white'
                  : 'bg-purple-950 text-purple-100 border-amber-400/30'
              }`}
            >
              {symbol}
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
          onClick={rollRound}
          className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm"
        >
          ROLL · {formatCoins(coins)}
        </button>
      </div>

      <VirtualCoinsNotice className="text-center" />
    </div>
  );
}
