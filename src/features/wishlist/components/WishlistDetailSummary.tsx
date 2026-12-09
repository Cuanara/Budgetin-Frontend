import type { WishlistItem } from '../../../types/wishlist'
import { formatShortDate } from '../../../utils/date'
import { formatRupiah } from '../../../utils/format'
import { getProgressPercent } from '../../../utils/wishlist'

interface Props {
  item: WishlistItem
}

const WishlistDetailSummary = ({ item }: Props) => {
  const percent = getProgressPercent(item)

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="break-words text-lg font-bold leading-snug [overflow-wrap:anywhere] sm:text-xl text-[#0B3B24]">
        {item.name}
      </h2>
      {item.createdAt && (
        <p className="mt-0.5 text-[10px] text-gray-500">
          Ditambahkan {formatShortDate(item.createdAt)}
        </p>
      )}

      <p className="mt-2 text-2xl font-bold text-[#101D16] sm:text-3xl">
        {formatRupiah(item.price)}
      </p>

      <div className="mt-2 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={`Progress tabungan ${item.name}`}
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 flex-1 overflow-hidden rounded-full bg-[#DCF3E5]"
        >
          <div
            className="h-full rounded-full bg-[#0B3B24] transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="shrink-0 text-[10px] text-gray-600">{percent}%</span>
      </div>

      <p className="mt-1.5 text-[10px] text-gray-600">
        Saldo Tabungan : {formatRupiah(item.saved)}
      </p>
    </section>
  )
}

export default WishlistDetailSummary