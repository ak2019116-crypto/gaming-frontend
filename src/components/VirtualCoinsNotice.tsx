'use client';

import { VIRTUAL_COINS_DISCLAIMER } from '@/lib/coins';

export default function VirtualCoinsNotice({
  className = '',
}: {
  className?: string;
}) {
  return (
    <p
      role="note"
      className={`text-[11px] font-medium text-amber-200/90 bg-purple-950/60 border border-amber-400/25 rounded-lg px-2.5 py-1 ${className}`}
    >
      {VIRTUAL_COINS_DISCLAIMER}
    </p>
  );
}
