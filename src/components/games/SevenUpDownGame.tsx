'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['down', 'lucky7', 'up'];

export default function SevenUpDownGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('7-up-down', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);

  function roll(pick: 'down' | 'lucky7' | 'up') {
    if (walletPkr < betPkr) return;
    const total = Math.floor(Math.random() * 6) + 1 + (Math.floor(Math.random() * 6) + 1);
    const winner = total < 7 ? 'down' : total > 7 ? 'up' : 'lucky7';
    const mult = winner === 'lucky7' ? 5 : 1.95;
    const { payoutPkr } = applyRoundResult(betPkr, pick, winner, mult);
    setMsg(`Dice Total: ${total} · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`);
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex items-center justify-between bg-[#14173a] border border-amber-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">7 Up Down</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => roll('down')} className="py-3.5 rounded-xl bg-amber-700 font-black text-xs">2–6 DOWN</button>
        <button type="button" onClick={() => roll('lucky7')} className="py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-black text-xs">7 (5x)</button>
        <button type="button" onClick={() => roll('up')} className="py-3.5 rounded-xl bg-orange-600 font-black text-xs">8–12 UP</button>
      </div>
      {msg && <p className="text-center text-xs font-bold text-amber-300">{msg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
