'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_COINS_BALANCE } from '@/lib/coins';
import { loadSessionUser, saveSessionUser } from '@/lib/session';

export interface BotPlayer {
  id: string;
  name: string;
  avatar: string;
  balanceCoins: number;
  lastChoice: string;
  lastBet: number;
}

export interface RoundResult {
  payoutCoins: number;
  netCoins: number;
  nextBalance: number;
}

const DEFAULT_BOTS: BotPlayer[] = [
  { id: 'bot-1', name: 'Aarav_01', avatar: '👑', balanceCoins: 59735, lastChoice: 'dragon', lastBet: 500 },
  { id: 'bot-2', name: 'Zoya_02', avatar: '🦊', balanceCoins: 52328, lastChoice: 'tiger', lastBet: 1000 },
  { id: 'bot-3', name: 'Bilal_03', avatar: '🦁', balanceCoins: 30011, lastChoice: 'dragon', lastBet: 250 },
  { id: 'bot-4', name: 'Kabir_04', avatar: '🦉', balanceCoins: 25111, lastChoice: 'tie', lastBet: 100 },
];

export function useGameTable(gameSlug: string, choices: string[]) {
  const initialBalance = useMemo(() => {
    const user = loadSessionUser();
    return typeof user?.balanceCoins === 'number' && Number.isFinite(user.balanceCoins)
      ? Math.max(0, Math.round(user.balanceCoins))
      : DEFAULT_COINS_BALANCE;
  }, []);

  const [walletPkr, setWalletPkr] = useState<number>(initialBalance);
  const [players, setPlayers] = useState<BotPlayer[]>(DEFAULT_BOTS);

  useEffect(() => {
    const user = loadSessionUser();
    if (typeof user?.balanceCoins === 'number' && Number.isFinite(user.balanceCoins)) {
      setWalletPkr(Math.max(0, Math.round(user.balanceCoins)));
    }
  }, [gameSlug]);

  const syncWallet = useCallback((nextBalance: number) => {
    const safe = Math.max(0, Math.round(nextBalance));
    setWalletPkr(safe);
    const currentUser = loadSessionUser() || {};
    saveSessionUser({
      ...currentUser,
      balanceCoins: safe,
    });
  }, []);

  const resetTable = useCallback(() => {
    setPlayers(DEFAULT_BOTS);
  }, []);

  const applyRoundResult = useCallback(
    (
      betCoins: number,
      userChoice: string,
      winningChoice: string,
      payoutMultiplier = 1.95
    ): RoundResult => {
      const safeBet = Math.max(0, Math.round(betCoins));
      const won = userChoice === winningChoice;
      const payoutCoins = won ? Math.round(safeBet * payoutMultiplier) : 0;
      const netCoins = payoutCoins - safeBet;
      const nextBalance = Math.max(0, walletPkr + netCoins);

      syncWallet(nextBalance);

      setPlayers((prev) =>
        prev.map((bot) => {
          const picked = choices[Math.floor(Math.random() * choices.length)] || winningChoice;
          const botBet = Math.min(bot.balanceCoins, Math.max(50, Math.round(bot.lastBet || 200)));
          const botWon = picked === winningChoice;
          const delta = botWon ? Math.round(botBet * (payoutMultiplier - 1)) : -botBet;
          return {
            ...bot,
            lastChoice: picked,
            lastBet: botBet,
            balanceCoins: Math.max(500, bot.balanceCoins + delta),
          };
        })
      );

      return { payoutCoins, netCoins, nextBalance };
    },
    [choices, syncWallet, walletPkr]
  );

  return {
    players,
    walletPkr,
    coins: walletPkr,
    syncWallet,
    resetTable,
    applyRoundResult,
  };
}
