import { useEffect } from 'react'
import { useWishlistStore } from '../../../stores/wishlistStore'
import { sendNotification } from '../../../utils/notification'

export const useSavingNotifier = () => {
  const allItems = useWishlistStore((s) => s.allItems)
  const markNotified = useWishlistStore((s) => s.markNotified)
  const showSufficient = useWishlistStore((s) => s.showSufficient)

  useEffect(() => {
    const ready = allItems.find(
      (item) =>
        !item.decision &&
        item.saving &&
        item.notifyWhenEnough &&
        !item.notified &&
        item.saved >= item.price,
    )
    if (!ready) return

    sendNotification(
      'Tabungan wishlist sudah cukup',
      `Tabungan sudah cukup untuk membeli ${ready.name}.`,
    )
    markNotified(ready.id)
    showSufficient(ready.id)
  }, [allItems, markNotified, showSufficient])
}