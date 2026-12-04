import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import BudgetHistoryCard from '../features/budget/components/BudgetHistoryCard'
import { useBudgetHistory } from '../features/budget/hooks/useBudgetHistory'

const BudgetHistory = () => {
  const { items } = useBudgetHistory()

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Budget › Riwayat Alokasi Budget"
        action={
          <Link
            to="/budget"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#0B3B24] shadow-sm transition hover:bg-gray-50"
          >
            <ArrowLeft size={14} />
            Kembali
          </Link>
        }
      />

      {items.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center text-sm text-gray-500 shadow-sm">
          Belum ada riwayat alokasi budget.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <BudgetHistoryCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default BudgetHistory