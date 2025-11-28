import type { Category, Currency } from '@/types';

export const CATEGORIES: Category[] = [
  'food',
  'salary',
  'entertainment',
  'transport',
  'housing',
  'health',
  'education',
  'shopping',
  'other',
];

export const CURRENCIES: Currency[] = ['USD', 'EUR', 'BRL', 'GBP', 'JPY'];

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const CATEGORY_LABELS: Record<Category, string> = {
  food: 'Food',
  salary: 'Salary',
  entertainment: 'Entertainment',
  transport: 'Transport',
  housing: 'Housing',
  health: 'Health',
  education: 'Education',
  shopping: 'Shopping',
  other: 'Other',
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  BRL: 'R$',
  GBP: '£',
  JPY: '¥',
};

export function formatCurrency(amount: number, currency: Currency = 'USD'): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  return `${symbol}${amount.toFixed(2)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

