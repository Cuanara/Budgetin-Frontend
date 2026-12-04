import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type {
  BudgetLeftover,
  LeftoverDestination,
} from '../../../types/budget'

const DESTINATION_LABEL: Record<LeftoverDestination, string> = {
  'next-budget': 'budget bulan depan',
  wishlist: 'tabungan Wishlist',
  emergency: 'tabungan Dana Darurat',
}

// TODO: ambil sisa budget bulan lalu dari API dan kirim pilihan alokasinya ke BE.
// Sementara modal hanya tampil untuk pratinjau: buka /budget?preview=sisa
const SAMPLE_LEFTOVER: BudgetLeftover = {
  monthLabel: 'November',
  leftover: 500_000,
  totalBudget: 3_000_000,
  spent: 2_500_000,
}

export const useLeftoverPrompt = (onDone: (message: string) => void) => {
  const [searchParams] = useSearchParams()
  const [closed, setClosed] = useState(false)

  const leftover: BudgetLeftover | null =
    !closed && searchParams.get('preview') === 'sisa' ? SAMPLE_LEFTOVER : null

  const closeLeftover = useCallback(() => setClosed(true), [])

  const submitLeftover = useCallback(
    (destination: LeftoverDestination) => {
      setClosed(true)
      onDone(`Sisa budget dialokasikan ke ${DESTINATION_LABEL[destination]}`)
    },
    [onDone],
  )

  return { leftover, closeLeftover, submitLeftover }
}