'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['player', 'banker', 'tie'];

export default function BaccaratGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('baccarat', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);

  function deal(pick: 'player' | 'banker' | 'tie') {
    if (walletPkr < betPkr) return;
    const p = Math.floor(Math.random() * 10);
    const b = Math.floor(Math.random() * 10);
    const winner = p > b ? 'player' : b > p ? 'banker' : 'tie';
    const mult = winner === 'tie' ? 8 : 1.95;
    const { payoutPkr } = applyRoundResult(betPkr, pick, winner, mult);
    setMsg(`Player ${p} - Banker ${b} · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`);
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex items-center justify-between bg-[#14173a] border border-indigo-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Baccarat</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => deal('player')} className="py-3.5 rounded-xl bg-indigo-600 font-black text-xs">PLAYER</button>
        <button type="button" onClick={() => deal('tie')} className="py-3.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs">TIE (8x)</button>
        <button type="button" onClick={() => deal('banker')} className="py-3.5 rounded-xl bg-blue-800 font-black text-xs">BANKER</button>
      </div>
      {msg && <p className="text-center text-xs font-bold text-amber-300">{msg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
