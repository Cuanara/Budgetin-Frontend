import type { WishlistItem } from '../../../types/wishlist'
import { formatRupiah } from '../../../utils/format'
import {
  getProgressPercent,
  getShortfall,
  isReady,
  normalizeLink,
} from '../../../utils/wishlist'

interface Props {
  items: WishlistItem[]
}

const SavingsWishlistDropdown = ({ items }: Props) => {
  if (items.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-gray-500">Belum ada wishlist.</p>
    )
  }

  return (
    <ul className="space-y-3 pb-4">
      {items.map((item) => {
        const percent = getProgressPercent(item)
        const link = normalizeLink(item.link ?? '')

        return (
          <li key={item.id} className="rounded-2xl bg-[#E8F4EC] px-4 py-4 sm:px-5">
            {isReady(item) ? (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <div className="min-w-0 flex-1 basis-40">
                  <p className="truncate text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-600">Saldo kamu sudah cukup</p>
                </div>
                <span className="text-xs font-medium text-gray-900">
                  {formatRupiah(item.price)}
                </span>
                {link ? (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-black px-5 py-2 text-center text-xs font-medium text-white transition hover:bg-gray-800"
                  >
                    Arahkan ke Link Pembelian
                  </a>
                ) : (
                  <span className="text-xs text-gray-500">Link pembelian belum diisi</span>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto_auto] items-center gap-2 sm:gap-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-600">
                    {item.saved > 0
                      ? `${formatRupiah(item.saved)} dari ${formatRupiah(item.price)}`
                      : `Kurang ${formatRupiah(getShortfall(item))} dari ${formatRupiah(item.price)}`}
                  </p>
                </div>
                <div className="h-2 rounded-full bg-gray-300/70">
                  <div
                    className="h-full rounded-full bg-[#0B3B24]"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-9 text-right text-xs font-medium text-gray-900 sm:w-10">
                  {percent}%
                </span>
                <span className="text-xs text-gray-500">Berjalan</span>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default SavingsWishlistDropdown