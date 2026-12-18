import DatePicker from '../../../components/ui/DatePicker'
import Modal from '../../../components/ui/Modal'
import Select from '../../../components/ui/Select'
import type { TransactionFilter } from '../schemas'

interface Props {
  open: boolean
  draft: TransactionFilter
  error: string
  // Opsional: daftar kategori dari backend. Kalau tidak dikirim, pakai daftar bawaan di bawah.
  categories?: string[]
  onChange: (draft: TransactionFilter) => void
  onApply: () => void
  onReset: () => void
  onClose: () => void
}

// Daftar bawaan mengikuti desain Figma
const DEFAULT_CATEGORIES = [
  'Makan',
  'Gaji',
  'Hiburan',
  'Uang saku',
  'Bonus',
  'Hadiah ulang tahun',
  'Beli skincare',
  'Uang THR',
]

const TransactionFilterModal = ({
  open,
  draft,
  error,
  categories = DEFAULT_CATEGORIES,
  onChange,
  onApply,
  onReset,
  onClose,
}: Props) => {
  const categoryOptions = [
    { value: '', label: 'Semua Kategori' },
    ...categories.map((c) => ({ value: c, label: c })),
  ]

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="filter-title"
      size="sm"
      // Ukuran dari Figma: lebar 359, radius 26, padding sekitar 22
      contentClassName="!max-w-[359px] !rounded-[26px] p-[22px]"
    >
      <h2 id="filter-title" className="mb-5 text-lg font-semibold text-[#173D2B]">
        Filter
      </h2>

      <div className="space-y-4">
        <DatePicker
          label="Dari tanggal"
          value={draft.from}
          rangeFrom={draft.from}
          rangeTo={draft.to}
          onChange={(from) => onChange({ ...draft, from })}
        />

        <DatePicker
          label="Sampai tanggal"
          value={draft.to}
          rangeFrom={draft.from}
          rangeTo={draft.to}
          onChange={(to) => onChange({ ...draft, to })}
        />

        <Select
          label="Kategori"
          value={draft.category}
          options={categoryOptions}
          onChange={(category) => onChange({ ...draft, category })}
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer rounded-full border border-gray-200 bg-white py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-50"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={onApply}
          className="cursor-pointer rounded-full bg-black py-3 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          Terapkan
        </button>
      </div>
    </Modal>
  )
}

export default TransactionFilterModal