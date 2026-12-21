const WORKER_URL =
  process.env.NEXT_PUBLIC_WORKER_URL || 'https://gaming-backend.ak20191116.workers.dev';

export interface AuthUser {
  id: string;
  uid: string;
  username: string;
  email: string;
  avatarUrl?: string;
  role: 'user' | 'admin';
  suspended: boolean;
  balancePkr: number;
  referralCode: string;
  createdAt: string;
}

export async function apiRegister(payload: {
  username: string;
  email: string;
  password: string;
  referralCode?: string;
}) {
  const res = await fetch(`${WORKER_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function apiLogin(payload: { email: string; password: string }) {
  const res = await fetch(`${WORKER_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function apiGetMe(userId: string) {
  const res = await fetch(`${WORKER_URL}/api/user/me?userId=${encodeURIComponent(userId)}`);
  return res.json();
}

export async function apiPlayGame(payload: {
  userId: string;
  slug: string;
  betPkr: number;
  choice: string;
}) {
  const res = await fetch(`${WORKER_URL}/api/games/play`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function apiWalletRequest(payload: {
  userId: string;
  type: 'demo_add' | 'demo_withdraw';
  amountPkr: number;
  note?: string;
}) {
  const res = await fetch(`${WORKER_URL}/api/wallet/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
