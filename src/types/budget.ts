export interface BudgetCategory {
  id: string
  name: string
  percent: number // jatah dari pemasukan, 0-100
  spent: number // nominal terpakai (Rp)
  color: string // warna donut + legend
}

export interface BudgetState {
  income: number
  categories: BudgetCategory[]
}

export interface AddCategoryInput {
  name: string
  percent: number
  takeFromId: string
}

export interface TakeFromOption {
  id: string
  name: string
  currentPercent: number
  nextPercent: number
  remainingAmount: number
  isEnabled: boolean
}

export interface AddCategoryFormValues {
  name: string
  percent: string
  takeFromId: string
}

export type AddCategoryFormErrors = Partial<
  Record<keyof AddCategoryFormValues, string>
>
// ===== Response API (GET /api/budgets) =====
export interface BudgetAllocationResponse {
  id: string
  category_id: string | null
  name: string | null
  percentage: number
  allocated_amount: number
  spent_amount: number
  remaining_amount: number
  percentage_used: number
}

export interface BudgetResponse {
  id: string
  month: number
  year: number
  total_income: number
  total_allocated_percentage: number
  available_percentage: number
  total_allocated_amount: number
  total_spent_amount: number
  allocations: BudgetAllocationResponse[]
}

export interface CreateAllocationPayload {
  month: number
  year: number
  name: string
  percentage: number
  source_allocation_id?: string
}

// ===== Sisa budget & riwayat alokasi =====
export type LeftoverDestination = 'next-budget' | 'wishlist' | 'emergency'

export interface BudgetLeftover {
  sourceMonth: number
  sourceYear: number
  monthLabel: string // contoh: "November"
  leftover: number
  totalBudget: number
  spent: number
}

export interface BudgetHistoryItem {
  id: string
  monthLabel: string // contoh: "November"
  allocatedOn: string // contoh: "30 November 2026"
  destinationLabel: string // contoh: "Tabungan - Wishlist"
  amount: number
  totalIncome: number
  spent: number
}

// ===== Rollover sisa budget (GET/POST /budgets/rollover) =====
export type RolloverTargetType =
  | 'next_month_budget'
  | 'savings_goal'
  | 'wishlist'
  | 'emergency_fund'
  | 'skip'

export interface RolloverSavingsOption {
  id: string
  name: string
  current_amount: number
  target_amount: number
}

export interface RolloverCheckResponse {
  needs_rollover: boolean
  previous_month: number
  previous_year: number
  previous_month_name: string
  total_budget: number
  total_spent: number
  remaining_budget: number
  savings_options: RolloverSavingsOption[]
}

export interface ProcessRolloverPayload {
  source_month?: number
  source_year?: number
  target_type: RolloverTargetType
  savings_goal_id?: string
  wishlist_id?: string
}

export interface ProcessRolloverResponse {
  source_month: number
  source_year: number
  target_type: string
  allocated_amount: number
  target_name: string | null
}

// ===== Riwayat rollover (GET /budgets/rollover/history) =====
export interface RolloverHistoryResponseItem {
  id: string
  month: number
  year: number
  month_name: string
  total_budget: number
  rollover_amount: number
  rollover_target: string | null
  rollover_processed_at: string | null
}
