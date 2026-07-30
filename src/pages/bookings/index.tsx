import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../constants/colors';
import { useTheme } from '../../hooks/useTheme';
import { bookingTabs } from '../../mocks/booking';
import { BookingStatus } from '../../types/booking';
import SegmentedTabs from './components/SegmentedTabs';
import PendingRoute from './components/PendingRoute';
import UpcomingRoute from './components/UpcomingRoute';
import PastRoute from './components/PastRoute';

const Bookings = () => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [tab, setTab] = useState<BookingStatus>('Pending');

  const renderRoute = () => {
    switch (tab) {
      case 'Upcoming':
        return <UpcomingRoute />;
      case 'Past':
        return <PastRoute />;
      default:
        return <PendingRoute />;
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.screenTitle}>{t('bookings.title')}</Text>

      <View style={styles.tabsWrap}>
        <SegmentedTabs
          tabs={bookingTabs}
          active={tab}
          onChange={setTab}
          getLabel={tabName => t(`bookings.status.${tabName}`)}
        />
      </View>

      <View style={styles.body}>{renderRoute()}</View>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: c.bg,
    },
    screenTitle: {
      fontSize: 24,
      fontWeight: '800',
      color: c.text,
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 16,
    },
    tabsWrap: {
      paddingHorizontal: 20,
    },
    body: {
      flex: 1,
    },
  });

export default Bookings;
