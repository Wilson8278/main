import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { StatItem } from '../../../types/home';

const StatCard = ({ item }: { item: StatItem }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{item.value}</Text>
      <Text style={styles.label} numberOfLines={1}>
        {item.label}
      </Text>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: c.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: c.border,
      paddingVertical: 16,
      paddingHorizontal: 8,
      alignItems: 'center',
    },
    value: {
      fontSize: 24,
      fontWeight: '800',
      color: c.primary,
      marginBottom: 4,
    },
    label: {
      fontSize: 12,
      color: c.textMuted,
      fontWeight: '500',
    },
  });

export default StatCard;
