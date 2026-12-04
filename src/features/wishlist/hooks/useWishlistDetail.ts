import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useBudgetStore } from '../../../stores/useBudgetStore'
import { useWishlistStore } from '../../../stores/wishlistStore'

export const useWishlistDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const item = useWishlistStore((s) => s.allItems.find((i) => i.id === id))
  const decide = useWishlistStore((s) => s.decide)
  const restore = useWishlistStore((s) => s.restore)
  const askFulfilled = useWishlistStore((s) => s.askFulfilled)
  const startSaving = useWishlistStore((s) => s.startSaving)
  const showToast = useBudgetStore((s) => s.showToast)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const archive = () => {
    if (!item) return
    setConfirmOpen(false)
    decide(item.id, 'cancelled')
    navigate('/wishlist')
  }

  // "Sudah Mewujudkan Wishlist Ini!"
  const fulfill = () => {
    if (!item) return
    decide(item.id, 'bought')
    navigate('/wishlist')
  }

  // buka link toko, lalu tanya "Sudah kamu wujudkan?" saat kembali ke aplikasi
  const openLink = () => {
    if (!item?.link) return
    window.open(item.link, '_blank', 'noopener')
    askFulfilled(item.id, false)
  }

  // Pintasan "Masukkan wishlist pada tabungan" di modal "Saldo belum cukup",
  // untuk kalau modal itu tertutup atau terlewat.
  const addToSavings = () => {
    if (!item) return
    startSaving(item.id, true)
    showToast('Wishlist dimasukkan ke tabungan. Kami kabari saat dananya cukup.')
  }

  // untuk item arsip
  const restoreItem = () => {
    if (!item) return
    restore(item.id)
    navigate('/wishlist')
  }

  return {
    item,
    confirmOpen,
    openConfirm: () => setConfirmOpen(true),
    closeConfirm: () => setConfirmOpen(false),
    archive,
    fulfill,
    openLink,
    addToSavings,
    restoreItem,
  }
}