'use client';

import Link from 'next/link';
import DragonTigerGame from '@/components/games/DragonTigerGame';
import TeenPattiGame from '@/components/games/TeenPattiGame';
import RummyGame from '@/components/games/RummyGame';
import AndarBaharGame from '@/components/games/AndarBaharGame';
import BaccaratGame from '@/components/games/BaccaratGame';
import SevenUpDownGame from '@/components/games/SevenUpDownGame';
import RedBlackGame from '@/components/games/RedBlackGame';
import JhandiMundaGame from '@/components/games/JhandiMundaGame';
import WingoLotteryGame from '@/components/games/WingoLotteryGame';
import HorseRacingGame from '@/components/games/HorseRacingGame';
import FruitPartyGame from '@/components/games/FruitPartyGame';
import LuckyLotoGame from '@/components/games/LuckyLotoGame';

export default function GameClient({ slug }: { slug: string }) {
  function renderGame() {
    switch (slug) {
      case 'dragon-vs-tiger':
        return <DragonTigerGame />;
      case 'teen-patti':
        return <TeenPattiGame />;
      case 'rummy':
        return <RummyGame />;
      case 'andar-bahar':
        return <AndarBaharGame />;
      case 'baccarat':
        return <BaccaratGame />;
      case '7-up-down':
        return <SevenUpDownGame />;
      case 'red-vs-black':
        return <RedBlackGame />;
      case 'jhandi-munda':
        return <JhandiMundaGame />;
      case 'wingo-lottery':
        return <WingoLotteryGame />;
      case 'horse-racing':
        return <HorseRacingGame />;
      case 'fruit-party':
        return <FruitPartyGame />;
      case 'lucky-loto':
        return <LuckyLotoGame />;
      default:
        return <DragonTigerGame />;
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0e26] text-white pb-20">
      <div className="max-w-3xl mx-auto px-3 pt-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-xs font-bold text-amber-300 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-xl"
        >
          ← Back to U Luck Lobby
        </Link>
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
          {slug.replace(/-/g, ' ')}
        </span>
      </div>
      <div className="mt-2">{renderGame()}</div>
    </div>
  );
}
