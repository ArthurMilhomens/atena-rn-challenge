export type TransactionType = 'income' | 'expense';

export type Currency = 'USD' | 'EUR' | 'BRL' | 'GBP' | 'JPY';

export type Category = 
  | 'food'
  | 'salary'
  | 'entertainment'
  | 'transport'
  | 'housing'
  | 'health'
  | 'education'
  | 'shopping'
  | 'other';

export interface Transaction {
  id: string;
  type: TransactionType;
  category: Category;
  amount: number;
  currency: Currency;
  amountInUSD: number; // Amount converted to USD
  date: string; // ISO date string
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Budget {
  id: string;
  category: Category;
  amount: number;
  currency: Currency;
  month: number; // 1-12
  year: number;
  createdAt: string;
  updatedAt: string;
}

export interface MonthlySummary {
  month: number;
  year: number;
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  categoryBudgets: CategoryBudgetStatus[];
}

export interface CategoryBudgetStatus {
  category: Category;
  budgetAmount: number;
  spentAmount: number;
  remainingAmount: number;
  isExceeded: boolean;
}

export interface CreateTransactionRequest {
  type: TransactionType;
  category: Category;
  amount: number;
  currency: Currency;
  date: string;
  description?: string;
}

export interface CreateBudgetRequest {
  category: Category;
  amount: number;
  currency: Currency;
  month: number;
  year: number;
}

export interface UpdateTransactionRequest {
  type?: TransactionType;
  category?: Category;
  amount?: number;
  currency?: Currency;
  date?: string;
  description?: string;
}

export interface UpdateBudgetRequest {
  amount?: number;
  currency?: Currency;
  month?: number;
  year?: number;
}

export interface ExchangeRateResponse {
  success: boolean;
  base: string;
  date: string;
  rates: Record<string, number>;
}

