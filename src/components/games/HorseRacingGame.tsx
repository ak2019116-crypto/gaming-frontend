'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const HORSES = ['1', '2', '3', '4'];

export default function HorseRacingGame() {
  const choices = useMemo(() => HORSES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('horse-racing', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [winner, setWinner] = useState<string | null>(null);

  function startRace(horse: string) {
    if (walletPkr < betPkr) return;
    const winHorse = HORSES[Math.floor(Math.random() * HORSES.length)];
    const { payoutPkr } = applyRoundResult(betPkr, horse, winHorse, 3.4);
    setWinner(`Horse #${winHorse} won · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`);
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex justify-between items-center bg-[#14173a] border border-lime-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Horse Racing</h2>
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

      <div className="grid grid-cols-2 gap-2">
        {HORSES.map((h) => (
          <button key={h} type="button" onClick={() => startRace(h)} className="py-3.5 rounded-xl bg-lime-700 font-black text-xs">
            🏇 HORSE #{h} (3.4x)
          </button>
        ))}
      </div>
      {winner && <p className="text-center text-xs font-bold text-amber-300">{winner}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
