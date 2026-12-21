'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['red', 'black'];

export default function RedBlackGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('red-vs-black', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);

  function flip(pick: 'red' | 'black') {
    if (walletPkr < betPkr) return;
    const winner = Math.random() < 0.5 ? 'red' : 'black';
    const { payoutPkr } = applyRoundResult(betPkr, pick, winner, 1.95);
    setMsg(`Card: ${winner.toUpperCase()} · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`);
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex items-center justify-between bg-[#14173a] border border-red-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Red vs Black</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => flip('red')} className="py-4 rounded-2xl bg-red-600 font-black text-sm">🔴 RED (1.95x)</button>
        <button type="button" onClick={() => flip('black')} className="py-4 rounded-2xl bg-slate-800 border border-white/20 font-black text-sm">⚫ BLACK (1.95x)</button>
      </div>
      {msg && <p className="text-center text-xs font-bold text-amber-300">{msg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
