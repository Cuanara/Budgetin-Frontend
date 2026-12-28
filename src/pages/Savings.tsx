import { Plus } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import { SavingsSkeleton } from '../components/skeleton/PageSkeletons'
import AddTargetModal from '../features/savings/components/AddTargetModal'
import SavingsDepositSuccessModal from '../features/savings/components/SavingsDepositSuccessModal'
import SavingsGoalList from '../features/savings/components/SavingsGoalList'
import SavingsSummary from '../features/savings/components/SavingsSummary'
import { useSavings } from '../features/savings/hooks/useSavings'
import { useSavingsLoaded } from '../features/savings/hooks/useSavingsLoaded'
import { useSavingsModals } from '../features/savings/hooks/useSavingsModals'

const Savings = () => {
  const {
    goals,
    total,
    reachedCount,
    reachedPercent,
    activeCount,
  } = useSavings()
  const {
    modal,
    wishlistOpen,
    wishlistItems,
    openAddTarget,
    closeModal,
    toggleWishlist,
  } = useSavingsModals()
  const loaded = useSavingsLoaded()

  return (
    <div className="space-y-6">
      <PageHeader title="Tabungan" />

      {/* Tombol di bawah notifikasi, rata kanan (HP: selebar layar) */}
      <div className="flex sm:justify-end">
        <button
          type="button"
          onClick={openAddTarget}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B3B24] px-5 py-2.5 text-sm font-medium text-white shadow-md transition hover:bg-[#0F4A2E] sm:w-auto"
        >
          <Plus size={16} aria-hidden="true" />
          Tambah target
        </button>
      </div>

      {!loaded ? (
        <SavingsSkeleton />
      ) : (
        <>
          <SavingsSummary
            total={total}
            activeCount={activeCount}
            reachedCount={reachedCount}
            goalCount={goals.length}
            reachedPercent={reachedPercent}
          />

          <SavingsGoalList
            goals={goals}
            wishlistItems={wishlistItems}
            wishlistOpen={wishlistOpen}
            onToggleWishlist={toggleWishlist}
          />
        </>
      )}

      <SavingsDepositSuccessModal />
      <AddTargetModal open={modal === 'add'} onClose={closeModal} />
    </div>
  )
}

export default Savings