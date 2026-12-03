import type { Transaction } from '../types/transaction'

// terbaru dulu: tanggal transaksi, lalu waktu dicatat bila tanggalnya sama
export const byNewest = (a: Transaction, b: Transaction) =>
  b.date.localeCompare(a.date) ||
  (b.createdAt ?? '').localeCompare(a.createdAt ?? '')