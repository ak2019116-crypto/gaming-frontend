'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['red', 'green', 'violet'];

export default function WingoLotteryGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('wingo-lottery', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [draw, setDraw] = useState<{ num: number; color: string; payoutPkr: number } | null>(null);

  function betColor(color: 'red' | 'green' | 'violet') {
    if (walletPkr < betPkr) return;
    const num = Math.floor(Math.random() * 10);
    const winningColor = num % 5 === 0 ? 'violet' : num % 2 === 0 ? 'red' : 'green';
    const mult = winningColor === 'violet' ? 4.5 : 1.95;
    const { payoutPkr } = applyRoundResult(betPkr, color, winningColor, mult);
    setDraw({ num, color: winningColor, payoutPkr });
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex justify-between items-center bg-[#14173a] border border-fuchsia-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Wingo Lottery</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>

      <div className="flex gap-2 justify-center">
        {[200, 500, 1000, 2000].map((amt) => (
          <button
            key={amt}
            type="button"
            onClick={() => setBetPkr(amt)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              betPkr === amt ? 'bg-amber-400 text-slate-950' : 'bg-white/10'
            }`}
          >
            Rs. {amt}
          </button>
        ))}
      </div>

      <div className="bg-black/30 rounded-2xl p-4 text-center">
        <p className="text-xs text-slate-300">Latest Draw</p>
        <p className="text-4xl font-black text-amber-300">{draw ? draw.num : '--'}</p>
        {draw && (
          <p className="text-xs font-bold mt-1 uppercase">
            {draw.color} ·{' '}
            <span className={draw.payoutPkr > 0 ? 'text-emerald-400' : 'text-rose-400'}>
              {draw.payoutPkr > 0 ? `+${formatPkr(draw.payoutPkr)}` : `-${formatPkr(betPkr)}`}
            </span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => betColor('green')} className="py-3 rounded-xl bg-emerald-600 font-black text-xs">GREEN</button>
        <button type="button" onClick={() => betColor('violet')} className="py-3 rounded-xl bg-purple-600 font-black text-xs">VIOLET (4.5x)</button>
        <button type="button" onClick={() => betColor('red')} className="py-3 rounded-xl bg-rose-600 font-black text-xs">RED</button>
      </div>

      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
