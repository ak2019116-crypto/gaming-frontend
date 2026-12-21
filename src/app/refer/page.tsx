'use client';

import { loadSessionUser } from '@/lib/session';

export default function ReferPage() {
  const user = loadSessionUser();
  const code = user?.referralCode || 'REF100001';

  return (
    <div className="min-h-screen bg-[#0b0e26] text-white p-4 pb-24 max-w-xl mx-auto space-y-4">
      <h1 className="text-lg font-extrabold text-amber-300">Refer & Earn</h1>
      <div className="bg-[#15193f] border border-purple-500/25 rounded-2xl p-4 space-y-2">
        <p className="text-xs text-slate-300">Your Referral Code</p>
        <p className="text-xl font-black text-emerald-400">{code}</p>
        <p className="text-xs text-slate-400">Admin-controlled demo PKR bonus per friend.</p>
      </div>
    </div>
  );
}
