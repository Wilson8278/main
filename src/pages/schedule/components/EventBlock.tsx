import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getSessionColor, ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { ScheduleEvent } from '../../../types/schedule';

interface Props {
  event: ScheduleEvent;
  top: number;
  height: number;
  left: number;
  onPress?: (id: string) => void;
}

const EventBlock = ({ event, top, height, left, onPress }: Props) => {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const c = getSessionColor(isDark);

  return (
    <Pressable
      onPress={() => onPress?.(event.id)}
      style={[
        styles.block,
        {
          top,
          height,
          left,
          backgroundColor: c.bg,
          borderLeftColor: c.fg,
        },
      ]}
    >
      <Text style={[styles.subject, { color: c.fg }]} numberOfLines={1}>
        {event.subject}
      </Text>
      <Text style={styles.student} numberOfLines={1}>
        {event.student}
      </Text>
    </Pressable>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    block: {
      position: 'absolute',
      right: 8,
      borderRadius: 12,
      borderLeftWidth: 4,
      paddingHorizontal: 12,
      paddingVertical: 8,
      overflow: 'hidden',
    },
    subject: {
      fontSize: 14,
      fontWeight: '700',
    },
    student: {
      fontSize: 12.5,
      color: c.textMuted,
      marginTop: 2,
    },
  });

export default EventBlock;
