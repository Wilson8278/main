import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { Transaction } from '../../../types/income';

const TransactionRow = ({ item }: { item: Transaction }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const isEarning = item.type === 'earning';
  const iconColor = isEarning ? colors.verified : colors.textMuted;

  return (
    <View style={styles.row}>
      <View style={[styles.iconWrap, { backgroundColor: colors.surfaceAlt }]}>
        <MaterialDesignIcons name={item.icon} size={20} color={iconColor} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.subject ? `${item.name} · ${item.subject}` : item.name}
        </Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <Text
        style={[
          styles.amount,
          { color: isEarning ? colors.verified : colors.text },
        ]}
      >
        {item.amount}
      </Text>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: c.border,
      paddingVertical: 12,
      paddingHorizontal: 12,
      marginBottom: 10,
    },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    info: {
      flex: 1,
    },
    name: {
      fontSize: 14.5,
      fontWeight: '700',
      color: c.text,
    },
    date: {
      fontSize: 12,
      color: c.textMuted,
      marginTop: 2,
    },
    amount: {
      fontSize: 15,
      fontWeight: '800',
      marginLeft: 8,
    },
  });

export default TransactionRow;
