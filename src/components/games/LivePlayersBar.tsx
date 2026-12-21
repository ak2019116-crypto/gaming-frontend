'use client';

import { RefreshCw } from 'lucide-react';
import type { BotPlayer } from '@/lib/bot-lobby';
import { formatPkr } from '@/lib/bot-lobby';

export default function LivePlayersBar({
  players,
  onShuffle,
}: {
  players: BotPlayer[];
  onShuffle: () => void;
}) {
  return (
    <div className="bg-[#121636] border border-purple-500/25 rounded-2xl p-3 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold text-amber-300">
          Live Table ({players.length} Players · Demo PKR)
        </span>
        <button
          type="button"
          onClick={onShuffle}
          className="flex items-center gap-1 text-[11px] font-bold bg-white/10 hover:bg-white/15 px-2.5 py-1 rounded-lg"
        >
          <RefreshCw className="w-3 h-3" /> Refresh Table
        </button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
        {players.map((p) => (
          <div
            key={p.id}
            className="bg-black/30 border border-white/10 rounded-xl p-1.5 text-[10px] leading-tight"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="truncate font-bold">
                {p.avatar} {p.name.split(' ')[0]}
              </span>
              <span className="text-[9px] text-emerald-400">●</span>
            </div>
            <p className="text-amber-300 font-extrabold mt-0.5 truncate">
              {formatPkr(p.balancePkr)}
            </p>
            <p
              className={`text-[9px] mt-0.5 ${
                p.lastDeltaPkr > 0
                  ? 'text-emerald-400'
                  : p.lastDeltaPkr < 0
                  ? 'text-rose-400'
                  : 'text-slate-400'
              }`}
            >
              {p.lastDeltaPkr > 0
                ? `+${formatPkr(p.lastDeltaPkr)}`
                : p.lastDeltaPkr < 0
                ? `-${formatPkr(Math.abs(p.lastDeltaPkr))}`
                : p.lastChoice}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
