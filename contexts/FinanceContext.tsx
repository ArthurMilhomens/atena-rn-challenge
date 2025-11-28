import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type {
  Transaction,
  Budget,
  MonthlySummary,
  CreateTransactionRequest,
  CreateBudgetRequest,
} from '@/types';
import { apiService } from '@/services/api';

interface FinanceContextType {
  // Transactions
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  addTransaction: (data: CreateTransactionRequest) => Promise<void>;
  updateTransaction: (id: string, data: Partial<CreateTransactionRequest>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  refreshTransactions: () => Promise<void>;

  // Budgets
  budgets: Budget[];
  addBudget: (data: CreateBudgetRequest) => Promise<void>;
  updateBudget: (id: string, data: Partial<CreateBudgetRequest>) => Promise<void>;
  deleteBudget: (id: string) => Promise<void>;
  refreshBudgets: () => Promise<void>;

  // Monthly Summary
  monthlySummary: MonthlySummary | null;
  selectedMonth: number;
  selectedYear: number;
  setSelectedMonth: (month: number) => void;
  setSelectedYear: (year: number) => void;
  refreshMonthlySummary: () => Promise<void>;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [monthlySummary, setMonthlySummary] = useState<MonthlySummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const currentDate = new Date();
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

  // Transactions
  const refreshTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getTransactions();
      setTransactions(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load transactions';
      setError(message);
      console.error('Error loading transactions:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Monthly Summary
  const refreshMonthlySummary = useCallback(async () => {
    try {
      setError(null);
      const summary = await apiService.getMonthlySummary(selectedMonth, selectedYear);
      setMonthlySummary(summary);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load monthly summary';
      setError(message);
      console.error('Error loading monthly summary:', err);
    }
  }, [selectedMonth, selectedYear]);

  const addTransaction = useCallback(async (data: CreateTransactionRequest) => {
    try {
      setLoading(true);
      setError(null);
      
      // Backend will handle currency conversion
      const newTransaction = await apiService.createTransaction(data);
      setTransactions((prev) => [...prev, newTransaction]);
      
      // Refresh monthly summary
      await refreshMonthlySummary();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create transaction';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [refreshMonthlySummary]);

  const updateTransaction = useCallback(
    async (id: string, data: Partial<CreateTransactionRequest>) => {
      try {
        setLoading(true);
        setError(null);
        
        // Backend will handle currency conversion if amount/currency changed
        const updated = await apiService.updateTransaction(id, data);
        setTransactions((prev) =>
          prev.map((t) => (t.id === id ? updated : t))
        );
        
        await refreshMonthlySummary();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update transaction';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [refreshMonthlySummary]
  );

  const deleteTransaction = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await apiService.deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
      await refreshMonthlySummary();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete transaction';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [refreshMonthlySummary]);

  // Budgets
  const refreshBudgets = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getBudgets();
      setBudgets(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load budgets';
      setError(message);
      console.error('Error loading budgets:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addBudget = useCallback(async (data: CreateBudgetRequest) => {
    try {
      setLoading(true);
      setError(null);
      const newBudget = await apiService.createBudget(data);
      setBudgets((prev) => [...prev, newBudget]);
      await refreshMonthlySummary();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create budget';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [refreshMonthlySummary]);

  const updateBudget = useCallback(
    async (id: string, data: Partial<CreateBudgetRequest>) => {
      try {
        setLoading(true);
        setError(null);
        const updated = await apiService.updateBudget(id, data);
        setBudgets((prev) => prev.map((b) => (b.id === id ? updated : b)));
        await refreshMonthlySummary();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update budget';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [refreshMonthlySummary]
  );

  const deleteBudget = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await apiService.deleteBudget(id);
      setBudgets((prev) => prev.filter((b) => b.id !== id));
      await refreshMonthlySummary();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete budget';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [refreshMonthlySummary]);

  // Load data on mount and when month/year changes
  useEffect(() => {
    refreshTransactions();
    refreshBudgets();
  }, []);

  useEffect(() => {
    refreshMonthlySummary();
  }, [selectedMonth, selectedYear, refreshMonthlySummary]);

  const value: FinanceContextType = {
    transactions,
    loading,
    error,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refreshTransactions,
    budgets,
    addBudget,
    updateBudget,
    deleteBudget,
    refreshBudgets,
    monthlySummary,
    selectedMonth,
    selectedYear,
    setSelectedMonth,
    setSelectedYear,
    refreshMonthlySummary,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}

