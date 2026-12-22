'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import { useGameTable } from '@/hooks/useGameTable';
import { formatCoins } from '@/lib/coins';

const CHOICES = ['low', 'mid', 'high'];

export default function AviatorGame() {
  const choices = useMemo(() => CHOICES, []);
  const { walletPkr: coins, applyRoundResult } = useGameTable('aviator', choices);

  const [target, setTarget] = useState<'low' | 'mid' | 'high'>('mid');
  const [betCoins, setBetCoins] = useState<number>(500);
  const [msg, setMsg] = useState<string>('Choose cash-out target (1.5x, 2.2x, 4.0x) and launch');

  function launchRound() {
    if (coins < betCoins) {
      setMsg('Not enough virtual coins. Refill in Wallet.');
      return;
    }

    const crashAt = Number((1 + Math.random() * 4.5).toFixed(2));
    const threshold = target === 'low' ? 1.5 : target === 'mid' ? 2.2 : 4.0;
    const won = crashAt >= threshold;
    const mult = won ? threshold : 0;

    const { payoutCoins } = applyRoundResult(betCoins, won ? target : 'crashed', target, mult);
    setMsg(
      `Crashed at ${crashAt}x · ${
        payoutCoins > 0 ? `+${formatCoins(payoutCoins)}` : `-${formatCoins(betCoins)}`
      }`
    );
  }

  return (
    <div className="min-h-screen bg-[#120a2e] text-white p-4 flex flex-col justify-between max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-black text-amber-300">Aviator</h1>
        <Link href="/" className="text-xs font-bold text-amber-200 underline">
          Lobby
        </Link>
      </div>

      <div className="my-6 bg-[#1e124a] border border-amber-400/40 rounded-2xl p-5 space-y-4 text-center">
        <p className="text-sm font-bold text-amber-200">{msg}</p>

        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { id: 'low', label: '1.5x Safe' },
              { id: 'mid', label: '2.2x Mid' },
              { id: 'high', label: '4.0x High' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTarget(item.id)}
              className={`py-3.5 rounded-xl font-black border-2 text-xs ${
                target === item.id
                  ? 'bg-amber-400 text-slate-950 border-white'
                  : 'bg-purple-950 text-purple-100 border-amber-400/30'
              }`}
            >
              {item.label}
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
          onClick={launchRound}
          className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm"
        >
          LAUNCH · {formatCoins(coins)}
        </button>
      </div>

      <VirtualCoinsNotice className="text-center" />
    </div>
  );
}
