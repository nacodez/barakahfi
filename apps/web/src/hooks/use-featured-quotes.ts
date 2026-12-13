'use client';

import { useQuery } from '@tanstack/react-query';
import type { FeaturedQuotesDto } from '@barakahfi/shared';
import { api } from '@/lib/api';

/** Public, so it works on the home page without a session. The API caches it for a minute. */
export function useFeaturedQuotes() {
  return useQuery({
    queryKey: ['market', 'featured'],
    queryFn: () => api<FeaturedQuotesDto>('/market/featured'),
  });
}
