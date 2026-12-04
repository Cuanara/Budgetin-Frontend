import type { WishlistItem } from '../../../types/wishlist'
import { formatRupiah } from '../../../utils/format'
import { getShortfall } from '../../../utils/wishlist'

interface Props {
  item: WishlistItem
}

const WishlistBalanceCheck = ({ item }: Props) => {
  const enough = item.saved >= item.price

  return (
    <section className="h-full rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0B3B24]">
          Cek kecukupan saldo
        </h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
            enough
              ? 'bg-[#D1FAE5] text-[#0B3B24]'
              : 'bg-[#FBD5D0] text-[#C0392B]'
          }`}
        >
          {enough ? 'Sudah Cukup' : 'Belum Cukup'}
        </span>
      </div>

      <dl className="mt-3 space-y-1.5 text-[11px]">
        <div className="flex justify-between">
          <dt className="text-gray-700">Harga barang</dt>
          <dd className="font-semibold text-gray-900">
            {formatRupiah(item.price)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-gray-700">Dana terkumpul</dt>
          <dd className="font-semibold text-gray-900">
            {formatRupiah(item.saved)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-gray-100 pt-2">
          <dt className="text-gray-700">
            {enough ? 'Sisa Saldo' : 'Kekurangan Saldo'}
          </dt>
          <dd className="font-semibold text-gray-900">
            {formatRupiah(enough ? item.saved - item.price : getShortfall(item))}
          </dd>
        </div>
      </dl>
    </section>
  )
}

export default WishlistBalanceCheck