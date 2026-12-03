
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  title: string;
  category: string;
  source: string;
  subCategory?: string;
  date: string;
  notes?: string;
  icon?: string;
  createdAt?: string;
}

export interface CreateTransactionDto {
  type: TransactionType;
  amount: number;
  title: string;
  category: string;
  source: string;
  subCategory?: string;
  savingsGoalId?: string;
  wishlistId?: string;
  date: string;
  notes?: string;
}

export interface ApiCategory {
  id: string;
  name: string;
  type: TransactionType;
  color?: string | null;
}

export interface ApiTransaction {
  id: string;
  category_id: string | null;
  category?: { id: string; name: string } | null;
  type: TransactionType;
  amount: string | number;
  description: string | null;
  transaction_date: string;
  created_at: string;
}
