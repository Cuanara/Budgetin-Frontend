import clsx from 'clsx'
import { ChevronDown, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { SavingsGoal } from '../../../types/savings'
import type { WishlistItem } from '../../../types/wishlist'
import SavingsGoalRow from './SavingsGoalRow'
import SavingsWishlistDropdown from './SavingsWishlistDropdown'

interface Props {
  goals: SavingsGoal[]
  activeCount: number
  wishlistItems: WishlistItem[]
  wishlistOpen: boolean
  onToggleWishlist: () => void
}

const SavingsGoalList = ({
  goals,
  activeCount,
  wishlistItems,
  wishlistOpen,
  onToggleWishlist,
}: Props) => (
  <section className="rounded-3xl bg-white p-6 shadow-sm">
    <div className="flex items-baseline justify-between border-b border-gray-100 pb-3">
      <h2 className="text-lg font-medium text-gray-900">Target tabungan</h2>
      <div className="flex items-baseline gap-4">
        <span className="text-xs text-gray-500">{activeCount} target aktif</span>
        <Link
          to="/savings/all"
          className="text-xs font-medium text-[#0B3B24] hover:underline"
        >
          Lihat semua
        </Link>
      </div>
    </div>

    <ul>
      <li className="border-b border-gray-100">
        <button
          type="button"
          aria-expanded={wishlistOpen}
          onClick={onToggleWishlist}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl py-4 text-left hover:bg-gray-50"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-[#0B3B24]">
            <Heart size={18} />
          </span>
          <span className="flex-1 text-sm font-medium text-gray-900">Wishlist</span>
          <ChevronDown
            size={20}
            aria-hidden="true"
            className={clsx('mr-4 transition', wishlistOpen && 'rotate-180')}
          />
        </button>
        {wishlistOpen && <SavingsWishlistDropdown items={wishlistItems} />}
      </li>

      {goals.map((goal) => (
        <SavingsGoalRow key={goal.id} goal={goal} />
      ))}
    </ul>
  </section>
)

export default SavingsGoalList
