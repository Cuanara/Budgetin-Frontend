import { API_PATHS } from '../constants/api'
import type { SavingsDeposit, SavingsGoal, SavingsIcon } from '../types/savings'
import { apiClient } from './apiClient'

interface ApiSavingsGoal {
  id: string
  name: string
  target_amount: number | string
  current_amount: number | string
}

interface ApiSavingsDeposit {
  id: string
  amount: number | string
  deposit_date: string
  created_at?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

const todayLocal = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// tanggal lokal dari 'YYYY-MM-DD' atau ISO milik BE
const parseDate = (value: string): Date => {
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})/)
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(value)
}

// BE belum menyimpan ikon: dipilih dari nama target
const iconFor = (name: string): SavingsIcon => {
  const n = name.toLowerCase()
  if (/darurat|emergency/.test(n)) return 'shield'
  if (/liburan|jalan|travel|wisata/.test(n)) return 'plane'
  if (/kuliah|sekolah|pendidikan|kursus/.test(n)) return 'graduation'
  return 'gift'
}

const toGoal = (g: ApiSavingsGoal): SavingsGoal => ({
  id: g.id,
  name: g.name,
  saved: Number(g.current_amount ?? 0),
  target: Number(g.target_amount ?? 0),
  icon: iconFor(g.name),
})

export const SavingsService = {
  // BE mengurutkan dari yang terbaru
  async getGoals(signal?: AbortSignal): Promise<SavingsGoal[]> {
    const res = await apiClient<ApiSavingsGoal[] | { data: ApiSavingsGoal[] }>(
      API_PATHS.savingsGoals,
      { signal },
    )
    const rows = Array.isArray(res.data) ? res.data : res.data.data
    return rows.map(toGoal)
  },

  async createGoal(name: string, target: number): Promise<void> {
    await apiClient<unknown>(API_PATHS.savingsGoals, {
      method: 'POST',
      body: JSON.stringify({ name, target_amount: target }),
    })
  },

  // sistem BE: setoran memindahkan uang dari saldo dompet ke target tabungan
  // wishlistId: setoran untuk barang Wishlist, menaikkan saved_amount-nya
  async deposit(
    goalId: string,
    amount: number,
    wishlistId?: string,
  ): Promise<void> {
    await apiClient<unknown>(`${API_PATHS.savingsGoals}/${goalId}/deposits`, {
      method: 'POST',
      body: JSON.stringify({
        amount,
        deposit_date: todayLocal(),
        ...(wishlistId ? { wishlist_id: wishlistId } : {}),
      }),
    })
  },

  // setoran terbaru dari semua target + total setoran bulan ini
  async getRecentDeposits(
    goals: SavingsGoal[],
    limit = 3,
  ): Promise<{ deposits: SavingsDeposit[]; monthlyGain: number }> {
    const lists = await Promise.all(
      goals.map(async (goal) => {
        const res = await apiClient<
          ApiSavingsDeposit[] | { data: ApiSavingsDeposit[] }
        >(`${API_PATHS.savingsGoals}/${goal.id}/deposits`)
        const rows = Array.isArray(res.data) ? res.data : res.data.data ?? []
        return rows.map((d) => ({ goal, d, date: parseDate(d.deposit_date) }))
      }),
    )

    const all = lists
      .reduce((acc, list) => acc.concat(list), [] as (typeof lists)[number])
      .sort(
        (a, b) =>
          b.date.getTime() - a.date.getTime() ||
          (b.d.created_at ?? '').localeCompare(a.d.created_at ?? ''),
      )

    const now = new Date()
    const monthlyGain = all
      .filter(
        ({ date }) =>
          date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth(),
      )
      .reduce((sum, { d }) => sum + Number(d.amount ?? 0), 0)

    const deposits: SavingsDeposit[] = all.slice(0, limit).map(({ goal, d, date }) => ({
      id: d.id,
      goalName: goal.name,
      date: date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      method: 'Transfer',
      amount: Number(d.amount ?? 0),
    }))

    return { deposits, monthlyGain }
  },
}
