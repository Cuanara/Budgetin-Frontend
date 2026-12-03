import { useEffect } from 'react'
import { useSavingsStore } from '../../../stores/savingsStore'

/** Pastikan data tabungan termuat, lalu kembalikan status selesai-muat. */
export function useSavingsLoaded() {
  const loaded = useSavingsStore((s) => s.loaded)
  const fetchGoals = useSavingsStore((s) => s.fetchGoals)

  useEffect(() => {
    if (!useSavingsStore.getState().loaded) void fetchGoals()
  }, [fetchGoals])

  return loaded
}