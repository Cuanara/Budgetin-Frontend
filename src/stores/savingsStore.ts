import { create } from 'zustand'
import { SavingsService } from '../services/savings.service'
import type {
  SavingsDeposit,
  SavingsDepositResult,
  SavingsGoal,
} from '../types/savings'
import { useBudgetStore } from './useBudgetStore'

interface SavingsState {
  goals: SavingsGoal[]
  deposits: SavingsDeposit[]
  monthlyGain: number
  loaded: boolean
  depositGoalId: string | null
  depositResult: SavingsDepositResult | null
  fetchGoals: () => Promise<void>
  addGoal: (name: string, target: number) => Promise<boolean>
  openDeposit: (goalId: string) => void
  closeDeposit: () => void
  deposit: (goalId: string, amount: number) => Promise<boolean>
  showDepositSuccess: (result: SavingsDepositResult) => void
  closeDepositSuccess: () => void
}

const showError = (e: unknown, fallback: string) =>
  useBudgetStore.getState().showToast(
    e instanceof Error ? e.message : fallback,
  )

export const useSavingsStore = create<SavingsState>()((set, get) => ({
  goals: [],
  deposits: [],
  monthlyGain: 0,
  loaded: false,
  depositGoalId: null,
  depositResult: null,

  fetchGoals: async () => {
    try {
      const goals = await SavingsService.getGoals()
      set({ goals })

      try {
        const { deposits, monthlyGain } =
          await SavingsService.getRecentDeposits(goals)

        set({ deposits, monthlyGain })
      } catch {
        set({ deposits: [], monthlyGain: 0 })
      }
    } catch {
      // Data sebelumnya tetap ditampilkan jika request gagal.
    } finally {
      set({ loaded: true })
    }
  },

  addGoal: async (name, target) => {
    try {
      await SavingsService.createGoal(name, target)
      await get().fetchGoals()

      const latestGoal = get().goals[0]

      if (latestGoal) {
        set({ depositGoalId: latestGoal.id })
      }

      return true
    } catch (e) {
      showError(e, 'Gagal membuat target tabungan.')
      return false
    }
  },

  openDeposit: (goalId) => set({ depositGoalId: goalId }),

  closeDeposit: () => set({ depositGoalId: null }),

  deposit: async (goalId, amount) => {
    try {
      await SavingsService.deposit(goalId, amount)
    } catch (e) {
      showError(e, 'Gagal menyimpan setoran.')
      return false
    }

    set({ depositGoalId: null })
    await get().fetchGoals()

    return true
  },

  showDepositSuccess: (result) => set({ depositResult: result }),

  closeDepositSuccess: () => set({ depositResult: null }),
}))