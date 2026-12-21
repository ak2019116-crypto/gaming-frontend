export interface BotPlayer {
  id: string;
  name: string;
  avatar: string;
  city: string;
  balancePkr: number;
  lastBetPkr: number;
  lastChoice: string;
  lastDeltaPkr: number;
  isOnline: boolean;
}

const FIRST_NAMES = [
  'Bilal', 'Usman', 'Hamza', 'Zain', 'Ayesha', 'Hina', 'Sana', 'Kamran',
  'Tariq', 'Danish', 'Farhan', 'Nadia', 'Asad', 'Saad', 'Mahnoor', 'Rizwan',
  'Fahad', 'Iqra', 'Junaid', 'Salman', 'Sadia', 'Waqas', 'Zohaib', 'Mariam',
  'Hassan', 'Adeel', 'Areeba', 'Kashif', 'Taimoor', 'Noman', 'Rabia', 'Umair',
];

const LAST_NAMES = [
  'Khan', 'Ahmed', 'Memon', 'Shah', 'Raza', 'Malik', 'Chaudhry', 'Soomro',
  'Qureshi', 'Butt', 'Jatoi', 'Hashmi', 'Abbasi', 'Siddiqui', 'Laghari', 'Khattak',
];

const CITIES = [
  'Karachi', 'Lahore', 'Islamabad', 'Sukkur', 'Multan', 'Faisalabad', 'Hyderabad', 'Rawalpindi',
];

const AVATARS = ['🧑🏽', '👩🏻', '🧔🏽', '👨🏼', '👩🏽', '🧑🏻', '🧔🏻', '👨🏽', '🧕🏽', '🧑🏼'];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function formatPkr(amount: number): string {
  return `Rs. ${Math.max(0, Math.round(amount)).toLocaleString('en-PK')}`;
}

export function createGameBots(gameSlug: string, count = 15): BotPlayer[] {
  const usedNames = new Set<string>();
  const bots: BotPlayer[] = [];

  for (let i = 0; i < count; i++) {
    let fullName = '';
    do {
      fullName = `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
    } while (usedNames.has(fullName));
    usedNames.add(fullName);

    const balancePkr = randomInt(1200, 95000);
    const lastBetPkr = pick([100, 200, 500, 1000, 2000, 5000]);

    bots.push({
      id: `${gameSlug}-p-${randomInt(100000, 999999)}-${i}`,
      name: fullName,
      avatar: pick(AVATARS),
      city: pick(CITIES),
      balancePkr,
      lastBetPkr,
      lastChoice: 'Waiting',
      lastDeltaPkr: 0,
      isOnline: true,
    });
  }

  return bots;
}

export function simulateBotsRound(
  bots: BotPlayer[],
  choices: string[],
  winningChoice: string,
  payoutMultiplier = 1.95
): BotPlayer[] {
  return bots.map((bot) => {
    const choice = pick(choices);
    const baseBet = pick([100, 250, 500, 1000, 2500, 5000]);
    const bet = Math.min(baseBet, Math.max(100, bot.balancePkr));

    if (bot.balancePkr < 150) {
      const reload = randomInt(5000, 25000);
      return {
        ...bot,
        balancePkr: bot.balancePkr + reload,
        lastBetPkr: 100,
        lastChoice: choice,
        lastDeltaPkr: reload,
      };
    }

    const won = choice === winningChoice;
    const delta = won ? Math.round(bet * (payoutMultiplier - 1)) : -bet;
    const nextBalance = Math.max(100, bot.balancePkr + delta);

    return {
      ...bot,
      balancePkr: nextBalance,
      lastBetPkr: bet,
      lastChoice: choice,
      lastDeltaPkr: delta,
    };
  });
}
