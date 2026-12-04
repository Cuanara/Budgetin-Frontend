import PageHeader from '../components/layout/PageHeader'
import WishlistArchiveCard from '../features/wishlist/components/WishlistArchiveCard'
import WishlistArchiveSummary from '../features/wishlist/components/WishlistArchiveSummary'
import WishlistDeleteConfirmModal from '../features/wishlist/components/WishlistDeleteConfirmModal'
import WishlistTabs from '../features/wishlist/components/WishlistTabs'
import { useWishlistArchive } from '../features/wishlist/hooks/useWishlistArchive'

const WishlistArchive = () => {
  const {
    items,
    activeCount,
    totalHeld,
    pendingItem,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useWishlistArchive()

  return (
    <div className="space-y-5">
      <PageHeader title="Arsip Wishlist" />

      <div className="flex justify-end">
        <WishlistTabs activeCount={activeCount} archivedCount={items.length} />
      </div>

      <WishlistArchiveSummary total={totalHeld} count={items.length} />

      {items.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center text-sm text-gray-500 shadow-sm">
          Belum ada barang di arsip.
        </div>
      ) : (
        <>
          <ul className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <WishlistArchiveCard
                key={item.id}
                item={item}
                onDelete={requestDelete}
              />
            ))}
          </ul>
          <p className="text-center text-xs italic text-gray-500">
            Item yang sudah 30 hari berada di arsip wishlist akan otomatis
            terhapus.
          </p>
        </>
      )}

      <WishlistDeleteConfirmModal
        item={pendingItem}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
    </div>
  )
}

export default WishlistArchive