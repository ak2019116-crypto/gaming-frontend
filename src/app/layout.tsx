import type { Metadata } from 'next';
import './globals.css';
import BottomNav from '@/components/BottomNav';

export const metadata: Metadata = {
  title: 'Gaming Lobby — Demo PKR Platform',
  description: 'Multi-game lobby with live 15-player tables and demo PKR wallet.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#090b1f] text-white antialiased">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
