import { API_PATHS } from '../constants/api'
import { apiClient } from './apiClient'

interface SavingsGoalLite {
  target_amount: number | string
  current_amount: number | string
  status?: string
}

export interface SavingsStats {
  saved: number // total terkumpul di semua target
  remaining: number // sisa yang harus ditabung (target yang belum selesai)
}

export const DashboardSavingsService = {
  async getSavings(signal?: AbortSignal): Promise<SavingsStats> {
    const res = await apiClient<SavingsGoalLite[] | { data: SavingsGoalLite[] }>(
      API_PATHS.savingsGoals,
      { signal },
    )
    const goals = Array.isArray(res.data) ? res.data : res.data.data

    let saved = 0
    let remaining = 0
    for (const g of goals) {
      const current = Number(g.current_amount ?? 0)
      const target = Number(g.target_amount ?? 0)
      saved += current
      if (g.status !== 'completed') remaining += Math.max(0, target - current)
    }
    return { saved, remaining }
  },
}
