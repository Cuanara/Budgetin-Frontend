import type { WishlistItem } from '../../../types/wishlist'
import { formatRupiah } from '../../../utils/format'
import { getDaysLeft, getShortfall } from '../../../utils/wishlist'
import { getEndDateLabel } from '../../../utils/wishlistDetail'

interface Props {
  item: WishlistItem
}

const WishlistDelayCard = ({ item }: Props) => {
  const daysLeft = getDaysLeft(item)
  const ended = daysLeft <= 0
  const endDate = getEndDateLabel(item)
  const shortfall = getShortfall(item)
  const filled = ended
    ? item.delayDays
    : Math.min(item.delayDays, Math.max(0, item.dayElapsed))

  return (
    <section className="h-full rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0B3B24]">Masa tunda</h3>
        <span className="shrink-0 rounded-full bg-[#0B3B24] px-2.5 py-0.5 text-[10px] font-medium text-white">
          {ended ? 'Berakhir' : `${item.delayDays} Hari`}
        </span>
      </div>

      <div className="mt-3 flex gap-1.5" aria-hidden>
        {Array.from({ length: item.delayDays }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full ${
              i < filled ? 'bg-[#0B3B24]' : 'bg-[#DCF3E5]'
            }`}
          />
        ))}
      </div>

      <p className="mt-2 text-[11px] leading-relaxed text-gray-800">
        {ended ? (
          <>
            <strong>Masa Tunda Berakhir.</strong>{' '}
            {shortfall > 0
              ? `Kamu butuh ${formatRupiah(shortfall)} lagi agar wishlist ini bisa terwujud.`
              : 'Wishlist sudah siap diwujudkan.'}
          </>
        ) : (
          <>
            <strong>Masa Tunda Sisa {daysLeft} Hari.</strong>
            {endDate && ` Berakhir pada ${endDate}.`}
          </>
        )}
      </p>
      <p className="mt-2 text-[10px] leading-relaxed text-gray-600">
        Masa tunda membantu memastikan barang ini memang kamu butuhkan, bukan
        sekadar belanja impulsif.
      </p>
    </section>
  )
}

export default WishlistDelayCard