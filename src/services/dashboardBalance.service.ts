import { apiClient } from './apiClient'

interface DashboardSnapshot {
  current_balance?: { amount?: number | string }
  expense_summary?: { spent_amount?: number | string }
}

export interface BalanceStats {
  balance: number
  dailyExpense: number
}

export const DashboardBalanceService = {
  async getBalance(signal?: AbortSignal): Promise<BalanceStats> {
    const res = await apiClient<DashboardSnapshot>('/dashboard', { signal })
    const balance = Number(res.data.current_balance?.amount ?? 0)
    const spent = Number(res.data.expense_summary?.spent_amount ?? 0)
    const dayOfMonth = new Date().getDate()
    return { balance, dailyExpense: spent > 0 ? Math.round(spent / dayOfMonth) : 0 }
  },
}