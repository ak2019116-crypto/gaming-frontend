'use client';

import { useState } from 'react';
import { apiLogin, apiRegister } from '@/lib/worker-api';
import { clearSessionUser, loadSessionUser, saveSessionUser } from '@/lib/session';

export default function SettingsPage() {
  const [user, setUser] = useState(() => loadSessionUser());
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function onRegister() {
    const res = await apiRegister({ username, email, password });
    if (res.user) {
      saveSessionUser(res.user);
      setUser(res.user);
      setMsg('Registered & logged in!');
    } else setMsg(res.error || 'Error');
  }

  async function onLogin() {
    const res = await apiLogin({ email, password });
    if (res.user) {
      saveSessionUser(res.user);
      setUser(res.user);
      setMsg('Logged in!');
    } else setMsg(res.error || 'Error');
  }

  return (
    <div className="min-h-screen bg-[#0b0e26] text-white p-4 pb-24 max-w-xl mx-auto space-y-4">
      <h1 className="text-lg font-extrabold text-amber-300">Account & Settings</h1>
      {user ? (
        <div className="bg-[#15193f] border border-purple-500/25 rounded-2xl p-4 space-y-2 text-xs">
          <p className="font-bold text-sm">{user.username} ({user.uid})</p>
          <p className="text-slate-300">{user.email}</p>
          <button
            onClick={() => {
              clearSessionUser();
              setUser(null);
            }}
            className="mt-2 px-4 py-2 rounded-xl bg-rose-600 font-bold"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="bg-[#15193f] border border-purple-500/25 rounded-2xl p-4 space-y-2.5">
          <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-black/30 rounded-xl px-3 py-2 text-xs" />
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-black/30 rounded-xl px-3 py-2 text-xs" />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black/30 rounded-xl px-3 py-2 text-xs" />
          <div className="grid grid-cols-2 gap-2">
            <button onClick={onRegister} className="py-2.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs">REGISTER</button>
            <button onClick={onLogin} className="py-2.5 rounded-xl bg-indigo-600 font-black text-xs">LOGIN</button>
          </div>
        </div>
      )}
      {msg && <p className="text-xs text-emerald-400 font-bold">{msg}</p>}
    </div>
  );
}
