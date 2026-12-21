'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['declare', 'drop'];

export default function RummyGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('rummy', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);

  function playHand(pick: 'declare' | 'drop') {
    if (walletPkr < betPkr) return;
    const valid = Math.random() > 0.45;
    const winner = valid ? 'declare' : 'drop';
    const mult = pick === 'declare' ? 2.1 : 1.5;
    const { payoutPkr } = applyRoundResult(betPkr, pick, winner, mult);
    setMsg(
      valid
        ? `Pure Sequence Matched! · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`
        : `Opponent Declared First · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`
    );
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex items-center justify-between bg-[#14173a] border border-emerald-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Rummy</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => playHand('declare')} className="py-4 rounded-2xl bg-emerald-600 font-black text-sm">
          🃏 DECLARE (2.1x)
        </button>
        <button type="button" onClick={() => playHand('drop')} className="py-4 rounded-2xl bg-teal-700 font-black text-sm">
          SAFE DROP (1.5x)
        </button>
      </div>
      {msg && <p className="text-center text-xs font-bold text-amber-300">{msg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
