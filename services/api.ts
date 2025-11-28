import type {
  Budget,
  CreateBudgetRequest,
  MonthlySummary,
  Transaction,
  UpdateBudgetRequest,
  UpdateTransactionRequest
} from '@/types';


const getApiBaseUrl = () => {
    const apiHost = process.env.EXPO_PUBLIC_API_HOST;
    
    return `http://${apiHost}:3000/api`;
};

const API_BASE_URL = getApiBaseUrl();

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({
          message: `HTTP error! status: ${response.status}`,
        }));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        // Provide more helpful error messages
        if (error.message.includes('Network request failed') || error.message.includes('Failed to fetch')) {
          throw new Error(`Cannot connect to API at ${url}. Make sure the API is running on http://${process.env.EXPO_PUBLIC_API_HOST}:3000`);
        }
        throw error;
      }
      throw new Error('Network error occurred');
    }
  }

  async updateTransaction(
    id: string,
    data: UpdateTransactionRequest
  ): Promise<Transaction> {
    return this.request<Transaction>(`/api/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteTransaction(id: string): Promise<void> {
    return this.request<void>(`/api/transactions/${id}`, {
      method: 'DELETE',
    });
  }

  // Budgets
  async getBudgets(): Promise<Budget[]> {
    return this.request<Budget[]>('/api/budgets');
  }

  async getBudget(id: string): Promise<Budget> {
    return this.request<Budget>(`/api/budgets/${id}`);
  }

  async getBudgetsByMonth(month: number, year: number): Promise<Budget[]> {
    return this.request<Budget[]>(`/api/budgets?month=${month}&year=${year}`);
  }

  async createBudget(data: CreateBudgetRequest): Promise<Budget> {
    return this.request<Budget>('/api/budgets', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateBudget(id: string, data: UpdateBudgetRequest): Promise<Budget> {
    return this.request<Budget>(`/api/budgets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteBudget(id: string): Promise<void> {
    return this.request<void>(`/api/budgets/${id}`, {
      method: 'DELETE',
    });
  }

  // Monthly Summary
  async getMonthlySummary(month: number, year: number): Promise<MonthlySummary> {
    return this.request<MonthlySummary>(
      `/api/summary?month=${month}&year=${year}`
    );
  }
}

export const apiService = new ApiService();

