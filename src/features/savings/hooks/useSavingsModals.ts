import { useState } from 'react'
import { useWishlistStore } from '../../../stores/wishlistStore'

export const useSavingsModals = () => {
  const [modal, setModal] = useState<'add' | null>(null)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const allItems = useWishlistStore((s) => s.allItems)

  return {
    modal,
    wishlistOpen,
    wishlistItems: allItems.filter((item) => !item.decision),
    openAddTarget: () => setModal('add'),
    closeModal: () => setModal(null),
    toggleWishlist: () => setWishlistOpen((open) => !open),
  }
}
