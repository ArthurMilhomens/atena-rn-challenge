import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Transaction } from '@/types';
import { formatCurrency, formatDate, CATEGORY_LABELS } from '@/utils/constants';

interface TransactionCardProps {
  transaction: Transaction;
}

export function TransactionCard({
  transaction,
}: TransactionCardProps) {
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? '#10B981' : '#EF4444';

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.category}>
            {CATEGORY_LABELS[transaction.category]}
          </Text>
          <Text style={[styles.amount, { color: amountColor }]}>
            {isIncome ? '+' : '-'}
            {formatCurrency(transaction.amount, transaction.currency)}
          </Text>
        </View>
        
        {transaction.description && (
          <Text style={styles.description} numberOfLines={2}>
            {transaction.description}
          </Text>
        )}
        
        <View style={styles.footer}>
          <Text style={styles.date}>{formatDate(transaction.date)}</Text>
          <Text style={styles.usdAmount}>
            {formatCurrency(transaction.amountInUSD, 'USD')}
          </Text>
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
    marginBottom: 8,
  },
  category: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  usdAmount: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
});

