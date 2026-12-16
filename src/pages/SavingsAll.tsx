import clsx from 'clsx'
import { ArrowUpDown, ChevronDown, ChevronLeft, Heart, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import { SavingsSkeleton } from '../components/skeleton/PageSkeletons'
import SavingsGoalRow from '../features/savings/components/SavingsGoalRow'
import SavingsWishlistDropdown from '../features/savings/components/SavingsWishlistDropdown'
import {
  SORT_LABEL,
  useAllGoals,
  type GoalTab,
} from '../features/savings/hooks/useAllGoals'
import { useSavingsLoaded } from '../features/savings/hooks/useSavingsLoaded'
import { useSavingsModals } from '../features/savings/hooks/useSavingsModals'

const SavingsAll = () => {
  const list = useAllGoals()
  const loaded = useSavingsLoaded()
  const { wishlistOpen, wishlistItems, toggleWishlist } = useSavingsModals()

  const tabs: { value: GoalTab; label: string; count: number }[] = [
    { value: 'all', label: 'Semua', count: list.counts.all },
    { value: 'active', label: 'Aktif', count: list.counts.active },
    { value: 'reached', label: 'Tercapai', count: list.counts.reached },
  ]

  return (
    <div className="space-y-5">
      <PageHeader title="Target Tabungan" />

      <Link
        to="/savings"
        className="inline-flex items-center gap-1 text-lg text-[#0B3B24] hover:underline"
      >
        <ChevronLeft size={20} aria-hidden="true" />
        Kembali
      </Link>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Target tabungan</h2>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-11 w-full max-w-xs overflow-hidden rounded-xl border border-gray-200 bg-white">
            <input
              type="search"
              aria-label="Cari target"
              placeholder="Cari target..."
              value={list.query}
              onChange={(e) => list.setQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-gray-400"
            />
            <span className="grid w-12 shrink-0 place-items-center bg-[#0B3B24] text-white">
              <Search size={16} aria-hidden="true" />
            </span>
          </div>

          <button
            type="button"
            onClick={list.cycleSort}
            aria-label={`Urutkan: ${SORT_LABEL[list.sort]}`}
            title={SORT_LABEL[list.sort]}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-[#0B3B24] text-white shadow-md transition hover:bg-[#0F4A2E]"
          >
            <ArrowUpDown size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={list.tab === t.value}
              onClick={() => list.setTab(t.value)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition ${
                list.tab === t.value
                  ? 'bg-[#0B3B24] text-white'
                  : 'bg-[#E8F4EC] text-[#0B3B24] hover:bg-[#DCEEE2]'
              }`}
            >
              {t.label} ({t.count})
            </button>
          ))}
        </div>

        <hr className="mt-5 border-gray-100" />

        {!loaded ? (
          <SavingsSkeleton />
        ) : (
          <ul>
            {list.tab === 'all' && list.query.trim() === '' && (
              <li className="border-b border-gray-100">
                <button
                  type="button"
                  aria-expanded={wishlistOpen}
                  onClick={toggleWishlist}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl py-4 text-left hover:bg-gray-50"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-[#0B3B24]">
                    <Heart size={18} aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-sm font-medium text-gray-900">
                    Wishlist
                  </span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={clsx('mr-4 transition', wishlistOpen && 'rotate-180')}
                  />
                </button>
                {wishlistOpen && <SavingsWishlistDropdown items={wishlistItems} />}
              </li>
            )}

            {list.rows.map((goal) => (
              <SavingsGoalRow key={goal.id} goal={goal} />
            ))}

            {list.rows.length === 0 && (
              <li className="py-12 text-center">
                <p className="text-sm font-medium text-gray-600">
                  {list.isFiltered
                    ? 'Target tidak ditemukan.'
                    : 'Belum ada target tabungan.'}
                </p>
                {list.isFiltered && (
                  <p className="mt-1 text-xs text-gray-400">
                    Coba gunakan kata kunci atau filter lainnya.
                  </p>
                )}
              </li>
            )}
          </ul>
        )}
      </section>
    </div>
  )
}

export default SavingsAll
