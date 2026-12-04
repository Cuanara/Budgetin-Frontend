import { Plus } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import { WishlistSkeleton } from '../components/skeleton/PageSkeletons'
import WishlistForm from '../features/wishlist/components/WishlistForm'
import WishlistList from '../features/wishlist/components/WishlistList'
import WishlistTabs from '../features/wishlist/components/WishlistTabs'
import WishlistToolbar from '../features/wishlist/components/WishlistToolbar'
import { useWishlistPage } from '../features/wishlist/hooks/useWishlistPage'
import { useWishlistReady } from '../features/wishlist/hooks/useWishlistReady'
import { formatRupiah } from '../utils/format'

const Wishlist = () => {
  const page = useWishlistPage()
  const ready = useWishlistReady()

  return (
    <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
      <PageHeader title="Wishlist" />

      {/* Tombol tambah dan tab */}
      <div className="flex w-full items-center justify-between gap-3">
        <button
          type="button"
          onClick={page.openForm}
          aria-label="Tambah wishlist"
          className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0B3B24] px-4 text-xs font-medium text-white shadow-sm transition hover:bg-[#08301d] sm:h-12"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Tambah Wishlist</span>
        </button>

        <WishlistTabs
          activeCount={page.activeCount}
          archivedCount={page.archivedCount}
        />
      </div>

      {!ready ? (
        <WishlistSkeleton />
      ) : (
        <>
          {/* Reminder masa tunda */}
          {page.hasExpired && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-2xl bg-[#E9230B] p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wide">
                  Masa tunda berakhir
                </p>
                <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                  Beberapa wishlist mu sudah melalui masa tunda, apakah kamu masih
                  menginginkannya?
                </p>
              </div>

              <button
                type="button"
                onClick={page.showExpired}
                className="w-full shrink-0 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0B3B24] transition hover:bg-emerald-50 sm:w-auto"
              >
                Lihat Wishlist
              </button>
            </div>
          )}

          {/* Ringkasan saldo tabungan */}
          <section className="flex min-w-0 flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
            <div className="min-w-0">
              <p className="text-[10px] font-medium text-[#26382D]">
                Saldo Tabungan Wishlist
              </p>

              <p className="mt-1 text-2xl font-bold leading-tight text-[#0B3B24] sm:text-3xl">
                {formatRupiah(page.totalSaved)}
              </p>
            </div>

            {page.totalShortfall > 0 && (
              <p className="max-w-xs text-[10px] leading-relaxed text-[#26382D] sm:text-right sm:text-xs">
                Kamu masih perlu menabung {formatRupiah(page.totalShortfall)} lagi
                untuk mencapai semua target wishlistmu
              </p>
            )}
          </section>

          {/* Pencarian, filter, sorting */}
          <WishlistToolbar
            query={page.query}
            onQueryChange={page.setQuery}
            filter={page.filter}
            onFilterChange={page.setFilter}
            sort={page.sort}
            onSortChange={page.setSort}
          />

          {/* Daftar wishlist */}
          <WishlistList
            items={page.visibleItems}
            isFiltered={page.isFiltered}
          />
        </>
      )}

      <WishlistForm
        open={page.formOpen}
        onClose={page.closeForm}
        onSubmit={page.addItem}
      />
    </div>
  )
}

export default Wishlist