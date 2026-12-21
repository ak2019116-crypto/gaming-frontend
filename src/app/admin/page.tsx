'use client';

import { useState } from 'react';

const WORKER_URL =
  process.env.NEXT_PUBLIC_WORKER_URL || 'https://gaming-backend.ak20191116.workers.dev';

export default function AdminPage() {
  const [secret, setSecret] = useState('');
  const [data, setData] = useState<{ totalUsers: number; activeUsers: number; totalGames: number } | null>(null);
  const [error, setError] = useState('');

  async function loadStats() {
    setError('');
    const res = await fetch(`${WORKER_URL}/api/admin/overview`, {
      headers: { 'x-admin-secret': secret },
    });
    const json = await res.json();
    if (!res.ok) setError(json.error || 'Unauthorized');
    else setData(json);
  }

  return (
    <div className="min-h-screen bg-[#090b1f] text-white p-4 max-w-xl mx-auto space-y-4">
      <h1 className="text-lg font-extrabold text-amber-300">Admin Panel</h1>
      <div className="flex gap-2">
        <input
          type="password"
          placeholder="ADMIN_SECRET"
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          className="flex-1 bg-white/10 rounded-xl px-3 py-2 text-xs"
        />
        <button onClick={loadStats} className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs">
          LOAD
        </button>
      </div>
      {error && <p className="text-xs text-rose-400 font-bold">{error}</p>}
      {data && (
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-[#15193f] rounded-xl p-3"><p className="text-[10px] text-slate-400">Users</p><p className="text-lg font-black">{data.totalUsers}</p></div>
          <div className="bg-[#15193f] rounded-xl p-3"><p className="text-[10px] text-slate-400">Active</p><p className="text-lg font-black">{data.activeUsers}</p></div>
          <div className="bg-[#15193f] rounded-xl p-3"><p className="text-[10px] text-slate-400">Games</p><p className="text-lg font-black">{data.totalGames}</p></div>
        </div>
      )}
    </div>
  );
}
