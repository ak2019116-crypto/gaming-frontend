'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';
import {
  DEFAULT_COINS_BALANCE,
  formatCoins,
  LOW_COINS_THRESHOLD,
} from '@/lib/coins';
import { loadSessionUser, saveSessionUser } from '@/lib/session';

export default function WalletPage() {
  const initialUser = useMemo(() => loadSessionUser(), []);
  const [coins, setCoins] = useState<number>(
    initialUser?.balanceCoins ?? DEFAULT_COINS_BALANCE
  );
  const [status, setStatus] = useState<string>('');

  const userId = initialUser?.uid || initialUser?.id || '23647736';

  function updateCoins(amount: number, label: string) {
    const next = Math.max(0, Math.round(coins + amount));
    setCoins(next);
    saveSessionUser({
      ...(initialUser || {}),
      id: userId,
      uid: userId,
      balanceCoins: next,
    });
    setStatus(`${label}: +${formatCoins(amount)}`);
  }

  return (
    <div className="min-h-screen bg-[#0d0924] text-white p-4 pb-24 max-w-xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-extrabold text-amber-300">
          U Luck Virtual Wallet
        </h1>
        <Link href="/" className="text-xs font-bold text-amber-200 underline">
          Back to Lobby
        </Link>
      </div>

      <div className="bg-[#18123b] border border-amber-400/35 rounded-2xl p-4 space-y-2">
        <p className="text-xs text-purple-200">
          {initialUser?.username || 'GuestPlayer'} · ID: {userId}
        </p>
        <p className="text-2xl font-black text-amber-300">
          {formatCoins(coins)}
        </p>
        <VirtualCoinsNotice />
      </div>

      <div className="bg-[#18123b] border border-amber-400/35 rounded-2xl p-4 space-y-3">
        <p className="text-xs text-purple-100">
          Free virtual coin refills (no real money, no withdrawal).
        </p>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => updateCoins(1000, 'Daily Bonus')}
            className="py-2.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs"
          >
            CLAIM +1,000
          </button>

          <button
            type="button"
            onClick={() =>
              updateCoins(
                coins < LOW_COINS_THRESHOLD ? 5000 : 2000,
                coins < LOW_COINS_THRESHOLD
                  ? 'Low-Balance Refill'
                  : 'Free Refill'
              )
            }
            className="py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs"
          >
            {coins < LOW_COINS_THRESHOLD ? 'REFILL +5,000' : 'REFILL +2,000'}
          </button>
        </div>

        {status && (
          <p className="text-xs text-emerald-300 font-bold">{status}</p>
        )}
      </div>
    </div>
  );
}
