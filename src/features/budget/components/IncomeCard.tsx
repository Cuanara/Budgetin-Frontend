import { Link } from 'react-router-dom'
import { formatRupiah } from '../../../utils/format'

interface Props {
  income: number
}

const IncomeCard = ({ income }: Props) => (
  <section className="rounded-3xl bg-white p-6 shadow-sm">
    <div className="flex flex-wrap items-end gap-3">
      <div className="w-full max-w-xs space-y-1.5">
        <p className="text-xs font-medium text-gray-700">
          Pemasukan bulan ini
        </p>
        <div className="flex h-12 cursor-default select-none items-center rounded-xl border border-line bg-white px-4 text-sm font-medium text-[#0F1F17]">
          {formatRupiah(income)}
        </div>
      </div>

      <Link
        to="/budget/riwayat"
        className="inline-flex h-12 w-full items-center justify-center rounded-2xl sm:ml-auto sm:w-auto bg-[#E8F5EC] px-5 text-xs font-medium text-[#0B3B24] transition hover:bg-[#DCF3E5]"
      >
        Riwayat Alokasi Budget
      </Link>
    </div>
  </section>
)

export default IncomeCard