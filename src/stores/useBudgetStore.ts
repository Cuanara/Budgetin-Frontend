import { create } from 'zustand';
import { TransactionService } from '../services/transaction.service';
import type { ApiCategory, CreateTransactionDto, Transaction } from '../types/transaction';
import type { UserProfile, NotificationSettingsState } from '../types/profile';
import type { DashboardSummary } from '../types/dashboard';

interface BudgetState {
  profile: UserProfile;
  notifications: NotificationSettingsState;
  summary: DashboardSummary;
  transactions: Transaction[];
  categories: ApiCategory[];
  isTransactionModalOpen: boolean;
  isLogoutModalOpen: boolean;
  isUserMenuOpen: boolean;
  toastMessage: string | null;

  // Actions
  setTransactionModalOpen: (open: boolean) => void;
  setLogoutModalOpen: (open: boolean) => void;
  setUserMenuOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
  fetchCategories: () => Promise<void>;
  fetchTransactions: () => Promise<void>;
  addTransaction: (dto: CreateTransactionDto) => Promise<void>;
  removeTransaction: (id: string) => Promise<void>; // lokal saja, BE belum punya endpoint hapus
  updateProfile: (profile: Partial<UserProfile>) => void;
  toggleNotification: (key: keyof NotificationSettingsState) => void;
}

export const useBudgetStore = create<BudgetState>((set, get) => ({
  profile: {
    name: 'Nadia',
    email: 'nadia@email.com',
    joinedDate: '12 Nov 2026',
    avatarLetter: 'N',
  },
  notifications: {
    delayEnded: true,
    dayBeforeReminder: true,
    balanceSufficient: true,
    transactionSuccess: false,
  },
  // ringkasan masih data contoh sampai BE punya endpoint dashboard
  summary: {
    currentBalance: 1650000,
    dailyEstimatedExpense: 55000,
    daysRemaining: 15,
    currentSavings: 10650000,
    savingsTargetRemaining: 10000000,
    monthlyExpense: 650000,
    monthlyBudgetPercentageDiff: 4.5,
    monthlyBudgetLimit: 4000000,
    monthlyBudgetSpent: 2350000,
    monthlyBudgetPercent: 50,
    categories: [
      { category: 'Transportasi', percentage: 35, isHighlight: false },
      { category: 'Tempat Tinggal', percentage: 70, isHighlight: false },
      { category: 'Makan', percentage: 58, isHighlight: true },
      { category: 'Jajan', percentage: 70, isHighlight: false },
      { category: 'Lainnya', percentage: 18, isHighlight: false },
    ],
  },
  transactions: [],
  categories: [],
  isTransactionModalOpen: false,
  isLogoutModalOpen: false,
  isUserMenuOpen: false,
  toastMessage: null,

  setTransactionModalOpen: (open) => set({ isTransactionModalOpen: open }),
  setLogoutModalOpen: (open) => set({ isLogoutModalOpen: open }),
  setUserMenuOpen: (open) => set({ isUserMenuOpen: open }),
  showToast: (message) => set({ toastMessage: message }),
  clearToast: () => set({ toastMessage: null }),

  fetchCategories: async () => {
    try {
      set({ categories: await TransactionService.getCategories() });
    } catch {
      // gagal: biarkan daftar sebelumnya
    }
  },

  fetchTransactions: async () => {
    try {
      let categories = get().categories;
      if (categories.length === 0) {
        try {
          categories = await TransactionService.getCategories();
          set({ categories });
        } catch {
          // lanjut tanpa daftar kategori (nama diambil dari respons transaksi)
        }
      }
      set({ transactions: await TransactionService.getTransactions(categories) });
    } catch {
      // gagal: data sebelumnya tetap tampil
    }
  },

  // simpan ke BE; error dilempar ke pemanggil supaya modal tetap terbuka
  addTransaction: async (dto) => {
    const created = await TransactionService.createTransaction(dto, get().categories);

    set((state) => {
      const isExpense = dto.type === 'expense';
      const updatedBalance = isExpense
        ? state.summary.currentBalance - dto.amount
        : state.summary.currentBalance + dto.amount;
      const updatedMonthlyExpense = isExpense
        ? state.summary.monthlyExpense + dto.amount
        : state.summary.monthlyExpense;
      const updatedSpent = isExpense
        ? state.summary.monthlyBudgetSpent + dto.amount
        : state.summary.monthlyBudgetSpent;
      const updatedPercent = Math.min(
        100,
        Math.round((updatedSpent / state.summary.monthlyBudgetLimit) * 100)
      );

      return {
        transactions: [created, ...state.transactions],
        summary: {
          ...state.summary,
          currentBalance: updatedBalance,
          monthlyExpense: updatedMonthlyExpense,
          monthlyBudgetSpent: updatedSpent,
          monthlyBudgetPercent: updatedPercent,
        },
        toastMessage: 'Transaksi berhasil disimpan!',
      };
    });
  },

  // hapus transaksi dan kembalikan pengaruhnya ke ringkasan
  removeTransaction: async (id) => {
    await TransactionService.deleteTransaction(id);

    set((state) => {
      const tx = state.transactions.find((t) => t.id === id);
      if (!tx) return state;

      const expense = tx.type === 'expense' ? tx.amount : 0;
      const income = tx.type === 'income' ? tx.amount : 0;
      const spent = Math.max(0, state.summary.monthlyBudgetSpent - expense);

      return {
        transactions: state.transactions.filter((t) => t.id !== id),
        summary: {
          ...state.summary,
          currentBalance: state.summary.currentBalance + expense - income,
          monthlyExpense: Math.max(0, state.summary.monthlyExpense - expense),
          monthlyBudgetSpent: spent,
          monthlyBudgetPercent: Math.min(
            100, Math.round((spent / state.summary.monthlyBudgetLimit) * 100)
          ),
        },
        toastMessage: 'Transaksi berhasil dihapus!',
      };
    });
  },

  updateProfile: (updated) =>
    set((state) => ({
      profile: { ...state.profile, ...updated },
      toastMessage: 'Profil berhasil diperbarui!',
    })),

  toggleNotification: (key) =>
    set((state) => ({
      notifications: {
        ...state.notifications,
        [key]: !state.notifications[key],
      },
    })),
}));
