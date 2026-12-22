'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import VirtualCoinsNotice from '@/components/VirtualCoinsNotice';

const DragonTigerGame = dynamic(() => import('@/components/games/DragonTigerGame'), { ssr: false });
const AndarBaharGame = dynamic(() => import('@/components/games/AndarBaharGame'), { ssr: false });
const BaccaratGame = dynamic(() => import('@/components/games/BaccaratGame'), { ssr: false });
const TeenPattiGame = dynamic(() => import('@/components/games/TeenPattiGame'), { ssr: false });
const RummyGame = dynamic(() => import('@/components/games/RummyGame'), { ssr: false });
const WingoLotteryGame = dynamic(() => import('@/components/games/WingoLotteryGame'), { ssr: false });
const FruitPartyGame = dynamic(() => import('@/components/games/FruitPartyGame'), { ssr: false });
const HorseRacingGame = dynamic(() => import('@/components/games/HorseRacingGame'), { ssr: false });
const SevenUpDownGame = dynamic(() => import('@/components/games/SevenUpDownGame'), { ssr: false });
const JhandiMundaGame = dynamic(() => import('@/components/games/JhandiMundaGame'), { ssr: false });
const LuckyLotoGame = dynamic(() => import('@/components/games/LuckyLotoGame'), { ssr: false });
const RedBlackGame = dynamic(() => import('@/components/games/RedBlackGame'), { ssr: false });
const AviatorGame = dynamic(() => import('@/components/games/AviatorGame'), { ssr: false });
const MinesGame = dynamic(() => import('@/components/games/MinesGame'), { ssr: false });

export default function GameClient({ slug }: { slug: string }) {
  const normalized = (slug || '').toLowerCase();

  switch (normalized) {
    case 'dragon-vs-tiger':
    case 'dragon-tiger':
      return <DragonTigerGame />;
    case 'andar-bahar':
      return <AndarBaharGame />;
    case 'baccarat':
      return <BaccaratGame />;
    case 'teen-patti':
      return <TeenPattiGame />;
    case 'rummy':
      return <RummyGame />;
    case 'wingo-lottery':
    case 'wingo':
      return <WingoLotteryGame />;
    case 'fruit-party':
      return <FruitPartyGame />;
    case 'horse-racing':
      return <HorseRacingGame />;
    case '7-up-down':
    case 'seven-up-down':
      return <SevenUpDownGame />;
    case 'jhandi-munda':
      return <JhandiMundaGame />;
    case 'lucky-loto':
      return <LuckyLotoGame />;
    case 'red-vs-black':
    case 'red-black':
      return <RedBlackGame />;
    case 'aviator':
      return <AviatorGame />;
    case 'mines':
      return <MinesGame />;
    default:
      return (
        <div className="min-h-screen bg-[#120a2e] text-white p-6 flex flex-col items-center justify-center gap-4 text-center">
          <h1 className="text-lg font-black text-amber-300">Game Not Found</h1>
          <p className="text-xs text-purple-200">Slug: {slug}</p>
          <VirtualCoinsNotice />
          <Link
            href="/"
            className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs"
          >
            Back to Lobby
          </Link>
        </div>
      );
  }
}
