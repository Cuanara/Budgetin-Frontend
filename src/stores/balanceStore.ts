import { create } from 'zustand'
import { DashboardBalanceService } from '../services/dashboardBalance.service'

interface BalanceState {
  balance: number
  dailyExpense: number
  fetchBalance: () => Promise<void>
  setBalance: (balance: number) => void
}

export const useBalanceStore = create<BalanceState>((set) => ({
  // Saldo awal 0, bukan saldo contoh.
  balance: 0,
  dailyExpense: 0,

  fetchBalance: async () => {
    try {
      const result = await DashboardBalanceService.getBalance()
      set({
        balance: result.balance,
        dailyExpense: result.dailyExpense,
      })
    } catch {
      // Jika gagal, saldo sebelumnya tetap dipertahankan.
    }
  },

  setBalance: (balance) => set({ balance }),
}))