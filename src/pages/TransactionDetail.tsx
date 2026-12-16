import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import { useTransactionDetail } from '../features/transactions/hooks/useTransactionDetail'
import { formatRecordedAt, formatTxDate } from '../features/transactions/format'
import { formatRupiah } from '../utils/format'

const TransactionDetail = () => {
  const d = useTransactionDetail()
  const t = d.transaction
  const isIncome = t?.type === 'income'

  return (
    <div className="space-y-5">
      <PageHeader title="Detail Transaksi" />

      <Link
        to="/transactions"
        className="inline-flex items-center gap-1 text-lg text-[#0B3B24] hover:underline"
      >
        <ChevronLeft size={20} aria-hidden="true" />
        Kembali
      </Link>

      {d.loading ? (
        <div className="skeleton h-64 rounded-3xl" />
      ) : !t ? (
        <section
          role="status"
          className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm"
        >
          <h2 className="text-base font-medium text-gray-600">
            Tidak ada detail transaksi
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Transaksi ini sudah dihapus atau tidak tersedia lagi.
          </p>
        </section>
      ) : (
        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-medium text-gray-900">
              Rincian transaksi
            </h2>
            <span className="rounded-full bg-[#E8F4EC] px-3 py-1 text-xs text-[#0B3B24]">
              {isIncome ? 'Pemasukan' : 'Pengeluaran'}
            </span>
          </div>

          <p className="mt-1 text-xs text-gray-600">
            {isIncome ? 'Pemasukan' : 'Pengeluaran'}
          </p>
          <p
            className={`mt-1 break-words text-4xl font-medium ${
              isIncome ? 'text-[#17613D]' : 'text-[#C2410C]'
            }`}
          >
            {isIncome ? '+' : '-'}
            {formatRupiah(t.amount)}
          </p>

          <dl className="mt-5 border-t border-gray-100">
            {[
              ['Kategori', t.category],
              ['Tanggal', formatTxDate(t.date)],
              ['Catatan', t.notes || t.title],
              ['Dicatat', t.createdAt ? formatRecordedAt(t.createdAt) : '-'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-6 border-b border-gray-100 py-4"
              >
                <dt className="shrink-0 text-xs text-gray-500">{label}</dt>
                <dd className="min-w-0 break-words text-right text-sm text-gray-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={d.openConfirm}
              className="cursor-pointer rounded-full bg-[#C2410C] px-8 py-3 text-xs font-medium text-white transition hover:bg-[#9A3412]"
            >
              Hapus
            </button>
          </div>
        </section>
      )}

      <ConfirmDialog
        open={d.confirmOpen}
        title="Apakah anda yakin?"
        description="Transaksi ini akan dihapus dan tidak bisa dikembalikan."
        confirmLabel="Ya, hapus"
        onCancel={d.closeConfirm}
        onConfirm={d.confirmDelete}
      />
    </div>
  )
}

export default TransactionDetail