export interface AuthUser {
  uid?: string;
  username?: string;
  avatar?: string;
  balanceCoins?: number;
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

    return {
      uid: parsed.uid || '23647736',
      username: parsed.username || 'GuestPlayer',
      avatar: parsed.avatar || '👑',
      balanceCoins: Number.isFinite(savedCoins)
        ? savedCoins
        : (parsed.balanceCoins ?? 25000),
    };
  } catch {
    return null;
  }
}
