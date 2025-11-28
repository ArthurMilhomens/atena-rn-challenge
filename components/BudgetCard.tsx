import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Budget } from '@/types';
import { formatCurrency, CATEGORY_LABELS, MONTHS } from '@/utils/constants';

interface BudgetCardProps {
  budget: Budget;
  spentAmount?: number;
}

export function BudgetCard({ budget, spentAmount = 0 }: BudgetCardProps) {
  const remaining = budget.amount - spentAmount;
  const isExceeded = remaining < 0;
  const percentage = budget.amount > 0 ? (spentAmount / budget.amount) * 100 : 0;

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.category}>
            {CATEGORY_LABELS[budget.category]}
          </Text>
          <Text style={styles.amount}>
            {formatCurrency(budget.amount, budget.currency)}
          </Text>
        </View>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(percentage, 100)}%`,
                  backgroundColor: isExceeded ? '#EF4444' : '#10B981',
                },
              ]}
            />
          </View>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.month}>
            {MONTHS[budget.month - 1]} {budget.year}
          </Text>
          <View style={styles.amounts}>
            <Text style={styles.spent}>
              Spent: {formatCurrency(spentAmount, budget.currency)}
            </Text>
            <Text
              style={[styles.remaining, { color: isExceeded ? '#EF4444' : '#10B981' }]}
            >
              {isExceeded ? 'Exceeded' : 'Remaining'}:{' '}
              {formatCurrency(Math.abs(remaining), budget.currency)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  category: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    marginTop: 4,
  },
  month: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  amounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  spent: {
    fontSize: 12,
    color: '#6B7280',
  },
  remaining: {
    fontSize: 12,
    fontWeight: '600',
  },
});

