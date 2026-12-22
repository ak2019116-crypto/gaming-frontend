'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { useGameTable } from '@/hooks/useGameTable';
import { formatCoins } from '@/lib/coins';

const BALLS = ['1', '2', '3', '4', '5', '6'];

export default function LuckyLotoGame() {
  const choices = useMemo(() => BALLS, []);
  const { walletPkr: coins, applyRoundResult } = useGameTable('lucky-loto', choices);

  const [ball, setBall] = useState<string>('1');
  const [betCoins, setBetCoins] = useState<number>(500);
  const [msg, setMsg] = useState<string>('Pick a lucky ball (1–6) and draw');

  function drawRound() {
    if (coins < betCoins) {
      setMsg('Not enough virtual coins. Refill in Wallet.');
      return;
    }

    const draw = BALLS[Math.floor(Math.random() * BALLS.length)];
    const { payoutCoins } = applyRoundResult(betCoins, ball, draw, 3.6);
    setMsg(
      `Draw Ball: ${draw} · ${
        payoutCoins > 0 ? `Won +${formatCoins(payoutCoins)}` : `Lost -${formatCoins(betCoins)}`
      }`
    );
  }

  return (
    <div className="min-h-screen bg-[#120a2e] text-white p-4 flex flex-col justify-between max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-black text-amber-300">Lucky Loto</h1>
        <Link href="/" className="text-xs font-bold text-amber-200 underline">
          Lobby
        </Link>
      </div>

      <div className="my-6 bg-[#1e124a] border border-amber-400/40 rounded-2xl p-5 space-y-4 text-center">
        <p className="text-sm font-bold text-amber-200">{msg}</p>

        <div className="grid grid-cols-3 gap-2">
          {BALLS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBall(b)}
              className={`py-3.5 rounded-xl font-black border-2 text-sm ${
                ball === b
                  ? 'bg-amber-400 text-slate-950 border-white'
                  : 'bg-purple-950 text-purple-100 border-amber-400/30'
              }`}
            >
              Ball {b}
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
          onClick={drawRound}
          className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm"
        >
          DRAW · {formatCoins(coins)}
        </button>
      </div>

      <VirtualCoinsNotice className="text-center" />
    </div>
  );
}
