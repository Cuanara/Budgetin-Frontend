import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useBudgetStore } from '../../../stores/useBudgetStore';
import { useSavingsStore } from '../../../stores/savingsStore';
import { useWishlistStore } from '../../../stores/wishlistStore';
import type { TransactionType } from '../../../types/transaction';

const EXPENSE_CATEGORIES = [
  'Makan',
  'Tempat Tinggal',
  'Transportasi',
  'Jajan',
  'Lainnya',
] as const;

const INCOME_CATEGORIES = ['Tabungan', 'Budget Bulanan'] as const;

// pilihan khusus untuk menabung ke barang Wishlist
const WISHLIST_OPTION = 'Wishlist';

const EXPENSE_SOURCES = [
  'Budget Bulanan',
  'Tabungan',
  'Dana Darurat',
] as const;

const MAX_AMOUNT = 999_999_999_999;

interface Params {
  onSuccess: () => void;
}

interface FormErrors {
  amount?: string;
  title?: string;
  date?: string;
  wishlist?: string;
  savings?: string;
}

const todayLocal = () => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  return `${d.getFullYear()}-${month}-${day}`;
};

export const useTransactionModal = ({ onSuccess }: Params) => {
  const addTransaction = useBudgetStore((s) => s.addTransaction);
  const showToast = useBudgetStore((s) => s.showToast);
  const apiCategories = useBudgetStore((s) => s.categories);
  const fetchCategories = useBudgetStore((s) => s.fetchCategories);
  const fetchTransactions = useBudgetStore((s) => s.fetchTransactions);

  const savingsGoals = useSavingsStore((s) => s.goals);
  const fetchSavingsGoals = useSavingsStore((s) => s.fetchGoals);

  // Ambil array langsung dari Zustand agar referensinya stabil.
  const allWishlistItems = useWishlistStore((s) => s.allItems);
  const loadWishlists = useWishlistStore((s) => s.ensureLoaded);
  const fetchWishlists = useWishlistStore((s) => s.fetch);

  useEffect(() => {
    void loadWishlists();
  }, [loadWishlists]);

  // Filter menggunakan useMemo agar tidak membuat array baru
  // pada setiap render jika data Wishlist belum berubah.
  const wishlistItems = useMemo(
    () => allWishlistItems.filter((item) => !item.decision),
    [allWishlistItems],
  );

  // Pilihan "Kategori Tabungan" = target tabungan milik user dari BE,
  // ditambah satu opsi Wishlist. Target bawaan BE untuk Wishlist tidak
  // ditampilkan dua kali.
  const savingsCategories = useMemo(() => {
    const names = savingsGoals
      .map((goal) => goal.name.trim())
      .filter((name) => name && name.toLowerCase() !== WISHLIST_OPTION.toLowerCase());

    return [...new Set(names), WISHLIST_OPTION];
  }, [savingsGoals]);

  const submitting = useRef(false);

  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState(0);
  const [title, setTitle] = useState('');
  const [selectedCategory, setCategory] = useState<string>(
    EXPENSE_CATEGORIES[0],
  );
  const [source, setSource] = useState<string>(EXPENSE_SOURCES[0]);
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [wishlistId, setWishlistId] = useState('');
  const [date, setDate] = useState(todayLocal);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  // pilihan yang tidak ada di daftar aktif otomatis jatuh ke item pertama
  const subCategory = savingsCategories.includes(selectedSubCategory)
    ? selectedSubCategory
    : savingsCategories[0];

  useEffect(() => {
    if (apiCategories.length === 0) {
      void fetchCategories();
    }

    if (savingsGoals.length === 0) {
      void fetchSavingsGoals();
    }
  }, [
    apiCategories.length,
    fetchCategories,
    savingsGoals.length,
    fetchSavingsGoals,
  ]);

  const clearError = (key: keyof FormErrors) => {
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const isIncome = type === 'income';

  const expenseFromApi = apiCategories
    .filter((category) => category.type === 'expense')
    .map((category) => category.name);

  const expenseCategories: string[] =
    expenseFromApi.length > 0
      ? expenseFromApi
      : [...EXPENSE_CATEGORIES];

  const categories: string[] = isIncome
    ? [...INCOME_CATEGORIES]
    : expenseCategories;

  const category = categories.includes(selectedCategory)
    ? selectedCategory
    : categories[0];

  const selectType = (next: TransactionType) => {
    if (next === type) return;

    setType(next);
    setCategory(
      next === 'income' ? INCOME_CATEGORIES[0] : expenseCategories[0],
    );
    setErrors({});
  };

  const updateSubCategory = (value: string) => {
    setSelectedSubCategory(value);
    setWishlistId('');
    clearError('wishlist');
    clearError('savings');
  };

  const handleAmountInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 12);

    setAmount(digits ? Number(digits) : 0);
    clearError('amount');
  };

  const addPreset = (preset: number) => {
    setAmount((previous) => Math.min(previous + preset, MAX_AMOUNT));
    clearError('amount');
  };

  const updateTitle = (value: string) => {
    setTitle(value);
    clearError('title');
  };

  const updateDate = (value: string) => {
    setDate(value);
    clearError('date');
  };

  const getSelectedSavingsGoal = () => {
    const targetName = (subCategory ?? '').toLowerCase();

    return savingsGoals.find(
      (goal) => goal.name.trim().toLowerCase() === targetName,
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (submitting.current) return;

    const next: FormErrors = {};

    if (amount <= 0) {
      next.amount = 'Nominal harus lebih dari 0.';
    }

    if (!title.trim()) {
      next.title = isIncome
        ? 'Nama pemasukan wajib diisi.'
        : 'Nama pengeluaran wajib diisi.';
    }

    if (!date) {
      next.date = 'Tanggal wajib diisi.';
    }

    let selectedGoalId: string | undefined;
    let selectedWishlistId: string | undefined;

    if (isIncome && category === 'Tabungan') {
      if (subCategory === WISHLIST_OPTION) {
        const selectedItem = wishlistItems.find(
          (item) => item.id === wishlistId,
        );

        if (!selectedItem) {
          next.wishlist = 'Pilih barang Wishlist terlebih dahulu.';
        } else {
          selectedWishlistId = selectedItem.id;
          // setiap wishlist membawa target tabungan miliknya dari BE
          selectedGoalId =
            selectedItem.savingsGoalId ?? getSelectedSavingsGoal()?.id;

          if (!selectedGoalId) {
            next.savings = 'Target tabungan untuk Wishlist belum tersedia.';
          }
        }
      } else {
        const goal = getSelectedSavingsGoal();

        if (!goal) {
          next.savings = `Target "${subCategory ?? ''}" belum ditemukan. Buat dulu di halaman Tabungan.`;
        } else {
          selectedGoalId = goal.id;
        }
      }
    }

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    submitting.current = true;

    try {
      await addTransaction({
        type,
        amount,
        title: title.trim(),
        category,
        source: isIncome ? category : source,
        subCategory:
          isIncome && category === 'Tabungan' ? subCategory : undefined,
        savingsGoalId: selectedGoalId,
        wishlistId: selectedWishlistId,
        date,
        notes: notes.trim(),
      });

      if (isIncome && category === 'Tabungan') {
        await fetchSavingsGoals();

        if (selectedWishlistId) {
          await fetchWishlists();
        }
      }

      await fetchTransactions();

      onSuccess();
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan transaksi. Coba lagi.',
      );
    } finally {
      submitting.current = false;
    }
  };

  return {
    values: {
      type,
      amount,
      title,
      category,
      source,
      subCategory: subCategory ?? '',
      wishlistId,
      date,
      notes,
    },
    amountDisplay: amount > 0 ? amount.toLocaleString('id-ID') : '',
    errors,
    categories,
    sources: EXPENSE_SOURCES,
    savingsCategories,
    wishlistItems,
    selectType,
    handleAmountInput,
    addPreset,
    updateTitle,
    updateDate,
    setCategory,
    setSource,
    setSubCategory: updateSubCategory,
    setWishlistId: (value: string) => {
      setWishlistId(value);
      clearError('wishlist');
    },
    setNotes,
    handleSubmit,
  };
};