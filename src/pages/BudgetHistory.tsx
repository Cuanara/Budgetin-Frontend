import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import BudgetHistoryCard from '../features/budget/components/BudgetHistoryCard'
import { useBudgetHistory } from '../features/budget/hooks/useBudgetHistory'

const BudgetHistory = () => {
  const { items, loading, error, reload } = useBudgetHistory()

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

      {loading ? (
        <div className="flex flex-col gap-4">
          <div className="skeleton h-40 rounded-3xl" />
          <div className="skeleton h-40 rounded-3xl" />
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 rounded-3xl bg-white p-8 text-center text-sm text-gray-600 shadow-sm"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={reload}
            className="cursor-pointer rounded-full bg-[#0B3B24] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#08301d]"
          >
            Coba Lagi
          </button>
        </div>
      ) : items.length === 0 ? (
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