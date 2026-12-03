import { API_PATHS } from '../constants/api'
import type { MonthlyExpense, YearlyExpenseReport } from '../types/dashboard'
import type { ApiCategory, ApiTransaction } from '../types/transaction'
import { apiClient } from './apiClient'

interface BudgetSnapshot {
  total_allocated_amount?: number | string
  total_spent_amount?: number | string
}

export interface MonthlyBudgetStats {
  limit: number
  spent: number
  percent: number
}

export const emptyYearlyReport = (year: number, budgetLimit = 0): YearlyExpenseReport => ({
  year,
  budgetLimit,
  months: Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    amount: 0,
    categories: [],
  })),
})

export const DashboardDataService = {
  // batas = total alokasi bulan ini; terpakai = total pengeluaran di alokasi
  async getMonthlyBudget(signal?: AbortSignal): Promise<MonthlyBudgetStats> {
    const res = await apiClient<BudgetSnapshot>(API_PATHS.budgets, { signal })
    const limit = Number(res.data.total_allocated_amount ?? 0)
    const spent = Number(res.data.total_spent_amount ?? 0)
    const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0
    return { limit, spent, percent: Math.min(100, percent) }
  },

  // jumlah pengeluaran per bulan dari transaksi bertipe expense
  async getYearlyReport(
    year: number,
    categories: ApiCategory[],
    budgetLimit: number,
    signal?: AbortSignal,
  ): Promise<YearlyExpenseReport> {
    const res = await apiClient<ApiTransaction[] | { data: ApiTransaction[] }>(
      `${API_PATHS.transactions}?per_page=1000&start_date=${year}-01-01&end_date=${year}-12-31`,
      { signal },
    )
    const rows = Array.isArray(res.data) ? res.data : res.data.data
    const names = new Map(categories.map((c) => [c.id, c.name]))

    const report = emptyYearlyReport(year, budgetLimit)
    const perCategory: Map<string, number>[] = Array.from(
      { length: 12 },
      () => new Map<string, number>(),
    )

    for (const t of rows) {
      if (t.type !== 'expense') continue
      const date = new Date(t.transaction_date)
      if (Number.isNaN(date.getTime()) || date.getFullYear() !== year) continue

      const index = date.getMonth()
      const amount = Number(t.amount)
      const name =
        t.category?.name ??
        (t.category_id ? names.get(t.category_id) : undefined) ??
        'Lainnya'

      report.months[index].amount += amount
      perCategory[index].set(name, (perCategory[index].get(name) ?? 0) + amount)
    }

    report.months.forEach((month: MonthlyExpense, i) => {
      month.categories = Array.from(perCategory[i], ([category, amount]) => ({
        category,
        amount,
      }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 3)
    })

    return report
  },
}
