import { useEffect } from 'react'
import PageHeader from '../components/layout/PageHeader'
import { SavingsSkeleton } from '../components/skeleton/PageSkeletons'
import AddTargetModal from '../features/savings/components/AddTargetModal'
import SavingsDepositModal from '../features/savings/components/SavingsDepositModal'
import SavingsDepositSuccessModal from '../features/savings/components/SavingsDepositSuccessModal'
import SavingsGoalList from '../features/savings/components/SavingsGoalList'
import SavingsRecentDeposits from '../features/savings/components/SavingsRecentDeposits'
import SavingsSummary from '../features/savings/components/SavingsSummary'
import SavingsWishlistModal from '../features/savings/components/SavingsWishlistModal'
import { useSavings } from '../features/savings/hooks/useSavings'
import { useSavingsModals } from '../features/savings/hooks/useSavingsModals'
import { useSavingsStore } from '../stores/savingsStore'

const Savings = () => {
  const {
    goals,
    deposits,
    total,
    monthlyGain,
    walletBalance,
    reachedCount,
    reachedPercent,
    activeCount,
    openDeposit,
  } = useSavings()
  const { modal, wishlistItems, openAddTarget, openWishlist, closeModal } =
    useSavingsModals()

  const loaded = useSavingsStore((s) => s.loaded)
  const fetchGoals = useSavingsStore((s) => s.fetchGoals)

  // pastikan data termuat walau hook lain belum memintanya
  useEffect(() => {
    if (!useSavingsStore.getState().loaded) void fetchGoals()
  }, [fetchGoals])

  return (
    <div className="space-y-6">
      <PageHeader title="Tabungan" />

      {!loaded ? (
        <SavingsSkeleton />
      ) : (
        <>
          <SavingsSummary
            total={total}
            monthlyGain={monthlyGain}
            walletBalance={walletBalance}
            reachedCount={reachedCount}
            goalCount={goals.length}
            reachedPercent={reachedPercent}
          />

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <SavingsGoalList
              goals={goals}
              activeCount={activeCount}
              onDeposit={openDeposit}
              onOpenWishlist={openWishlist}
            />
            <SavingsRecentDeposits deposits={deposits} onAddTarget={openAddTarget} />
          </div>
        </>
      )}

      <SavingsDepositModal />
      <SavingsDepositSuccessModal />
      <AddTargetModal open={modal === 'add'} onClose={closeModal} />
      <SavingsWishlistModal
        open={modal === 'wishlist'}
        items={wishlistItems}
        onClose={closeModal}
      />
    </div>
  )
}

export default Savings