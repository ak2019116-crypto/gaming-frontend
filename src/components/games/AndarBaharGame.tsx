'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['andar', 'bahar'];

export default function AndarBaharGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('andar-bahar', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);

  function dealSide(pick: 'andar' | 'bahar') {
    if (walletPkr < betPkr) return;
    const winner = Math.random() < 0.5 ? 'andar' : 'bahar';
    const { payoutPkr } = applyRoundResult(betPkr, pick, winner, 1.95);
    setMsg(`Matched on ${winner.toUpperCase()} · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`);
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex items-center justify-between bg-[#14173a] border border-cyan-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Andar Bahar</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => dealSide('andar')} className="py-4 rounded-2xl bg-cyan-600 font-black text-sm">
          🎴 ANDAR (1.95x)
        </button>
        <button type="button" onClick={() => dealSide('bahar')} className="py-4 rounded-2xl bg-blue-700 font-black text-sm">
          🎴 BAHAR (1.95x)
        </button>
      </div>
      {msg && <p className="text-center text-xs font-bold text-amber-300">{msg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
