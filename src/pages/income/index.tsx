import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../constants/colors';
import { useTheme } from '../../hooks/useTheme';
import {
  earnings,
  incomeFilters,
  incomeStats,
  incomeSummary,
  transactions,
} from '../../mocks/income';
import { TxFilter } from '../../types/income';
import BalanceCard from './components/BalanceCard';
import IncomeStat from './components/IncomeStat';
import EarningsChart from './components/EarningsChart';
import FilterChips from './components/FilterChips';
import TransactionRow from './components/TransactionRow';

const Income = () => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [filter, setFilter] = useState<TxFilter>('All');

  const filtered = useMemo(() => {
    if (filter === 'Earnings') return transactions.filter(x => x.type === 'earning');
    if (filter === 'Payouts') return transactions.filter(x => x.type === 'payout');
    return transactions;
  }, [filter]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.screenTitle}>{t('income.title')}</Text>

        <BalanceCard summary={incomeSummary} onWithdraw={() => {}} />

        <View style={styles.stats}>
          {incomeStats.map((s, i) => (
            <IncomeStat key={i} item={s} />
          ))}
        </View>

        <View style={styles.section}>
          <EarningsChart data={earnings} />
        </View>

        <Text style={styles.sectionTitle}>{t('income.transactions')}</Text>
        <View style={styles.filterWrap}>
          <FilterChips
            items={incomeFilters}
            active={filter}
            onChange={setFilter}
            getLabel={f => t(`income.filter.${f}`)}
          />
        </View>

        <View style={styles.txList}>
          {filtered.map(tx => (
            <TransactionRow key={tx.id} item={tx} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: c.bg,
    },
    scroll: {
      paddingBottom: 28,
    },
    screenTitle: {
      fontSize: 24,
      fontWeight: '800',
      color: c.text,
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 16,
    },
    stats: {
      flexDirection: 'row',
      gap: 10,
      paddingHorizontal: 20,
      marginTop: 14,
    },
    section: {
      marginTop: 18,
    },
    sectionTitle: {
      fontSize: 17,
      fontWeight: '800',
      color: c.text,
      paddingHorizontal: 20,
      marginTop: 24,
      marginBottom: 12,
    },
    filterWrap: {
      paddingHorizontal: 20,
      marginBottom: 14,
    },
    txList: {
      paddingHorizontal: 20,
    },
  });

export default Income;
