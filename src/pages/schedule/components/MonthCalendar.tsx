import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { ScheduleMonth } from '../../../types/schedule';

const WEEK_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

interface Props {
  month: ScheduleMonth;
  selectedDate: number;
  eventDates: Set<number>;
  onSelect: (date: number) => void;
}

const MonthCalendar = ({ month, selectedDate, eventDates, onSelect }: Props) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  // Flat list of cells: leading blanks + 1..days, padded to full weeks.
  const cells: (number | null)[] = [
    ...Array(month.firstWeekday).fill(null),
    ...Array.from({ length: month.days }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  return (
    <View style={styles.container}>
      <View style={styles.weekHeader}>
        {WEEK_LABELS.map((w, i) => (
          <Text key={i} style={styles.weekLabel}>
            {w}
          </Text>
        ))}
      </View>

      {weeks.map((week, wi) => (
        <View key={wi} style={styles.week}>
          {week.map((date, di) => {
            if (date === null) {
              return <View key={di} style={styles.cell} />;
            }
            const isActive = date === selectedDate;
            const hasEvent = eventDates.has(date);
            return (
              <Pressable
                key={di}
                style={styles.cell}
                onPress={() => onSelect(date)}
              >
                <View style={[styles.pill, isActive && styles.pillActive]}>
                  <Text style={[styles.date, isActive && styles.dateActive]}>
                    {date}
                  </Text>
                </View>
                <View
                  style={[
                    styles.dot,
                    {
                      backgroundColor:
                        hasEvent && !isActive ? colors.primary : 'transparent',
                    },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 16,
    },
    weekHeader: {
      flexDirection: 'row',
      marginBottom: 6,
    },
    weekLabel: {
      flex: 1,
      textAlign: 'center',
      fontSize: 12,
      fontWeight: '600',
      color: c.textFaint,
    },
    week: {
      flexDirection: 'row',
    },
    cell: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 4,
    },
    pill: {
      width: 34,
      height: 34,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pillActive: {
      backgroundColor: c.primary,
    },
    date: {
      fontSize: 15,
      fontWeight: '600',
      color: c.text,
    },
    dateActive: {
      color: c.onPrimary,
      fontWeight: '700',
    },
    dot: {
      width: 5,
      height: 5,
      borderRadius: 2.5,
      marginTop: 2,
    },
  });

export default MonthCalendar;
