'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['player_a', 'player_b'];

export default function TeenPattiGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('teen-patti', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);

  function deal(pick: 'player_a' | 'player_b') {
    if (walletPkr < betPkr) return;
    const scoreA = Math.floor(Math.random() * 90) + 10;
    const scoreB = Math.floor(Math.random() * 90) + 10;
    const winner = scoreA >= scoreB ? 'player_a' : 'player_b';
    const { payoutPkr } = applyRoundResult(betPkr, pick, winner, 1.95);
    setMsg(
      `Hand A: ${scoreA} vs Hand B: ${scoreB} · ${
        payoutPkr > 0 ? `Won +${formatPkr(payoutPkr)}` : `Lost -${formatPkr(betPkr)}`
      }`
    );
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex items-center justify-between bg-[#14173a] border border-purple-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Teen Patti</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>

      <div className="flex gap-2 justify-center">
        {[200, 500, 1000, 5000].map((amt) => (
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

      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => deal('player_a')} className="py-4 rounded-2xl bg-rose-700 font-black text-sm">
          ♠️ SEAT A (1.95x)
        </button>
        <button type="button" onClick={() => deal('player_b')} className="py-4 rounded-2xl bg-purple-700 font-black text-sm">
          ♥️ SEAT B (1.95x)
        </button>
      </div>

      {msg && <p className="text-center text-xs font-bold text-amber-300">{msg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
