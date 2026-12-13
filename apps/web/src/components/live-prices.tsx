'use client';

import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useFeaturedQuotes } from '@/hooks/use-featured-quotes';
import { cn } from '@/lib/cn';
import { formatSignedPercent } from '@/lib/format';
import { formatCents, toCents } from '@/lib/money';

export function LivePrices() {
  const { data, isPending, isError } = useFeaturedQuotes();
  const isLive = data?.source === 'live';
  const statusLabel = isPending
    ? 'Loading'
    : isError
      ? 'Unavailable'
      : isLive
        ? 'Live'
        : 'Last known';

  return (
    <Card
      title="Live market prices"
      className="w-full max-w-md bg-white/80 shadow-xl shadow-emerald-900/5 backdrop-blur dark:bg-zinc-900/70"
      action={
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <span
            className={cn('size-2 rounded-full', isLive ? 'bg-emerald-500' : 'bg-zinc-400')}
            aria-hidden="true"
          />
          {statusLabel}
        </span>
      }
    >
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800" aria-live="polite">
        {isPending &&
          [0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between py-3">
              <div className="h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-4 w-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          ))}

        {isError && (
          <p className="py-4 text-sm text-zinc-600 dark:text-zinc-400">
            Prices are unavailable right now. The API may be waking up, so try again in a moment.
          </p>
        )}

        {data?.quotes.map((q) => {
          const up = (q.changePercent ?? 0) >= 0;
          const Arrow = up ? ArrowUpRight : ArrowDownRight;
          return (
            <div key={q.symbol} className="flex items-center justify-between py-3 text-sm">
              <div>
                <p className="font-medium">{q.name}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{q.symbol}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold tabular-nums">
                  {formatCents(toCents(q.price), q.currency)}
                </p>
                {q.changePercent !== null && (
                  <p
                    className={cn(
                      'inline-flex items-center text-xs font-medium tabular-nums',
                      up
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400',
                    )}
                  >
                    <Arrow className="size-3" />
                    {formatSignedPercent(q.changePercent, 2)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-zinc-500">
        Delayed market data, for information only. Not investment or religious advice.
      </p>
    </Card>
  );
}
