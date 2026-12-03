import { useEffect, useState } from 'react'
import { useBalanceStore } from '../../../stores/balanceStore'
import { useBudgetStore } from '../../../stores/useBudgetStore'
import { useWishlistStore } from '../../../stores/wishlistStore'
import type {
  WishlistDecision,
  WishlistFormValues,
} from '../../../types/wishlist'
import {
  getDaysLeft,
  isExpired,
  isUrgent,
} from '../../../utils/wishlist'

export const useWishlist = () => {
  const allItems = useWishlistStore((s) => s.allItems)
  const insufficientId = useWishlistStore((s) => s.insufficientId)
  const sufficientId = useWishlistStore((s) => s.sufficientId)
  const ensureLoaded = useWishlistStore((s) => s.ensureLoaded)
  const create = useWishlistStore((s) => s.create)
  const extend = useWishlistStore((s) => s.extend)
  const decide = useWishlistStore((s) => s.decide)
  const showInsufficient = useWishlistStore((s) => s.showInsufficient)
  const showSufficient = useWishlistStore((s) => s.showSufficient)
  const showToast = useBudgetStore((s) => s.showToast)
  const balance = useBalanceStore((s) => s.balance)
  const [isReminderOpen, setIsReminderOpen] = useState(false)

  useEffect(() => {
    void ensureLoaded()
  }, [ensureLoaded])

  const items = allItems.filter((item) => !item.decision)
  const archivedItems = allItems.filter((item) => item.decision === 'cancelled')
  const expiredItem = items.find(isExpired)
  const urgentItem = items
    .filter(isUrgent)
    .sort((a, b) => getDaysLeft(a) - getDaysLeft(b))[0]
  const hasInsufficient = insufficientId !== null
  const hasSufficient = sufficientId !== null

  const openReminder = () => setIsReminderOpen(true)
  const closeReminder = () => setIsReminderOpen(false)

  // true kalau berhasil disimpan ke BE
  const addItem = async (values: WishlistFormValues) => {
    try {
      await create(values)
      return true
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Gagal menambah wishlist. Coba lagi.',
      )
      return false
    }
  }

  const extendItem = (id: string) => {
    extend(id)
    setIsReminderOpen(false)
  }

  const decideItem = (id: string, decision: WishlistDecision) => {
    if (decision === 'bought') {
      const item = allItems.find((i) => i.id === id)
      if (item) {
        // TODO: balanceStore masih data contoh; BE memeriksa saved_amount >= price
        if (balance < item.price) {
          showInsufficient(id) // saldo kurang -> "Saldo belum cukup"
        } else {
          showSufficient(id) // saldo cukup -> "Saldo kamu cukup!"
        }
        return
      }
    }
    decide(id, decision)
  }

  return {
    items,
    archivedItems,
    urgentItem,
    expiredItem,
    hasInsufficient,
    hasSufficient,
    isReminderOpen,
    openReminder,
    closeReminder,
    addItem,
    extendItem,
    decideItem,
  }
}