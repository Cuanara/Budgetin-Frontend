import { useEffect, useMemo, useRef, useState } from 'react'
import {
  DashboardDataService,
  emptyYearlyReport,
  type MonthlyBudgetStats,
} from '../../../services/dashboardData.service'
import {
  DashboardSavingsService,
  type SavingsStats,
} from '../../../services/dashboardSavings.service'
import {
  DashboardBalanceService,
  type BalanceStats,
} from '../../../services/dashboardBalance.service'
import { useBudgetStore } from '../../../stores/useBudgetStore'
import type { YearlyExpenseReport } from '../../../types/dashboard'

const daysLeftInMonth = () => {
  const now = new Date()
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
  return lastDay - now.getDate()
}

// Data beranda dari BE (budget, tabungan, dan saldo dari /dashboard).
export function useDashboardData() {
  const baseSummary = useBudgetStore((s) => s.summary)
  const categories = useBudgetStore((s) => s.categories)
  const transactionCount = useBudgetStore((s) => s.transactions.length)

  const [monthly, setMonthly] = useState<MonthlyBudgetStats | null>(null)
  const [yearly, setYearly] = useState<YearlyExpenseReport[]>([])
  const [savings, setSavings] = useState<SavingsStats | null>(null)
  const [balance, setBalance] = useState<BalanceStats | null>(null)
  // true sampai muatan pertama selesai (berhasil atau gagal)
  const [loading, setLoading] = useState(true)

  // kategori hanya dipakai untuk nama di laporan tahunan, jadi dibaca lewat ref
  // supaya perubahannya tidak memicu muat ulang semua request
  const categoriesRef = useRef(categories)
  useEffect(() => {
    categoriesRef.current = categories
  }, [categories])

  // muat ulang saat jumlah transaksi berubah
  useEffect(() => {
    const controller = new AbortController()
    const year = new Date().getFullYear()

    const loadBudget = async () => {
      try {
        const stats = await DashboardDataService.getMonthlyBudget(controller.signal)
        setMonthly(stats)

        // ESTIMASI: BE belum punya budget tahunan, jadi dianggap 12x alokasi bulan ini
        const yearlyLimit = stats.limit * 12
        const reports = await Promise.all(
          [year, year - 1].map((y) =>
            DashboardDataService.getYearlyReport(
              y,
              categoriesRef.current,
              yearlyLimit,
              controller.signal,
            ),
          ),
        )
        setYearly(reports)
      } catch {
        // gagal atau dibatalkan: biarkan data sebelumnya
      }
    }

    const loadSavings = async () => {
      try {
        setSavings(await DashboardSavingsService.getSavings(controller.signal))
      } catch {
        // gagal atau dibatalkan: biarkan data sebelumnya
      }
    }

    const loadBalance = async () => {
      try {
        setBalance(await DashboardBalanceService.getBalance(controller.signal))
      } catch {
        // gagal atau dibatalkan: biarkan data sebelumnya
      }
    }

    void Promise.allSettled([loadBudget(), loadSavings(), loadBalance()]).then(
      () => {
        if (!controller.signal.aborted) setLoading(false)
      },
    )

    return () => controller.abort()
  }, [transactionCount])

  const summary = useMemo(() => {
    const m = monthly ?? { limit: 0, spent: 0, percent: 0 }
    return {
      ...baseSummary,
      daysRemaining: daysLeftInMonth(),
      monthlyExpense: m.spent,
      monthlyBudgetLimit: m.limit,
      monthlyBudgetSpent: m.spent,
      monthlyBudgetPercent: m.percent,
      // saldo dari BE; sebelum termuat tampil 0, bukan angka contoh
      currentBalance: balance?.balance ?? 0,
      dailyEstimatedExpense: balance?.dailyExpense ?? 0,
      ...(savings
        ? { currentSavings: savings.saved, savingsTargetRemaining: savings.remaining }
        : {}),
    }
  }, [baseSummary, monthly, savings, balance])

  const yearlyReports = useMemo(
    () => (yearly.length > 0 ? yearly : [emptyYearlyReport(new Date().getFullYear())]),
    [yearly],
  )

  return { summary, yearlyReports, loading }
}