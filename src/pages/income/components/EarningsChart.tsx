import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { EarningPoint } from '../../../types/income';

const CHART_H = 130;

const EarningsChart = ({ data }: { data: EarningPoint[] }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const max = Math.max(...data.map(d => d.value), 1);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{t('income.earnings6m')}</Text>
      <View style={styles.chart}>
        {data.map(d => (
          <View key={d.month} style={styles.col}>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.bar,
                  { height: Math.max(6, (d.value / max) * CHART_H) },
                ]}
              />
            </View>
            <Text style={styles.label}>{d.month}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: c.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: c.border,
      padding: 16,
      marginHorizontal: 20,
    },
    title: {
      fontSize: 15,
      fontWeight: '700',
      color: c.text,
      marginBottom: 16,
    },
    chart: {
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    col: {
      flex: 1,
      alignItems: 'center',
    },
    barTrack: {
      height: CHART_H,
      justifyContent: 'flex-end',
    },
    bar: {
      width: 22,
      borderRadius: 6,
      backgroundColor: c.primary,
    },
    label: {
      fontSize: 11.5,
      color: c.textMuted,
      marginTop: 8,
    },
  });

export default EarningsChart;
