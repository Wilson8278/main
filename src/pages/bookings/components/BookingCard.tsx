import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { Booking } from '../../../types/booking';
import Avatar from '../../home/components/Avatar';
import { ModeChip, PriceChip, SubjectChip } from '../../home/components/Chip';

interface Props {
  item: Booking;
  onApprove?: (id: string) => void;
  onDecline?: (id: string) => void;
}

const statusColor = (c: ThemeColors, status: Booking['status']) => {
  switch (status) {
    case 'Pending':
      return { bg: c.badgeBg, fg: c.badgeFg };
    case 'Upcoming':
      return { bg: c.verifiedBg, fg: c.verified };
    default:
      return { bg: c.modeBg, fg: c.modeFg };
  }
};

const BookingCard = ({ item, onApprove, onDecline }: Props) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const status = statusColor(colors, item.status);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar
          initials={item.initials}
          size={40}
          bg={item.avatarBg}
          fg={item.avatarFg}
        />
        <View style={styles.headerText}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.datetime} numberOfLines={1}>
            {item.datetime}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <Text style={[styles.statusText, { color: status.fg }]}>
            {t(`bookings.status.${item.status}`)}
          </Text>
        </View>
      </View>

      <View style={styles.chips}>
        <SubjectChip subject={item.subject} />
        <ModeChip mode={item.mode} />
        <PriceChip price={item.price} />
      </View>

      {item.status === 'Pending' && (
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
      )}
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
      marginBottom: 14,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    headerText: {
      flex: 1,
      marginLeft: 10,
    },
    name: {
      fontSize: 15,
      fontWeight: '700',
      color: c.text,
    },
    datetime: {
      fontSize: 12.5,
      color: c.textMuted,
      marginTop: 2,
    },
    statusBadge: {
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4,
      marginLeft: 8,
    },
    statusText: {
      fontSize: 11.5,
      fontWeight: '700',
    },
    chips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 14,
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

export default BookingCard;
