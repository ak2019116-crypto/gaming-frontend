export interface AuthUser {
  id?: string;
  uid?: string;
  username?: string;
  email?: string;
  avatar?: string;
  balanceCoins?: number;
  referralCode?: string;
}

const SESSION_KEY = 'uluck_guest_session_v1';
const COINS_KEY = 'uluck_virtual_coins_v1';

export function loadSessionUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    const parsed: AuthUser = raw ? JSON.parse(raw) : {};
    const savedCoinsRaw = window.localStorage.getItem(COINS_KEY);
    const savedCoins = savedCoinsRaw ? Number(savedCoinsRaw) : NaN;
    const resolvedUid = parsed.uid || parsed.id || '23647736';

    return {
      id: parsed.id || resolvedUid,
      uid: resolvedUid,
      username: parsed.username || 'GuestPlayer',
      email: parsed.email || 'guest@uluck.local',
      avatar: parsed.avatar || '👑',
      balanceCoins: Number.isFinite(savedCoins)
        ? savedCoins
        : (parsed.balanceCoins ?? 25000),
      referralCode: parsed.referralCode || 'ULUCK100',
    };
  } catch {
    return null;
  }
}

export function saveSessionUser(user: AuthUser): void {
  if (typeof window === 'undefined') return;

  try {
    const existing = loadSessionUser() || {};
    const resolvedUid = user.uid || user.id || existing.uid || existing.id || '23647736';
    const merged: AuthUser = {
      ...existing,
      ...user,
      id: user.id || resolvedUid,
      uid: resolvedUid,
      username: user.username || existing.username || 'GuestPlayer',
      email: user.email || existing.email || 'guest@uluck.local',
      avatar: user.avatar || existing.avatar || '👑',
      referralCode: user.referralCode || existing.referralCode || 'ULUCK100',
    };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(merged));
    if (typeof merged.balanceCoins === 'number' && Number.isFinite(merged.balanceCoins)) {
      window.localStorage.setItem(
        COINS_KEY,
        String(Math.max(0, Math.round(merged.balanceCoins)))
      );
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearSessionUser(): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.localStorage.removeItem(COINS_KEY);
  } catch {
    // Ignore storage errors
  }
}
