import type { ReportPeriod } from '../../services/financialReport.service'

const pad = (n: number) => String(n).padStart(2, '0')

export const toIsoDate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

// Periode unduhan mengikuti filter tanggal di halaman Riwayat Transaksi.
// Akhir kosong = hari ini. Awal kosong = tanggal 1 pada bulan yang sama dengan akhir.
export function resolveReportPeriod(from: string, to: string): ReportPeriod {
  const today = toIsoDate(new Date())
  const endDate = to || (from > today ? from : today)
  const startDate = from || `${endDate.slice(0, 7)}-01`
  return { startDate, endDate }
}
