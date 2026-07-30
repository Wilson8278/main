import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { ScheduleDay } from '../../../types/schedule';

interface Props {
  days: ScheduleDay[];
  activeDate: number;
  eventDates: Set<number>;
  onSelect: (date: number) => void;
}

const WeekStrip = ({ days, activeDate, eventDates, onSelect }: Props) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.row}>
      {days.map(day => {
        const isActive = day.date === activeDate;
        const hasEvent = eventDates.has(day.date);
        return (
          <Pressable
            key={day.date}
            style={[styles.cell, isActive && styles.cellActive]}
            onPress={() => onSelect(day.date)}
          >
            <Text style={[styles.dow, isActive && styles.textActive]}>
              {day.dow.toUpperCase()}
            </Text>
            <Text style={[styles.date, isActive && styles.textActive]}>
              {day.date}
            </Text>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: hasEvent
                    ? isActive
                      ? colors.onPrimary
                      : colors.primary
                    : 'transparent',
                },
              ]}
            />
          </Pressable>
        );
      })}
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      gap: 6,
    },
    cell: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 10,
      borderRadius: 14,
    },
    cellActive: {
      backgroundColor: c.primary,
    },
    dow: {
      fontSize: 11,
      fontWeight: '600',
      color: c.textFaint,
      marginBottom: 4,
    },
    date: {
      fontSize: 16,
      fontWeight: '700',
      color: c.text,
    },
    textActive: {
      color: c.onPrimary,
    },
    dot: {
      width: 5,
      height: 5,
      borderRadius: 2.5,
      marginTop: 5,
    },
  });

export default WeekStrip;
