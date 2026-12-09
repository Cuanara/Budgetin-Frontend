import { useCallback, useEffect, useState } from 'react'
import { ApiError } from '../../../services/apiClient'
import { budgetService } from '../../../services/budget.service'
import type {
  BudgetHistoryItem,
  RolloverHistoryResponseItem,
} from '../../../types/budget'

const TARGET_LABEL: Record<string, string> = {
  next_month_budget: 'Budget Bulan Depan',
  savings_goal: 'Tabungan',
  wishlist: 'Tabungan - Wishlist',
  emergency_fund: 'Tabungan - Dana Darurat',
  skip: 'Dilewati',
}

const formatLongDate = (iso: string | null): string =>
  iso
    ? new Date(iso).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '-'

const toHistoryItem = (row: RolloverHistoryResponseItem): BudgetHistoryItem => ({
  id: row.id,
  monthLabel: row.month_name,
  allocatedOn: formatLongDate(row.rollover_processed_at),
  destinationLabel: row.rollover_target
    ? (TARGET_LABEL[row.rollover_target] ?? row.rollover_target)
    : '-',
  amount: row.rollover_amount,
  totalIncome: row.total_budget,
  spent: Math.max(row.total_budget - row.rollover_amount, 0),
})

export const useBudgetHistory = () => {
  const [items, setItems] = useState<BudgetHistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const rows = await budgetService.getRolloverHistory(controller.signal)
        setItems(rows.map(toHistoryItem))
      } catch (err) {
        if (controller.signal.aborted) return
        console.error('[budget-history]', err)
        setError(
          err instanceof ApiError
            ? err.message
            : 'Gagal memuat riwayat alokasi budget',
        )
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void load()
    return () => controller.abort()
  }, [version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])

  return { items, loading, error, reload }
}
