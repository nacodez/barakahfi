import type { Metadata } from 'next';
import { TransactionsView } from '@/components/transactions/transactions-view';

export const metadata: Metadata = { title: 'Transactions · BarakahFi' };

export default function TransactionsPage() {
  return <TransactionsView />;
}
