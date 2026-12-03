import { useEffect } from 'react'
import { useWishlistStore } from '../../../stores/wishlistStore'

/** Pastikan data wishlist termuat, lalu kembalikan status siap. */
export function useWishlistReady() {
  const ready = useWishlistStore((s) => s.ready)
  const ensureLoaded = useWishlistStore((s) => s.ensureLoaded)

  useEffect(() => {
    void ensureLoaded()
  }, [ensureLoaded])

  return ready
}