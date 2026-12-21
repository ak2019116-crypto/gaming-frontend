'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  BotPlayer,
  createGameBots,
  simulateBotsRound,
} from '@/lib/bot-lobby';
import { loadSessionUser, saveSessionUser } from '@/lib/session';

const WALLET_KEY = 'uluck_demo_wallet_pkr';

export function useGameTable(gameSlug: string, choices: string[]) {
  const [players, setPlayers] = useState<BotPlayer[]>(() =>
    createGameBots(gameSlug, 15)
  );
  const [walletPkr, setWalletPkr] = useState<number>(25000);

  useEffect(() => {
    const session = loadSessionUser();
    if (session && typeof session.balancePkr === 'number') {
      setWalletPkr(session.balancePkr);
      return;
    }
    const saved = localStorage.getItem(WALLET_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (!Number.isNaN(parsed) && parsed >= 0) {
        setWalletPkr(parsed);
      }
    }
  }, []);

  const syncWallet = useCallback((nextBalance: number) => {
    const safe = Math.max(0, Math.round(nextBalance));
    setWalletPkr(safe);
    localStorage.setItem(WALLET_KEY, String(safe));

    const session = loadSessionUser();
    if (session) {
      saveSessionUser({ ...session, balancePkr: safe });
    }
  }, []);

  const resetTable = useCallback(() => {
    setPlayers(createGameBots(gameSlug, 15));
  }, [gameSlug]);

  const applyRoundResult = useCallback(
    (
      betPkr: number,
      userChoice: string,
      winningChoice: string,
      payoutMultiplier = 1.95
    ) => {
      const won = userChoice === winningChoice;
      const payoutPkr = won ? Math.round(betPkr * payoutMultiplier) : 0;
      const nextBalance = walletPkr - betPkr + payoutPkr;

      syncWallet(nextBalance);
      setPlayers((prev) =>
        simulateBotsRound(prev, choices, winningChoice, payoutMultiplier)
      );

      return { won, payoutPkr, nextBalance };
    },
    [choices, syncWallet, walletPkr]
  );

  return {
    players,
    walletPkr,
    syncWallet,
    resetTable,
    applyRoundResult,
  };
}
