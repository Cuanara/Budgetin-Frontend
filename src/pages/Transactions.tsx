import { Search, SlidersHorizontal } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import { TransactionRowsSkeleton } from '../components/skeleton/PageSkeletons'
import TransactionDetailDrawer from '../features/transactions/components/TransactionDetailDrawer'
import TransactionFilterModal from '../features/transactions/components/TransactionFilterModal'
import TransactionTable from '../features/transactions/components/TransactionTable'
import {
  useTransactionHistory,
  type TransactionTab,
} from '../features/transactions/hooks/useTransactionHistory'

const TABS: { value: TransactionTab; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'income', label: 'Pemasukan' },
  { value: 'expense', label: 'Pengeluaran' },
]

const Transactions = () => {
  const history = useTransactionHistory()

  return (
    <div className="w-full min-w-0 space-y-4 sm:space-y-5">
      <PageHeader title="Riwayat Transaksi" />

      {/* Search dan Filter */}
      <div className="flex w-full min-w-0 items-center gap-2.5">
        <div className="flex h-11 min-w-0 flex-1 overflow-hidden rounded-xl bg-white shadow-sm sm:max-w-md">
          <input
            type="search"
            aria-label="Cari riwayat"
            placeholder="Cari riwayat..."
            value={history.query}
            onChange={(e) => history.setQuery(e.target.value)}
            className="min-w-0 flex-1 bg-transparent px-4 text-sm text-[#173D2B] outline-none placeholder:text-gray-400"
          />

          <div className="grid w-12 shrink-0 place-items-center bg-[#0B3B24] text-white">
            <Search size={17} />
          </div>
        </div>

        <button
          type="button"
          aria-label="Filter transaksi"
          onClick={history.openFilter}
          className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-[#0B3B24] bg-white text-[#0B3B24] shadow-sm transition hover:bg-[#F3F8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B24]"
        >
          <SlidersHorizontal size={18} />

          {/* titik merah hanya muncul saat ada filter aktif */}
          {history.hasActiveFilter && (
            <span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-white bg-red-500" />
          )}
        </button>
      </div>

      {/* Daftar Transaksi */}
      <section className="w-full min-w-0 overflow-hidden rounded-3xl bg-white p-4 shadow-sm sm:p-5">
        {/* Jumlah transaksi (judul kartu hanya tampil di layar lebar) */}
        <div className="flex min-w-0 items-center justify-between gap-2">
          <h2 className="hidden text-base font-semibold text-[#173D2B] sm:block">
            Riwayat transaksi
          </h2>
          <span
            aria-live="polite"
            className="max-w-full truncate rounded-full bg-[#E8F4EC] px-3 py-1.5 text-xs font-medium text-[#286344]"
          >
            {history.rows.length} transaksi
            {history.activeCategory && ` · ${history.activeCategory}`}
          </span>
        </div>

        {/* Tab Transaksi: penuh di HP, ringkas rata kiri di layar lebar */}
        <div className="mt-4">
          <div className="flex w-full rounded-full bg-[#F0F6F1] p-1 sm:inline-flex sm:w-auto">
            {TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                aria-pressed={history.tab === tab.value}
                onClick={() => history.setTab(tab.value)}
                className={`min-w-0 flex-1 cursor-pointer whitespace-nowrap rounded-full px-2 py-2.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-[#0B3B24] sm:flex-none sm:px-5 ${
                  history.tab === tab.value
                    ? 'bg-[#0B3B24] text-white shadow-sm'
                    : 'text-[#26382D] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* List Transaksi */}
          {history.loading ? (
          <TransactionRowsSkeleton />
        ) : (
          <TransactionTable
            rows={history.rows}
            onSelect={history.selectTransaction}
          />
        )}
      </section>

      {/* Modal Filter */}
      <TransactionFilterModal
        open={history.isFilterOpen}
        draft={history.draft}
        error={history.filterError}
        onChange={history.setDraft}
        onApply={history.applyFilter}
        onReset={history.resetFilter}
        onClose={history.closeFilter}
      />

      {/* Detail Transaksi */}
      <TransactionDetailDrawer
        transaction={history.selected}
        confirmDelete={history.confirmDelete}
        onDelete={history.deleteSelected}
        onClose={() => history.selectTransaction(null)}
      />
    </div>
  )
}

export default Transactions
