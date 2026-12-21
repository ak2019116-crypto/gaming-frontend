import { ALL_GAMES } from '@/lib/games-data';
import GameClient from './GameClient';

export function generateStaticParams() {
  return ALL_GAMES.map((game) => ({
    slug: game.slug,
  }));
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <GameClient slug={slug} />;
}
