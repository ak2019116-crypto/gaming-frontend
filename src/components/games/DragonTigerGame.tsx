'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const CHOICES = ['dragon', 'tiger', 'tie'];

export default function DragonTigerGame() {
  const choices = useMemo(() => CHOICES, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('dragon-vs-tiger', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [result, setResult] = useState<{ dragon: number; tiger: number; winner: string; payoutPkr: number } | null>(null);

  function playRound(pick: 'dragon' | 'tiger' | 'tie') {
    if (walletPkr < betPkr) return;
    const dragon = Math.floor(Math.random() * 13) + 1;
    const tiger = Math.floor(Math.random() * 13) + 1;
    const winner = dragon > tiger ? 'dragon' : tiger > dragon ? 'tiger' : 'tie';
    const mult = winner === 'tie' ? 8 : 1.95;
    const { payoutPkr } = applyRoundResult(betPkr, pick, winner, mult);
    setResult({ dragon, tiger, winner, payoutPkr });
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex items-center justify-between bg-[#14173a] border border-amber-400/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Dragon vs Tiger</h2>
        <span className="text-sm font-black text-amber-300">{formatPkr(walletPkr)}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 bg-black/30 rounded-2xl p-4 text-center">
        <div className="bg-orange-950/60 border border-orange-500/30 rounded-xl p-3">
          <p className="text-xs text-orange-300 font-bold">DRAGON</p>
          <p className="text-3xl font-black mt-1">{result ? result.dragon : '--'}</p>
        </div>
        <div className="bg-red-950/60 border border-red-500/30 rounded-xl p-3">
          <p className="text-xs text-red-300 font-bold">TIGER</p>
          <p className="text-3xl font-black mt-1">{result ? result.tiger : '--'}</p>
        </div>
      </div>

      <div className="flex gap-2 justify-center">
        {[200, 500, 1000, 2000].map((amt) => (
          <button
            key={amt}
            type="button"
            onClick={() => setBetPkr(amt)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              betPkr === amt ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            Rs. {amt}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => playRound('dragon')} className="py-3 rounded-xl bg-orange-600 font-black text-xs">
          DRAGON (1.95x)
        </button>
        <button type="button" onClick={() => playRound('tie')} className="py-3 rounded-xl bg-amber-500 text-slate-950 font-black text-xs">
          TIE (8x)
        </button>
        <button type="button" onClick={() => playRound('tiger')} className="py-3 rounded-xl bg-red-600 font-black text-xs">
          TIGER (1.95x)
        </button>
      </div>

      {result && (
        <p className="text-center text-xs font-bold text-amber-300 uppercase">
          Winner: {result.winner} ·{' '}
          <span className={result.payoutPkr > 0 ? 'text-emerald-400' : 'text-rose-400'}>
            {result.payoutPkr > 0 ? `+${formatPkr(result.payoutPkr)}` : `-${formatPkr(betPkr)}`}
          </span>
        </p>
      )}

      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
