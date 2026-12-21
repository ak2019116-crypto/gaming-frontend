'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const FRUITS = ['🍒', '🍋', '🍇', '🍉'];

export default function FruitPartyGame() {
  const choices = useMemo(() => FRUITS, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('fruit-party', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [reels, setReels] = useState<string[]>(['🍒', '🍋', '🍇']);
  const [note, setNote] = useState<string | null>(null);

  function spin() {
    if (walletPkr < betPkr) return;
    const r = [0, 1, 2].map(() => FRUITS[Math.floor(Math.random() * FRUITS.length)]);
    const isJackpot = r[0] === r[1] && r[1] === r[2];
    const mult = isJackpot ? 6 : 1.9;
    const { payoutPkr } = applyRoundResult(betPkr, r[0], isJackpot ? r[0] : 'win', mult);
    setReels(r);
    setNote(isJackpot ? `Jackpot! +${formatPkr(payoutPkr)}` : `Spin complete · ${payoutPkr > 0 ? `+${formatPkr(payoutPkr)}` : `-${formatPkr(betPkr)}`}`);
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex justify-between items-center bg-[#14173a] border border-pink-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Fruit Party</h2>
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

      <div className="flex justify-center gap-3 bg-black/30 rounded-2xl p-4 text-4xl">
        {reels.map((f, i) => (
          <span key={i} className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">{f}</span>
        ))}
      </div>
      <button type="button" onClick={spin} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-600 to-amber-500 font-black text-sm text-slate-950">
        SPIN ({formatPkr(betPkr)})
      </button>
      {note && <p className="text-center text-xs font-bold text-amber-300">{note}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
