import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { IncomeStatDef } from '../../../types/income';

const IncomeStat = ({ item }: { item: IncomeStatDef }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.card}>
      <Text
        style={[
          styles.value,
          { color: item.highlight ? colors.badgeFg : colors.text },
        ]}
        numberOfLines={1}
      >
        {item.value}
      </Text>
      <Text style={styles.label} numberOfLines={1}>
        {t(item.labelKey)}
      </Text>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: c.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: c.border,
      paddingVertical: 14,
      paddingHorizontal: 10,
      alignItems: 'center',
    },
    value: {
      fontSize: 16,
      fontWeight: '800',
      marginBottom: 4,
    },
    label: {
      fontSize: 11.5,
      color: c.textMuted,
      fontWeight: '500',
    },
  });

export default IncomeStat;
