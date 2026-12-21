'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const BALLS = ['1', '3', '7', '9'];

export default function LuckyLotoGame() {
  const choices = useMemo(() => BALLS, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('lucky-loto', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);

  function pickBall(ball: string) {
    if (walletPkr < betPkr) return;
    const draw = BALLS[Math.floor(Math.random() * BALLS.length)];
    const { payoutPkr } = applyRoundResult(betPkr, ball, draw, 3.6);
    setMsg(`Draw Ball: ${draw} · ${payoutPkr > 0 ? `Won +${formatPkr(payoutPkr)}` : `Lost -${formatPkr(betPkr)}`}`);
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex justify-between items-center bg-[#14173a] border border-violet-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Lucky Loto</h2>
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

      <div className="grid grid-cols-4 gap-2">
        {BALLS.map((b) => (
          <button key={b} type="button" onClick={() => pickBall(b)} className="py-4 rounded-full bg-violet-600 font-black text-base">
            {b}
          </button>
        ))}
      </div>
      {msg && <p className="text-center text-xs font-bold text-amber-300">{msg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
