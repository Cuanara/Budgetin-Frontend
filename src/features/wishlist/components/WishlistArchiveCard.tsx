import { Link } from 'react-router-dom'
import { ARCHIVE_REASON } from '../../../constants/wishlist'
import type { WishlistItem } from '../../../types/wishlist'
import { formatRupiah } from '../../../utils/format'
import { formatArchiveDate } from '../../../utils/wishlistArchive'

interface Props {
  item: WishlistItem
  onDelete: (id: string) => void
}

const WishlistArchiveCard = ({ item, onDelete }: Props) => (
  <li className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
    <div className="flex items-start gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#DCF3E5] text-base font-medium text-[#0B3B24]">
        {item.name.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-[#0F1F17]">
          {item.name}
        </h3>
        <p className="text-[11px] text-gray-500">
          Harga {formatRupiah(item.price)}
        </p>
      </div>
      <span className="shrink-0 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[10px] font-medium text-[#92400E]">
        Diarsipkan
      </span>
    </div>

    <dl className="mt-4 space-y-3">
      <div>
        <dt className="text-[10px] text-gray-500">Alasan</dt>
        <dd className="mt-0.5 text-xs font-semibold text-[#0F1F17]">
          {ARCHIVE_REASON}
        </dd>
      </div>
      <div>
        <dt className="text-[10px] text-gray-500">Diarsipkan</dt>
        <dd className="mt-0.5 text-xs font-semibold text-[#0F1F17]">
          {item.archivedAt ? formatArchiveDate(item.archivedAt) : '-'} ·{' '}
          {item.delayDays} hari
        </dd>
      </div>
    </dl>

    <div className="mt-auto flex gap-3 pt-5">
      <Link
        to={`/wishlist/${item.id}`}
        className="flex-1 rounded-full border border-[#B7DCC4] bg-[#E8F5EC] py-2.5 text-center text-xs font-medium text-[#0B3B24] transition-colors hover:bg-[#DCEFE2]"
      >
        Lihat Detail
      </Link>
      <button
        type="button"
        onClick={() => onDelete(item.id)}
        className="cursor-pointer rounded-full border border-gray-200 bg-white px-6 py-2.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50"
      >
        Hapus
      </button>
    </div>
  </li>
)

export default WishlistArchiveCard