import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFinance } from '@/contexts/FinanceContext';
import { formatCurrency, MONTHS, CATEGORY_LABELS } from '@/utils/constants';

export default function SummaryScreen() {
  const {
    monthlySummary,
    selectedMonth,
    selectedYear,
    setSelectedMonth,
    setSelectedYear,
    loading,
    error,
    refreshMonthlySummary,
  } = useFinance();

  const changeMonth = (delta: number) => {
    let newMonth = selectedMonth + delta;
    let newYear = selectedYear;

    if (newMonth < 1) {
      newMonth = 12;
      newYear -= 1;
    } else if (newMonth > 12) {
      newMonth = 1;
      newYear += 1;
    }

    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
  };

  if (error && !monthlySummary) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={refreshMonthlySummary}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refreshMonthlySummary} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Monthly Summary</Text>
        </View>

      {/* Month Selector */}
      <View style={styles.monthSelector}>
        <TouchableOpacity
          style={styles.monthButton}
          onPress={() => changeMonth(-1)}
        >
          <Text style={styles.monthButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.monthText}>
          {MONTHS[selectedMonth - 1]} {selectedYear}
        </Text>
        <TouchableOpacity
          style={styles.monthButton}
          onPress={() => changeMonth(1)}
        >
          <Text style={styles.monthButtonText}>›</Text>
        </TouchableOpacity>
      </View>

      {monthlySummary ? (
        <>
          {/* Summary Cards */}
          <View style={styles.summaryCards}>
            <View style={[styles.summaryCard, styles.incomeCard]}>
              <Text style={styles.summaryCardLabel}>Total Income</Text>
              <Text style={[styles.summaryCardAmount, styles.incomeAmount]}>
                {formatCurrency(monthlySummary.totalIncome, 'USD')}
              </Text>
            </View>

            <View style={[styles.summaryCard, styles.expenseCard]}>
              <Text style={styles.summaryCardLabel}>Total Expenses</Text>
              <Text style={[styles.summaryCardAmount, styles.expenseAmount]}>
                {formatCurrency(monthlySummary.totalExpenses, 'USD')}
              </Text>
            </View>
          </View>

          {/* Balance Card */}
          <View
            style={[
              styles.balanceCard,
              monthlySummary.balance < 0 && styles.balanceCardNegative,
            ]}
          >
            <Text style={styles.balanceLabel}>Balance</Text>
            <Text
              style={[
                styles.balanceAmount,
                monthlySummary.balance < 0 && styles.balanceAmountNegative,
              ]}
            >
              {formatCurrency(monthlySummary.balance, 'USD')}
            </Text>
          </View>

          {/* Category Budgets */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category Budgets</Text>
            {monthlySummary.categoryBudgets.length > 0 ? (
              monthlySummary.categoryBudgets.map((categoryBudget) => (
                <View
                  key={categoryBudget.category}
                  style={styles.categoryBudgetCard}
                >
                  <View style={styles.categoryBudgetHeader}>
                    <Text style={styles.categoryBudgetName}>
                      {CATEGORY_LABELS[categoryBudget.category]}
                    </Text>
                    {categoryBudget.isExceeded && (
                      <View style={styles.exceededBadge}>
                        <Text style={styles.exceededBadgeText}>Exceeded</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.categoryBudgetDetails}>
                    <View style={styles.categoryBudgetRow}>
                      <Text style={styles.categoryBudgetLabel}>Budget:</Text>
                      <Text style={styles.categoryBudgetValue}>
                        {formatCurrency(categoryBudget.budgetAmount, 'USD')}
                      </Text>
                    </View>
                    <View style={styles.categoryBudgetRow}>
                      <Text style={styles.categoryBudgetLabel}>Spent:</Text>
                      <Text style={styles.categoryBudgetValue}>
                        {formatCurrency(categoryBudget.spentAmount, 'USD')}
                      </Text>
                    </View>
                    <View style={styles.categoryBudgetRow}>
                      <Text style={styles.categoryBudgetLabel}>Remaining:</Text>
                      <Text
                        style={[
                          styles.categoryBudgetValue,
                          categoryBudget.isExceeded && styles.exceededAmount,
                        ]}
                      >
                        {formatCurrency(categoryBudget.remainingAmount, 'USD')}
                      </Text>
                    </View>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No budgets for this month</Text>
              </View>
            )}
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No data available</Text>
        </View>
      )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  monthSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
  },
  monthButton: {
    padding: 8,
    minWidth: 40,
    alignItems: 'center',
  },
  monthButtonText: {
    fontSize: 24,
    color: '#3B82F6',
    fontWeight: '600',
  },
  monthText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  summaryCards: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
  },
  summaryCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  incomeCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  expenseCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
  },
  summaryCardLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  summaryCardAmount: {
    fontSize: 24,
    fontWeight: '700',
  },
  incomeAmount: {
    color: '#10B981',
  },
  expenseAmount: {
    color: '#EF4444',
  },
  balanceCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#10B981',
  },
  balanceCardNegative: {
    backgroundColor: '#EF4444',
  },
  balanceLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
    opacity: 0.9,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  balanceAmountNegative: {
    color: '#FFFFFF',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  categoryBudgetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  categoryBudgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBudgetName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  exceededBadge: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  exceededBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
  categoryBudgetDetails: {
    gap: 8,
  },
  categoryBudgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBudgetLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  categoryBudgetValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  exceededAmount: {
    color: '#DC2626',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#DC2626',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

