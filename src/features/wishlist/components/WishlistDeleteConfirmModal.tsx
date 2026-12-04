import { Trash2 } from 'lucide-react'
import Modal from '../../../components/ui/Modal'
import type { WishlistItem } from '../../../types/wishlist'
import { formatRupiah } from '../../../utils/format'

interface Props {
  item: WishlistItem | null
  onCancel: () => void
  onConfirm: (id: string) => void
}

const WishlistDeleteConfirmModal = ({ item, onCancel, onConfirm }: Props) => (
  <Modal
    open={item !== null}
    onClose={onCancel}
    labelledBy="wishlist-delete-title"
  >
    {item && (
      <>
        <div className="flex flex-col items-center text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-orange-100 text-red-600">
            <Trash2 size={22} />
          </div>
          <h2
            id="wishlist-delete-title"
            className="mt-4 text-xl font-semibold text-[#0F1F17]"
          >
            Apakah anda yakin?
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-gray-600">
            {item.name} akan dihapus permanen dan tidak bisa dikembalikan.
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#F3F8F4] p-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-sm font-medium text-[#0B3B24]">
            {item.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{item.name}</p>
            <p className="text-[11px] text-gray-600">
              Harga {formatRupiah(item.price)}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-full bg-white py-3.5 text-sm font-medium text-gray-900 shadow-md ring-1 ring-gray-100 transition-colors hover:bg-gray-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => onConfirm(item.id)}
            className="cursor-pointer rounded-full bg-red-700 py-3.5 text-sm font-medium text-white transition-colors hover:bg-red-800"
          >
            Ya, hapus
          </button>
        </div>
      </>
    )}
  </Modal>
)

export default WishlistDeleteConfirmModal