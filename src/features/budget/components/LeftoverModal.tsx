import clsx from 'clsx'
import { Bell } from 'lucide-react'
import { useId, useState } from 'react'
import Modal from '../../../components/ui/Modal'
import type {
  BudgetLeftover,
  LeftoverDestination,
} from '../../../types/budget'
import { formatRupiah } from '../../../utils/format'

interface Props {
  data: BudgetLeftover
  submitting: boolean
  onSelect: (destination: LeftoverDestination) => void
  onClose: () => void
}

const SAVINGS_OPTIONS: { value: LeftoverDestination; label: string }[] = [
  { value: 'wishlist', label: 'Wishlist' },
  { value: 'emergency', label: 'Dana Darurat' },
]

const LeftoverModal = ({ data, submitting, onSelect, onClose }: Props) => {
  const titleId = useId()
  const [savingsOpen, setSavingsOpen] = useState(false)

  return (
    <Modal
      open
      onClose={submitting ? undefined : onClose}
      labelledBy={titleId}
      size="md"
      contentClassName="max-w-[420px] px-6 py-6"
    >
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F5EC] text-[#0B3B24]">
          <Bell className="size-5" />
        </div>
        <h2 id={titleId} className="text-xl font-semibold text-[#0B3B24]">
          Budget bulanan mu masih tersisa
        </h2>
        <p className="mx-auto mt-1 max-w-[280px] text-xs text-gray-600">
          Bulan {data.monthLabel} sudah berakhir, alokasikan sisa budget bulan{' '}
          {data.monthLabel} ini
        </p>
      </div>

      <div className="mt-4 rounded-2xl bg-[#F3F8F4] px-4 py-3">
        <p className="text-xs text-gray-600">Total Sisa Budget</p>
        <p className="text-xl font-semibold text-[#0B3B24]">
          {formatRupiah(data.leftover)}
        </p>
      </div>

      <dl className="mt-3 space-y-1 text-[11px] text-gray-600">
        <div className="flex justify-between">
          <dt>Total Budget Bulan {data.monthLabel}</dt>
          <dd className="font-medium text-[#0F1F17]">
            {formatRupiah(data.totalBudget)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt>Terpakai</dt>
          <dd className="font-medium text-[#0F1F17]">
            {formatRupiah(data.spent)}
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-center text-xs text-[#0B3B24]">
        {submitting ? 'Memproses...' : 'Pilih pengalokasian Dana'}
      </p>

      <div className="mt-2 grid grid-cols-2 items-start gap-3">
        <button
          type="button"
          disabled={submitting}
          onClick={() => onSelect('next-budget')}
          className="h-10 cursor-pointer rounded-xl border border-gray-200 bg-white text-xs font-semibold text-[#0B3B24] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Budget Bulan Depan
        </button>

        <div className="relative">
          <button
            type="button"
            disabled={submitting}
            onClick={() => setSavingsOpen((v) => !v)}
            aria-expanded={savingsOpen}
            className="h-10 w-full cursor-pointer rounded-xl border border-[#B7DCC4] bg-[#E8F5EC] text-xs font-semibold text-[#0B3B24] transition hover:bg-[#DCF3E5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Tabungan
          </button>

          {savingsOpen && !submitting && (
            <ul className="absolute left-0 right-0 top-12 z-10 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg">
              {SAVINGS_OPTIONS.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => onSelect(option.value)}
                    className={clsx(
                      'w-full cursor-pointer rounded-lg px-3 py-1.5 text-center text-xs text-[#0F1F17] transition',
                      option.value === 'wishlist'
                        ? 'bg-[#E8F5EC] font-medium'
                        : 'hover:bg-[#F3F8F4]',
                    )}
                  >
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default LeftoverModal