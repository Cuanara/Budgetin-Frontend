import { Eye } from 'lucide-react'
import type { Transaction } from '../../../types/transaction'
import { formatRupiah } from '../../../utils/format'
import { formatTxDate } from '../format'
import TransactionEmptyState from './TransactionEmptyState'

interface Props {
  rows: Transaction[]
  onSelect: (id: string) => void
  filtered?: boolean
}

const amountColor = (isIncome: boolean) =>
  isIncome ? 'text-[#17613D]' : 'text-[#D94B26]'

const typeLabel = (isIncome: boolean) =>
  isIncome ? 'Pemasukan' : 'Pengeluaran'

const VIEW_BUTTON =
  'grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-[#26382D] transition hover:bg-[#EDF3EE] focus-visible:bg-[#EDF3EE] focus-visible:outline-2 focus-visible:outline-[#0B3B24]'

const TransactionTable = ({ rows, onSelect, filtered = false }: Props) => {
  if (rows.length === 0) {
    return filtered ? (
      <TransactionEmptyState
        title="Transaksi tidak ditemukan"
        description="Coba gunakan kata kunci atau filter lainnya."
      />
    ) : (
      <TransactionEmptyState
        title="Belum ada transaksi"
        description="Transaksi yang kamu catat akan muncul di sini."
      />
    )
  }

  return (
    <div className="mt-3 min-w-0">
      {/* HP dan tablet: daftar kartu. Sidebar sudah tampil mulai md,
          jadi tabel baru muat nyaman mulai lg. */}
      <ul className="lg:hidden">
        {rows.map((t) => {
          const isIncome = t.type === 'income'
          const note = t.notes || t.title

          return (
            <li
              key={t.id}
              className="flex items-start border-b border-[#EDF1ED] last:border-b-0"
            >
              <button
                type="button"
                onClick={() => onSelect(t.id)}
                className="group flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-3 rounded-2xl px-3.5 py-4 text-left transition hover:bg-[#F1F7F3] active:bg-[#F1F7F3] focus-visible:bg-[#F1F7F3] focus-visible:outline-2 focus-visible:outline-[#0B3B24]"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-medium text-[#111C16]">
                    {note}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {formatTxDate(t.date)}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#EDF3EE] px-3 py-1.5 text-xs leading-none text-[#26382D] transition group-hover:bg-white group-active:bg-white group-focus-visible:bg-white">
                      {typeLabel(isIncome)}
                    </span>
                    <span className="rounded-full bg-[#EDF3EE] px-3 py-1.5 text-xs leading-none text-[#26382D] transition group-hover:bg-white group-active:bg-white group-focus-visible:bg-white">
                      {t.category}
                    </span>
                  </div>
                </div>

                <p
                  className={`shrink-0 whitespace-nowrap pt-0.5 text-sm font-medium tabular-nums ${amountColor(isIncome)}`}
                >
                  {isIncome ? '+' : '-'}
                  {formatRupiah(t.amount)}
                </p>
              </button>

              {/* Aksi mata: tombol terpisah (bukan di dalam tombol kartu) */}
              <button
                type="button"
                aria-label={`Lihat detail transaksi ${note}`}
                onClick={() => onSelect(t.id)}
                className={`${VIEW_BUTTON} mt-3.5 mr-1`}
              >
                <Eye size={18} aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>

      {/* Desktop: tabel dengan lebar kolom tetap supaya header dan isi sejajar */}
      <div className="hidden lg:block">
        <table className="w-full table-fixed text-left text-xs xl:text-sm">
          <colgroup>
            <col className="w-[15%]" />
            <col className="w-[24%]" />
            <col className="w-[17%]" />
            <col className="w-[15%]" />
            <col className="w-[19%]" />
            <col className="w-[10%]" />
          </colgroup>

          <thead>
            <tr className="border-b border-[#EDF1ED] text-gray-500">
              <th className="px-3 py-3.5 font-medium">Tanggal</th>
              <th className="px-3 py-3.5 font-medium">Catatan</th>
              <th className="px-3 py-3.5 font-medium">Jenis Transaksi</th>
              <th className="px-3 py-3.5 font-medium">Kategori</th>
              <th className="px-3 py-3.5 text-right font-medium">Nominal</th>
              <th className="px-3 py-3.5 text-center font-medium">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((t) => {
              const isIncome = t.type === 'income'
              const note = t.notes || t.title

              return (
                <tr
                  key={t.id}
                  tabIndex={0}
                  onClick={() => onSelect(t.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onSelect(t.id)
                    }
                  }}
                  className="cursor-pointer border-b border-[#EDF1ED] outline-none transition hover:bg-[#F8FBF8] focus-visible:bg-[#F8FBF8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0B3B24] last:border-b-0"
                >
                  <td className="whitespace-nowrap px-3 py-4 text-gray-500">
                    {formatTxDate(t.date)}
                  </td>

                  <td
                    title={note}
                    className="truncate px-3 py-4 text-[#26382D]"
                  >
                    {note}
                  </td>

                  <td className="truncate px-3 py-4 text-gray-600">
                    {typeLabel(isIncome)}
                  </td>

                  <td className="truncate px-3 py-4 text-gray-600">
                    {t.category}
                  </td>

                  <td
                    className={`whitespace-nowrap px-3 py-4 text-right font-medium tabular-nums ${amountColor(isIncome)}`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatRupiah(t.amount)}
                  </td>

                  <td className="px-3 py-2 text-center">
                    <button
                      type="button"
                      aria-label={`Lihat detail transaksi ${note}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelect(t.id)
                      }}
                      onKeyDown={(e) => e.stopPropagation()}
                      className={`${VIEW_BUTTON} mx-auto`}
                    >
                      <Eye size={18} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TransactionTable