import type { BudgetHistoryItem } from '../../../types/budget'

// TODO: ganti ke API saat BE menyediakan endpoint riwayat alokasi budget.
// Sementara ini data contoh sesuai desain.
const SAMPLE_HISTORY: BudgetHistoryItem[] = [
  {
    id: '2026-11',
    monthLabel: 'November',
    allocatedOn: '30 November 2026',
    destinationLabel: 'Tabungan - Wishlist',
    amount: 100_000,
    totalIncome: 12_000_000,
    spent: 11_900_000,
  },
  {
    id: '2026-10',
    monthLabel: 'Oktober',
    allocatedOn: '31 Oktober 2026',
    destinationLabel: 'Tabungan - Wishlist',
    amount: 100_000,
    totalIncome: 12_000_000,
    spent: 11_900_000,
  },
  {
    id: '2026-09',
    monthLabel: 'September',
    allocatedOn: '30 September 2026',
    destinationLabel: 'Tabungan - Wishlist',
    amount: 100_000,
    totalIncome: 12_000_000,
    spent: 11_900_000,
  },
]

export const useBudgetHistory = () => ({ items: SAMPLE_HISTORY })