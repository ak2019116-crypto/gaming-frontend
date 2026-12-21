import type { AuthUser } from './worker-api';

const KEY = 'gm_session_user';

export function saveSessionUser(user: AuthUser) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function loadSessionUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function clearSessionUser() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
}
