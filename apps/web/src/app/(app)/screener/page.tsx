import type { Metadata } from 'next';
import { ScreenerView } from '@/components/screener/screener-view';

export const metadata: Metadata = { title: 'Halal screener · BarakahFi' };

export default function ScreenerPage() {
  return <ScreenerView />;
}
