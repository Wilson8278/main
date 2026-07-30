import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { ThemeColors } from '../../constants/colors';
import { useTheme } from '../../hooks/useTheme';
import { RootStackParamList } from '../../models/navigator';
import { ROUTE_NAMES } from '../../routes/routeName';
import { scheduleEvents, scheduleMonth, scheduleWeek } from '../../mocks/schedule';
import WeekStrip from './components/WeekStrip';
import DayTimeline from './components/DayTimeline';
import MonthCalendar from './components/MonthCalendar';
import AgendaCard from './components/AgendaCard';

type Mode = 'Week' | 'Month';

const Schedule = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const [mode, setMode] = useState<Mode>('Week');
  const [activeDate, setActiveDate] = useState(scheduleWeek[0].date);

  const eventDates = useMemo(
    () => new Set(scheduleEvents.map(e => e.date)),
    [],
  );

  const dayEvents = useMemo(
    () =>
      scheduleEvents
        .filter(e => e.date === activeDate)
        .sort((a, b) => a.start - b.start),
    [activeDate],
  );

  const activeDayKey = useMemo(() => {
    const d = scheduleWeek.find(w => w.date === activeDate);
    return d ? d.dow.toLowerCase() : 'mon';
  }, [activeDate]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>{t('schedule.title')}</Text>
        <View style={styles.headerRight}>
          <View style={styles.modeToggle}>
            {(['Week', 'Month'] as Mode[]).map(m => {
              const isActive = m === mode;
              return (
                <Pressable
                  key={m}
                  style={[styles.modeSeg, isActive && styles.modeSegActive]}
                  onPress={() => setMode(m)}
                >
                  <Text
                    style={[styles.modeText, isActive && styles.modeTextActive]}
                  >
                    {t(`schedule.${m.toLowerCase()}`)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable
            style={styles.iconBtn}
            onPress={() => navigation.navigate(ROUTE_NAMES.WORKING_HOURS)}
          >
            <MaterialDesignIcons
              name="white-balance-sunny"
              size={20}
              color={colors.text}
            />
          </Pressable>
        </View>
      </View>

      {mode === 'Week' ? (
        <>
          <WeekStrip
            days={scheduleWeek}
            activeDate={activeDate}
            eventDates={eventDates}
            onSelect={setActiveDate}
          />
          <View style={styles.divider} />
          <DayTimeline date={activeDate} dayKey={activeDayKey} />
        </>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.monthScroll}
        >
          <MonthCalendar
            month={scheduleMonth}
            selectedDate={activeDate}
            eventDates={eventDates}
            onSelect={setActiveDate}
          />
          <Text style={styles.agendaHeading}>
            {`${activeDate} ${scheduleMonth.monthName} ${scheduleMonth.year}`}
          </Text>
          <View style={styles.agendaList}>
            {dayEvents.length > 0 ? (
              dayEvents.map(e => <AgendaCard key={e.id} event={e} />)
            ) : (
              <Text style={styles.noSessions}>{t('schedule.noSessions')}</Text>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: c.bg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 14,
    },
    screenTitle: {
      fontSize: 24,
      fontWeight: '800',
      color: c.text,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    modeToggle: {
      flexDirection: 'row',
      backgroundColor: c.segTrack,
      borderRadius: 10,
      padding: 3,
    },
    modeSeg: {
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderRadius: 8,
    },
    modeSegActive: {
      backgroundColor: c.primary,
    },
    modeText: {
      fontSize: 13,
      fontWeight: '600',
      color: c.textMuted,
    },
    modeTextActive: {
      color: c.onPrimary,
      fontWeight: '700',
    },
    iconBtn: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: c.surfaceAlt,
      alignItems: 'center',
      justifyContent: 'center',
    },
    divider: {
      height: 1,
      backgroundColor: c.border,
      marginTop: 12,
    },
    monthScroll: {
      paddingTop: 8,
      paddingBottom: 24,
    },
    agendaHeading: {
      fontSize: 16,
      fontWeight: '800',
      color: c.text,
      paddingHorizontal: 20,
      marginTop: 20,
      marginBottom: 14,
    },
    agendaList: {
      paddingHorizontal: 20,
    },
    noSessions: {
      textAlign: 'center',
      color: c.textMuted,
      fontSize: 14,
      marginTop: 20,
    },
  });

export default Schedule;
