export const VIRTUAL_COINS_DISCLAIMER = 'Virtual coins only, no cash value';
export const DEFAULT_COINS_BALANCE = 25000;
export const LOW_COINS_THRESHOLD = 100;

export function formatCoins(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toLocaleString('en-US')} Coins`;
}
