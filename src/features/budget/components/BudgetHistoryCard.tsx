import type { BudgetHistoryItem } from '../../../types/budget'
import { formatRupiah } from '../../../utils/format'

interface Props {
  item: BudgetHistoryItem
}

const BudgetHistoryCard = ({ item }: Props) => (
  <article className="rounded-3xl bg-white p-5 shadow-sm">
    <h2 className="text-base font-semibold text-[#0B3B24]">
      Budget Bulan {item.monthLabel}
    </h2>
    <p className="text-[11px] text-gray-500">
      Dialokasikan pada {item.allocatedOn}
    </p>
    <span className="mt-1.5 inline-block rounded-full bg-[#DCF3E5] px-2.5 py-0.5 text-[10px] font-medium text-[#0B3B24]">
      Dialokasikan ke : {item.destinationLabel}
    </span>

    <p className="mt-2 text-3xl font-semibold text-[#0B3B24]">
      {formatRupiah(item.amount)}
    </p>
    <p className="mt-1 text-[11px] text-gray-500">
      Total pemasukan bulan {item.monthLabel} : {formatRupiah(item.totalIncome)}
    </p>
    <p className="text-[11px] text-gray-500">
      Terpakai : {formatRupiah(item.spent)}
    </p>
  </article>
)

export default BudgetHistoryCard