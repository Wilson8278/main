import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { bookings } from '../../../mocks/booking';
import { BookingStatus } from '../../../types/booking';
import BookingCard from './BookingCard';

interface Props {
  status: BookingStatus;
  onApprove?: (id: string) => void;
  onDecline?: (id: string) => void;
}

const BookingList = ({ status, onApprove, onDecline }: Props) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const data = bookings.filter(b => b.status === status);

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <BookingCard
          item={item}
          onApprove={onApprove}
          onDecline={onDecline}
        />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
      ListEmptyComponent={
        <View style={styles.empty}>
          <MaterialDesignIcons
            name="calendar-blank-outline"
            size={40}
            color={colors.textFaint}
          />
          <Text style={styles.emptyText}>
            {t('bookings.empty', {
              status: t(`bookings.status.${status}`).toLowerCase(),
            })}
          </Text>
        </View>
      }
    />
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: 20,
      paddingTop: 18,
      paddingBottom: 24,
      flexGrow: 1,
    },
    empty: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 80,
    },
    emptyText: {
      marginTop: 12,
      fontSize: 14,
      color: c.textFaint,
      fontWeight: '500',
    },
  });

export default BookingList;
