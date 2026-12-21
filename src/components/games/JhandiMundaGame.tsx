'use client';

import { useMemo, useState } from 'react';
import LivePlayersBar from './LivePlayersBar';
import { useGameTable } from '@/hooks/useGameTable';
import { formatPkr } from '@/lib/bot-lobby';

const SYMBOLS = ['crown', 'flag', 'heart', 'spade', 'diamond', 'club'];

export default function JhandiMundaGame() {
  const choices = useMemo(() => SYMBOLS, []);
  const { players, walletPkr, resetTable, applyRoundResult } = useGameTable('jhandi-munda', choices);
  const [betPkr, setBetPkr] = useState(500);
  const [dice, setDice] = useState<string[] | null>(null);
  const [lastMsg, setLastMsg] = useState<string | null>(null);

  function rollDice(pickSymbol: string) {
    if (walletPkr < betPkr) return;
    const rolled = Array.from({ length: 6 }, () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
    const hits = rolled.filter((s) => s === pickSymbol).length;
    const winner = hits >= 2 ? pickSymbol : rolled[0];
    const mult = hits >= 3 ? 3.2 : hits === 2 ? 2.0 : 1.95;

    const { payoutPkr } = applyRoundResult(betPkr, pickSymbol, winner, mult);
    setDice(rolled);
    setLastMsg(
      hits >= 2
        ? `${pickSymbol.toUpperCase()} matched ${hits}x · Won +${formatPkr(payoutPkr)}`
        : `Only ${hits} match · Lost -${formatPkr(betPkr)}`
    );
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto p-3 text-white">
      <div className="flex justify-between items-center bg-[#14173a] border border-rose-500/25 rounded-2xl p-3">
        <h2 className="font-extrabold text-base">Jhandi Munda</h2>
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

      <div className="grid grid-cols-6 gap-1.5 bg-black/30 rounded-2xl p-3 text-center text-xs font-black">
        {(dice ?? Array(6).fill('?')).map((d, i) => (
          <div key={i} className="py-3 rounded-xl bg-white/10 uppercase">{d.slice(0, 3)}</div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {SYMBOLS.map((sym) => (
          <button
            key={sym}
            type="button"
            onClick={() => rollDice(sym)}
            className="py-2.5 rounded-xl bg-rose-700 font-extrabold text-xs uppercase"
          >
            {sym}
          </button>
        ))}
      </div>

      {lastMsg && <p className="text-center text-xs font-bold text-amber-300">{lastMsg}</p>}
      <LivePlayersBar players={players} onShuffle={resetTable} />
    </div>
  );
}
