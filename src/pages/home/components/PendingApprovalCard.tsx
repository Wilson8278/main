import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { PendingApproval } from '../../../types/home';
import Avatar from './Avatar';
import { ModeChip, SubjectChip } from './Chip';

interface Props {
  item: PendingApproval;
  onApprove?: (id: string) => void;
  onDecline?: (id: string) => void;
}

const PendingApprovalCard = ({ item, onApprove, onDecline }: Props) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar initials={item.initials} size={40} />
        <View style={styles.headerText}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      </View>

      <View style={styles.chips}>
        <SubjectChip subject={item.subject} />
        <ModeChip mode={item.mode} />
      </View>

      <View style={styles.timeRow}>
        <MaterialDesignIcons
          name="clock-outline"
          size={15}
          color={colors.textMuted}
        />
        <Text style={styles.time}>{item.time}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [styles.approveBtn, pressed && styles.pressed]}
          onPress={() => onApprove?.(item.id)}
        >
          <Text style={styles.approveText}>{t('common.approve')}</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.declineBtn, pressed && styles.pressed]}
          onPress={() => onDecline?.(item.id)}
        >
          <Text style={styles.declineText}>{t('common.decline')}</Text>
        </Pressable>
      </View>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      width: 260,
      backgroundColor: c.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: c.border,
      padding: 16,
      marginRight: 12,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    headerText: {
      marginLeft: 10,
      flex: 1,
    },
    name: {
      fontSize: 15,
      fontWeight: '700',
      color: c.text,
    },
    date: {
      fontSize: 12,
      color: c.textMuted,
      marginTop: 2,
    },
    chips: {
      flexDirection: 'row',
      gap: 8,
      marginTop: 14,
    },
    timeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12,
    },
    time: {
      fontSize: 13,
      color: c.textMuted,
      marginLeft: 6,
      fontWeight: '500',
    },
    actions: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 16,
    },
    approveBtn: {
      flex: 1,
      backgroundColor: c.primary,
      borderRadius: 12,
      paddingVertical: 11,
      alignItems: 'center',
    },
    approveText: {
      color: c.onPrimary,
      fontWeight: '700',
      fontSize: 14,
    },
    declineBtn: {
      flex: 1,
      backgroundColor: c.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: c.border,
      paddingVertical: 11,
      alignItems: 'center',
    },
    declineText: {
      color: c.text,
      fontWeight: '700',
      fontSize: 14,
    },
    pressed: {
      opacity: 0.7,
    },
  });

export default PendingApprovalCard;
