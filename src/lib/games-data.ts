export interface GameItem {
  slug: string;
  title: string;
  category: 'Card' | 'Quick' | 'Dice & Wheel' | 'Slots & Loto';
  gradient: string;
  icon: string;
  badge?: string;
}

export const ALL_GAMES: GameItem[] = [
  { slug: 'rummy', title: 'Rummy', category: 'Card', gradient: 'from-emerald-600 to-teal-900', icon: '🃏', badge: 'HOT' },
  { slug: 'teen-patti', title: 'Teen Patti', category: 'Card', gradient: 'from-rose-600 to-purple-900', icon: '♠️', badge: 'TOP' },
  { slug: '7-up-down', title: '7 Up Down', category: 'Dice & Wheel', gradient: 'from-amber-500 to-orange-800', icon: '🎲' },
  { slug: 'jhandi-munda', title: 'Jhandi Munda', category: 'Dice & Wheel', gradient: 'from-red-600 to-rose-900', icon: '🚩', badge: 'HOT' },
  { slug: 'baccarat', title: 'Baccarat', category: 'Card', gradient: 'from-indigo-600 to-blue-950', icon: '🂡', badge: 'NEW' },
  { slug: 'wingo-lottery', title: 'Wingo Lottery', category: 'Slots & Loto', gradient: 'from-fuchsia-600 to-purple-950', icon: '🎱', badge: 'LIVE' },
  { slug: 'andar-bahar', title: 'Andar Bahar', category: 'Card', gradient: 'from-cyan-600 to-blue-900', icon: '🎴' },
  { slug: 'dragon-vs-tiger', title: 'Dragon vs Tiger', category: 'Quick', gradient: 'from-orange-600 to-red-950', icon: '🐉', badge: 'FAST' },
  { slug: 'horse-racing', title: 'Horse Racing', category: 'Quick', gradient: 'from-lime-600 to-green-900', icon: '🏇' },
  { slug: 'fruit-party', title: 'Fruit Party', category: 'Slots & Loto', gradient: 'from-pink-500 to-rose-900', icon: '🍒' },
  { slug: 'lucky-loto', title: 'Lucky Loto', category: 'Slots & Loto', gradient: 'from-violet-600 to-indigo-950', icon: '🍀', badge: 'JACKPOT' },
  { slug: 'red-vs-black', title: 'Red vs Black', category: 'Quick', gradient: 'from-slate-600 to-red-900', icon: '🔴' },
  { slug: 'aviator', title: 'Aviator', category: 'Quick', gradient: 'from-sky-600 via-indigo-800 to-slate-950', icon: '✈️', badge: 'NEW' },
  { slug: 'mines', title: 'Mines', category: 'Slots & Loto', gradient: 'from-emerald-600 via-teal-900 to-slate-950', icon: '💎', badge: 'NEW' },
];
