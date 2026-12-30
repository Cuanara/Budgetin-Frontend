
import { API_PATHS } from '../constants/api';
import type {
  ApiCategory,
  ApiTransaction,
  CreateTransactionDto,
  Transaction,
} from '../types/transaction';
import { apiClient } from './apiClient';

const pad = (n: number) => String(n).padStart(2, '0');

const toLocalDate = (iso: string) => {
  const d = new Date(iso);

  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);

  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

function toTransaction(
  t: ApiTransaction,
  categories: ApiCategory[],
): Transaction {
  const category =
    t.type === 'income'
      ? 'Pemasukan'
      : (t.category?.name ??
        categories.find((c) => c.id === t.category_id)?.name ??
        'Lainnya');

  return {
    id: t.id,
    type: t.type,
    amount: Number(t.amount),
    title: t.description || category,
    category,
    source: t.type === 'income' ? category : 'Budget Bulanan',
    date: toLocalDate(t.transaction_date),
    icon: t.type === 'income' ? '+' : category.charAt(0).toUpperCase(),
    createdAt: t.created_at,
  };
}

interface BudgetAllocationLite {
  category_id: string | null;
  name: string;
}

export const TransactionService = {
  async getCategories(signal?: AbortSignal): Promise<ApiCategory[]> {
    const res = await apiClient<{ allocations?: BudgetAllocationLite[] }>(API_PATHS.budgets, { signal });

    const seen = new Set<string>();
    const categories: ApiCategory[] = [];

    for (const allocation of res.data.allocations ?? []) {
      if (!allocation.category_id || seen.has(allocation.category_id)) {
        continue;
      }

      seen.add(allocation.category_id);

      categories.push({
        id: allocation.category_id,
        name: allocation.name,
        type: "expense",
      });
    }

    return categories;
  },

  async getTransactions(categories: ApiCategory[] = [], signal?: AbortSignal): Promise<Transaction[]> {
    const res = await apiClient<ApiTransaction[] | { data: ApiTransaction[] }>(`${API_PATHS.transactions}?per_page=100`, { signal });

    const rows = Array.isArray(res.data) ? res.data : res.data.data;

    return rows.map((transaction) => toTransaction(transaction, categories));
  },

  async createTransaction(payload: CreateTransactionDto, categories: ApiCategory[]): Promise<Transaction> {
    const isIncome = payload.type === "income";
    const isSavings = payload.source.toLowerCase() === "tabungan" || Boolean(payload.savingsGoalId);
    const apiSource = isSavings ? "savings" : "budget";

    const byName = categories.find((category) => category.name.toLowerCase() === payload.category.toLowerCase());

    const category = byName ?? (isIncome ? categories[0] : undefined);

    if (apiSource === "budget" && !category) {
      throw new Error(
        isIncome
          ? "Buat minimal satu kategori di halaman Budget dulu, lalu catat pemasukannya."
          : `Kategori "${payload.category}" belum ada di akunmu.`,
      );
    }

    if (apiSource === "savings" && !payload.savingsGoalId) {
      throw new Error("Pilih target tabungan terlebih dahulu.");
    }

    const body = {
      source: apiSource,
      type: payload.type,
      amount: payload.amount,
      transaction_date: payload.date,
      description: payload.title,
      ...(apiSource === "budget" && category ? { category_id: category.id } : {}),
      ...(apiSource === "savings" && payload.savingsGoalId ? { savings_goal_id: payload.savingsGoalId } : {}),
      ...(payload.notes ? { notes: payload.notes } : {}),
      ...(payload.wishlistId ? { wishlist_id: payload.wishlistId } : {}),
    };

    const res = await apiClient<ApiTransaction>(API_PATHS.transactions, {
      method: "POST",
      body: JSON.stringify(body),
    });

    return toTransaction(res.data, categories);
  },

  async deleteTransaction(id: string): Promise<void> {
    await apiClient<null> (`${API_PATHS.transactions}/${id}`, {
      method: 'DELETE',
    });
  },

  calculateDailyAverage(totalSpent: number, days: number): number {
    const validDays = days > 0 ? days : 1;

    return Math.round(totalSpent / validDays);
  },
};
