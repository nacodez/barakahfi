import type { Metadata } from 'next';
import { ZakatView } from '@/components/zakat/zakat-view';

export const metadata: Metadata = { title: 'Zakat · BarakahFi' };

export default function ZakatPage() {
  return <ZakatView />;
}
