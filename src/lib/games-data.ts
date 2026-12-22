export interface GameItem {
  slug: string;
  title: string;
  category: 'HOT' | 'CARDS' | 'SLOTS' | 'SOCIAL';
  gradient: string;
  icon: string;
  image: string;
  badge?: string;
}

export const ALL_GAMES: GameItem[] = [
  { slug: 'teen-patti', title: 'Teen Patti', category: 'CARDS', gradient: 'from-amber-700 to-purple-950', icon: '♠️', image: '/images/games/teen-patti.png', badge: 'HOT' },
  { slug: 'dragon-vs-tiger', title: 'Dragon Tiger', category: 'HOT', gradient: 'from-orange-700 to-red-950', icon: '🐉', image: '/images/games/dragon-tiger.png', badge: 'HOT' },
  { slug: '7-up-down', title: '7 Up Down', category: 'SOCIAL', gradient: 'from-sky-700 to-indigo-950', icon: '🎲', image: '/images/games/7-up-down.png' },
  { slug: 'andar-bahar', title: 'Andar Bahar', category: 'CARDS', gradient: 'from-emerald-700 to-teal-950', icon: '🎴', image: '/images/games/andar-bahar.png' },
  { slug: 'aviator', title: 'Aviator', category: 'HOT', gradient: 'from-indigo-700 to-slate-950', icon: '✈️', image: '/images/games/aviator.png', badge: 'NEW' },
  { slug: 'mines', title: 'Mines', category: 'SLOTS', gradient: 'from-cyan-700 to-slate-950', icon: '💎', image: '/images/games/mines.png', badge: 'NEW' },
  { slug: 'rummy', title: 'Rummy', category: 'CARDS', gradient: 'from-purple-700 to-slate-950', icon: '🃏', image: '/images/games/rummy.png', badge: 'HOT' },
  { slug: 'baccarat', title: 'Baccarat', category: 'CARDS', gradient: 'from-blue-700 to-indigo-950', icon: '🂡', image: '/images/games/baccarat.png' },
  { slug: 'wingo-lottery', title: 'Wingo Lottery', category: 'SLOTS', gradient: 'from-fuchsia-700 to-purple-950', icon: '🎱', image: '/images/games/wingo-lottery.png', badge: 'LIVE' },
  { slug: 'fruit-party', title: 'Fruit Party', category: 'SLOTS', gradient: 'from-pink-600 to-rose-950', icon: '🍒', image: '/images/games/fruit-party.png' },
  { slug: 'horse-racing', title: 'Horse Racing', category: 'SOCIAL', gradient: 'from-lime-700 to-emerald-950', icon: '🏇', image: '/images/games/horse-racing.png' },
  { slug: 'jhandi-munda', title: 'Jhandi Munda', category: 'SOCIAL', gradient: 'from-red-700 to-rose-950', icon: '🚩', image: '/images/games/jhandi-munda.png' },
  { slug: 'lucky-loto', title: 'Lucky Loto', category: 'SLOTS', gradient: 'from-violet-700 to-indigo-950', icon: '🍀', image: '/images/games/lucky-loto.png', badge: 'JACKPOT' },
  { slug: 'red-vs-black', title: 'Red vs Black', category: 'HOT', gradient: 'from-slate-700 to-red-950', icon: '🔴', image: '/images/games/red-vs-black.png' },
];
