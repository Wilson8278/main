import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getSessionColor, ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { formatTime } from '../../../mocks/schedule';
import { ScheduleEvent } from '../../../types/schedule';

const AgendaCard = ({
  event,
  onPress,
}: {
  event: ScheduleEvent;
  onPress?: (id: string) => void;
}) => {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const c = getSessionColor(isDark);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { borderLeftColor: c.fg },
        pressed && styles.pressed,
      ]}
      onPress={() => onPress?.(event.id)}
    >
      <Text style={styles.student} numberOfLines={1}>
        {event.student}
      </Text>
      <Text style={styles.detail} numberOfLines={1}>
        {event.subject} · {formatTime(event.start)} – {formatTime(event.end)}
      </Text>
    </Pressable>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: c.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: c.border,
      borderLeftWidth: 4,
      paddingVertical: 14,
      paddingHorizontal: 14,
      marginBottom: 12,
    },
    student: {
      fontSize: 15,
      fontWeight: '700',
      color: c.text,
    },
    detail: {
      fontSize: 13,
      color: c.textMuted,
      marginTop: 3,
    },
    pressed: {
      opacity: 0.7,
    },
  });

export default AgendaCard;
