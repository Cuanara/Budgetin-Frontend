import { API_PATHS } from '../constants/api'
import type {
  BudgetResponse,
  CreateAllocationPayload,
  ProcessRolloverPayload,
  ProcessRolloverResponse,
  RolloverCheckResponse,
  RolloverHistoryResponseItem,
} from '../types/budget'
import { apiClient } from './apiClient'

export const budgetService = {
  async getBudget(signal?: AbortSignal): Promise<BudgetResponse> {
    const res = await apiClient<BudgetResponse>(API_PATHS.budgets, { signal })
    return res.data
  },

  async addAllocation(payload: CreateAllocationPayload): Promise<void> {
    await apiClient<unknown>(API_PATHS.budgetAllocations, {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  async deleteAllocation(id: string): Promise<void> {
    await apiClient<unknown>(`${API_PATHS.budgetAllocations}/${id}`, {
      method: 'DELETE',
    })
  },

  // Cek sisa budget bulan lalu. Tanpa parameter, BE memakai bulan sebelumnya.
  async checkRollover(signal?: AbortSignal): Promise<RolloverCheckResponse> {
    const res = await apiClient<RolloverCheckResponse>(
      `${API_PATHS.budgetRollover}/check`,
      { signal },
    )
    return res.data
  },

  // Alokasikan sisa budget ke budget bulan depan, tabungan, atau lewati.
  async processRollover(
    payload: ProcessRolloverPayload,
  ): Promise<ProcessRolloverResponse> {
    const res = await apiClient<ProcessRolloverResponse>(
      API_PATHS.budgetRollover,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    )
    return res.data
  },

  // Riwayat alokasi sisa budget yang sudah diproses.
  async getRolloverHistory(
    signal?: AbortSignal,
  ): Promise<RolloverHistoryResponseItem[]> {
    const res = await apiClient<RolloverHistoryResponseItem[]>(
      API_PATHS.budgetRolloverHistory,
      { signal },
    )
    return res.data
  },
}
