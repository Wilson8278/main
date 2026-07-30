import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../constants/colors';
import { useTheme } from '../../hooks/useTheme';
import {
  homeStats,
  homeUser,
  pendingApprovals,
  upcomingToday,
} from '../../mocks/home';
import Avatar from './components/Avatar';
import StatCard from './components/StatCard';
import PendingApprovalCard from './components/PendingApprovalCard';
import UpcomingItem from './components/UpcomingItem';

const greetingKey = () => {
  const h = new Date().getHours();
  if (h < 12) return 'home.greetingMorning';
  if (h < 18) return 'home.greetingAfternoon';
  return 'home.greetingEvening';
};

const Home = () => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Greeting header */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>{t(greetingKey())},</Text>
            <Text style={styles.name}>
              {homeUser.name} <Text style={styles.wave}>👋</Text>
            </Text>
          </View>
          <Avatar initials={homeUser.initials} size={46} badge="online" />
        </View>

        {/* Stats */}
        <View style={styles.stats}>
          {homeStats.map((s, i) => (
            <StatCard key={i} item={{ value: s.value, label: t(s.labelKey) }} />
          ))}
        </View>

        {/* Pending approval */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('home.pendingApproval')}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {t('home.newCount', { count: pendingApprovals.length })}
            </Text>
          </View>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pendingRow}
        >
          {pendingApprovals.map(p => (
            <PendingApprovalCard key={p.id} item={p} />
          ))}
        </ScrollView>

        {/* Upcoming today */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('home.upcomingToday')}</Text>
        </View>
        <View style={styles.upcoming}>
          {upcomingToday.map(u => (
            <UpcomingItem key={u.id} item={u} />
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
      paddingBottom: 24,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 8,
    },
    headerText: {
      flex: 1,
    },
    greeting: {
      fontSize: 14,
      color: c.textMuted,
    },
    name: {
      fontSize: 22,
      fontWeight: '800',
      color: c.text,
      marginTop: 2,
    },
    wave: {
      fontSize: 20,
    },
    stats: {
      flexDirection: 'row',
      gap: 10,
      paddingHorizontal: 20,
      marginTop: 12,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      marginTop: 24,
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 17,
      fontWeight: '800',
      color: c.text,
    },
    badge: {
      backgroundColor: c.badgeBg,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 3,
    },
    badgeText: {
      fontSize: 12,
      fontWeight: '700',
      color: c.badgeFg,
    },
    pendingRow: {
      paddingHorizontal: 20,
      paddingRight: 8,
    },
    upcoming: {
      paddingHorizontal: 20,
    },
  });

export default Home;
