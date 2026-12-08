import { useCallback, useEffect, useState } from 'react'
import { ApiError } from '../../../services/apiClient'
import { budgetService } from '../../../services/budget.service'
import type {
  BudgetLeftover,
  LeftoverDestination,
  RolloverTargetType,
} from '../../../types/budget'

const TARGET_TYPE: Record<LeftoverDestination, RolloverTargetType> = {
  'next-budget': 'next_month_budget',
  wishlist: 'wishlist',
  emergency: 'emergency_fund',
}

const FALLBACK_LABEL: Record<LeftoverDestination, string> = {
  'next-budget': 'Budget Bulan Depan',
  wishlist: 'Tabungan Wishlist',
  emergency: 'Tabungan Dana Darurat',
}

export const useLeftoverPrompt = (onDone: (message: string) => void) => {
  const [leftover, setLeftover] = useState<BudgetLeftover | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Cek sisa budget bulan lalu saat halaman dibuka.
  // Gagal = modal tidak tampil (fitur opsional, tidak perlu error di layar).
  useEffect(() => {
    const controller = new AbortController()

    const check = async () => {
      try {
        const res = await budgetService.checkRollover(controller.signal)
        if (!res.needs_rollover) return

        setLeftover({
          sourceMonth: res.previous_month,
          sourceYear: res.previous_year,
          monthLabel: res.previous_month_name,
          leftover: res.remaining_budget,
          totalBudget: res.total_budget,
          spent: res.total_spent,
        })
      } catch {
        // abaikan
      }
    }

    void check()

    return () => controller.abort()
  }, [])

  const closeLeftover = useCallback(() => setLeftover(null), [])

  const submitLeftover = useCallback(
    async (destination: LeftoverDestination) => {
      if (!leftover || submitting) return

      setSubmitting(true)
      try {
        const result = await budgetService.processRollover({
          source_month: leftover.sourceMonth,
          source_year: leftover.sourceYear,
          target_type: TARGET_TYPE[destination],
        })

        setLeftover(null)
        onDone(
          `Sisa budget dialokasikan ke ${result.target_name ?? FALLBACK_LABEL[destination]}`,
        )
      } catch (err) {
        onDone(
          err instanceof ApiError
            ? err.message
            : 'Gagal mengalokasikan sisa budget',
        )
      } finally {
        setSubmitting(false)
      }
    },
    [leftover, submitting, onDone],
  )

  return { leftover, submitting, closeLeftover, submitLeftover }
}