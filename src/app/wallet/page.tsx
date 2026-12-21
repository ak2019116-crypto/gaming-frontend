'use client';

import { useState } from 'react';
import { apiWalletRequest } from '@/lib/worker-api';
import { loadSessionUser } from '@/lib/session';
import { formatPkr } from '@/lib/bot-lobby';

export default function WalletPage() {
  const user = loadSessionUser();
  const [amount, setAmount] = useState(5000);
  const [note, setNote] = useState('Demo PKR top-up request');
  const [status, setStatus] = useState('');

  async function submitRequest(type: 'demo_add' | 'demo_withdraw') {
    if (!user) {
      setStatus('Pehle Settings/Login se session user save karein.');
      return;
    }
    const res = await apiWalletRequest({ userId: user.id, type, amountPkr: amount, note });
    setStatus(res.error ? res.error : `Request submitted (${res.tx?.status || 'pending'})`);
  }

  return (
    <div className="min-h-screen bg-[#0b0e26] text-white p-4 pb-24 max-w-xl mx-auto space-y-4">
      <h1 className="text-lg font-extrabold text-amber-300">Wallet (Demo PKR)</h1>
      <div className="bg-[#15193f] border border-purple-500/25 rounded-2xl p-4">
        <p className="text-xs text-slate-300">Current Balance</p>
        <p className="text-2xl font-black text-amber-300">{formatPkr(user?.balancePkr ?? 25000)}</p>
      </div>
      <div className="bg-[#15193f] border border-purple-500/25 rounded-2xl p-4 space-y-3">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full bg-black/30 border border-white/15 rounded-xl px-3 py-2 text-sm"
        />
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full bg-black/30 border border-white/15 rounded-xl px-3 py-2 text-sm"
        />
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => submitRequest('demo_add')} className="py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs">
            ADD DEMO PKR
          </button>
          <button onClick={() => submitRequest('demo_withdraw')} className="py-2.5 rounded-xl bg-rose-600 font-black text-xs">
            WITHDRAW DEMO
          </button>
        </div>
        {status && <p className="text-xs text-amber-200 font-bold">{status}</p>}
      </div>
    </div>
  );
}
