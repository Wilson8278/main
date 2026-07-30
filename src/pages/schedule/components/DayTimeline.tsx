import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { useWorkingHours } from '../../../hooks/useWorkingHours';
import { scheduleEvents } from '../../../mocks/schedule';
import { parseHM } from '../../../mocks/workingHours';
import EventBlock from './EventBlock';

const HOUR_H = 64;
const GUTTER = 58;
const TOP_PAD = 12;
// Timeline always spans 8 AM – 10 PM.
const DAY_START = 8;
const DAY_END = 22;

const formatHour = (h: number) => {
  const am = h < 12 || h === 24;
  const base = h % 12 === 0 ? 12 : h % 12;
  return `${base} ${am ? 'AM' : 'PM'}`;
};

const DayTimeline = ({ date, dayKey }: { date: number; dayKey: string }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { getDay } = useWorkingHours();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const events = scheduleEvents.filter(e => e.date === date);
  const day = getDay(dayKey);
  const ranges =
    day?.enabled && day.ranges.length
      ? [...day.ranges].sort((a, b) => parseHM(a.start) - parseHM(b.start))
      : [];

  // Fixed timeline span: 8 AM – 10 PM.
  const minH = DAY_START;
  const maxH = DAY_END;
  const hours = Array.from({ length: maxH - minH + 1 }, (_, i) => minH + i);
  const height = (maxH - minH) * HOUR_H;
  const yFor = (h: number) => TOP_PAD + (h - minH) * HOUR_H;

  // "Break" bands sit between consecutive available ranges.
  const breaks = ranges
    .slice(0, -1)
    .map((r, i) => ({ start: parseHM(r.end), end: parseHM(ranges[i + 1].start) }))
    .filter(b => b.end > b.start);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <View style={{ height }}>
        {/* Hour grid */}
        {hours.map((h, i) => (
          <React.Fragment key={h}>
            <Text style={[styles.hourLabel, { top: TOP_PAD + i * HOUR_H - 7 }]}>
              {formatHour(h)}
            </Text>
            <View style={[styles.line, { top: TOP_PAD + i * HOUR_H }]} />
          </React.Fragment>
        ))}

        {/* Available windows (from Working hours) */}
        {ranges.map((r, i) => {
          const top = yFor(parseHM(r.start));
          const h = (parseHM(r.end) - parseHM(r.start)) * HOUR_H;
          return (
            <View
              key={`avail-${i}`}
              style={[
                styles.available,
                { top, height: h, backgroundColor: `${colors.primary}1F` },
              ]}
            />
          );
        })}

        {/* Break bands between ranges */}
        {breaks.map((b, i) => {
          const top = yFor(b.start);
          const h = (b.end - b.start) * HOUR_H;
          return (
            <View
              key={`break-${i}`}
              style={[
                styles.break,
                { top, height: h, backgroundColor: `${colors.textFaint}14` },
              ]}
            >
              <Text style={styles.breakText}>{t('schedule.break')}</Text>
            </View>
          );
        })}

        {/* Sessions on top */}
        {events.map(event => (
          <EventBlock
            key={event.id}
            event={event}
            top={yFor(event.start)}
            height={(event.end - event.start) * HOUR_H - 6}
            left={GUTTER}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    content: {
      paddingBottom: 24,
    },
    hourLabel: {
      position: 'absolute',
      left: 16,
      width: GUTTER,
      fontSize: 12,
      color: c.textFaint,
    },
    line: {
      position: 'absolute',
      left: GUTTER,
      right: 0,
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.border,
    },
    available: {
      position: 'absolute',
      left: GUTTER,
      right: 8,
      borderRadius: 10,
    },
    break: {
      position: 'absolute',
      left: GUTTER,
      right: 8,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    breakText: {
      fontSize: 11,
      fontWeight: '600',
      color: c.textFaint,
      letterSpacing: 0.5,
    },
  });

export default DayTimeline;
