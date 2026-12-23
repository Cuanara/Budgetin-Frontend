import { ArrowDown, ArrowUp, Check, CircleCheck } from 'lucide-react'
import Modal from '../../../components/ui/Modal'
import { formatRupiah } from '../../../utils/format'
import type { TransactionResult } from '../hooks/useTransactionModal'

interface Props {
  result: TransactionResult
  onClose: () => void
}

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

const formatLongDate = (iso: string) => {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/)
  return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : iso
}

const TransactionSuccessModal = ({ result, onClose }: Props) => {
  const isIncome = result.type === 'income'
  const noun = isIncome ? 'Pemasukan' : 'Pengeluaran'
  // "Rp." ditampilkan lebih kecil dari angkanya, sesuai desain
  const amount = formatRupiah(result.amount).replace(/^Rp\.?\s*/, '')

  const rows: [string, string][] = [
    [noun, result.title],
    ['Kategori', result.category],
    ...(isIncome ? [] : ([['Sumber Pengeluaran', result.source]] as [string, string][])),
    ['Tanggal Transaksi', formatLongDate(result.date)],
  ]

  return (
    <Modal open onClose={onClose} labelledBy="transaction-success-title" size="md">
      <div className="flex flex-col items-center text-center">
        <div className="grid size-16 place-items-center rounded-full bg-[#0F4A2E] text-white">
          <Check size={30} strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h2 id="transaction-success-title" className="mt-5 text-xl font-semibold text-[#0F1F17]">
          Transaksi Berhasil Disimpan!
        </h2>
        <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-500">
          Catatan {noun.toLowerCase()} kamu sudah tersimpan dan langsung tercatat di
          riwayat transaksi.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-100 bg-[#F6F9F6] p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-gray-500">Nominal Transaksi</p>
            <p className="mt-1 flex items-baseline gap-1 text-[#0F1F17]">
              <span className="text-sm font-medium text-gray-500">Rp.</span>
              <span className="text-2xl font-semibold">{amount}</span>
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[11px] font-medium ${
              isIncome ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
            }`}
          >
            {isIncome ? <ArrowDown size={12} aria-hidden="true" /> : <ArrowUp size={12} aria-hidden="true" />}
            {noun}
          </span>
        </div>

        <dl className="mt-4 border-t border-gray-200 pt-3">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-start justify-between gap-4 py-1.5 text-xs">
              <dt className="shrink-0 text-gray-500">{label}</dt>
              <dd className="min-w-0 break-words text-right font-semibold text-[#0F1F17]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#0F4A2E]">
        <CircleCheck size={13} className="shrink-0" aria-hidden="true" />
        Saldo tabungan &amp; persentase budget otomatis disinkronkan
      </p>

      <button
        type="button"
        autoFocus
        onClick={onClose}
        className="mt-5 w-full cursor-pointer rounded-full bg-[#0F4A2E] py-3.5 text-sm font-medium text-white transition hover:bg-[#0B3B24]"
      >
        Selesai
      </button>
    </Modal>
  )
}

export default TransactionSuccessModal