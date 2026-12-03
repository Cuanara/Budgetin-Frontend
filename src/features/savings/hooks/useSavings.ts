import { useEffect, useMemo } from 'react'
import { useBalanceStore } from '../../../stores/balanceStore'
import { useSavingsStore } from '../../../stores/savingsStore'
import { useWishlistStore } from '../../../stores/wishlistStore'
import { isGoalReached } from '../../../utils/savings'

export const useSavings = () => {
  const allGoals = useSavingsStore((s) => s.goals)
  const deposits = useSavingsStore((s) => s.deposits)
  const monthlyGain = useSavingsStore((s) => s.monthlyGain)
  const openDeposit = useSavingsStore((s) => s.openDeposit)
  const fetchGoals = useSavingsStore((s) => s.fetchGoals)

  const wishlistItems = useWishlistStore((s) => s.allItems)
  const ensureWishlistLoaded = useWishlistStore((s) => s.ensureLoaded)

  const walletBalance = useBalanceStore((s) => s.balance)
  const fetchBalance = useBalanceStore((s) => s.fetchBalance)

  useEffect(() => {
    void fetchGoals()
    void fetchBalance()
    void ensureWishlistLoaded()
  }, [fetchGoals, fetchBalance, ensureWishlistLoaded])

  // target milik wishlist hanya bisa disetor dari menu Wishlist
  const goals = useMemo(() => {
    const wishlistGoalIds = new Set(
      wishlistItems
        .map((item) => item.savingsGoalId)
        .filter((id): id is string => Boolean(id)),
    )
    return allGoals.filter(
      (goal) =>
        !wishlistGoalIds.has(goal.id) &&
        goal.name.trim().toLowerCase() !== 'wishlist',
    )
  }, [allGoals, wishlistItems])

  const total = goals.reduce((sum, goal) => sum + goal.saved, 0)
  const reachedCount = goals.filter(isGoalReached).length
  const reachedPercent =
    goals.length > 0 ? Math.round((reachedCount / goals.length) * 100) : 0

  return {
    goals,
    deposits,
    total,
    monthlyGain,
    walletBalance,
    reachedCount,
    reachedPercent,
    activeCount: goals.length - reachedCount,
    openDeposit,
  }
}