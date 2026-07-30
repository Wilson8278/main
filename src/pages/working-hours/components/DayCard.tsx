import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { DayAvailability } from '../../../types/workingHours';

interface Props {
  day: DayAvailability;
  onToggle: (enabled: boolean) => void;
  onAddRange: () => void;
  onRemoveRange: (index: number) => void;
  onEditRange: (index: number, field: 'start' | 'end') => void;
}

const DayCard = ({
  day,
  onToggle,
  onAddRange,
  onRemoveRange,
  onEditRange,
}: Props) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const canRemove = day.ranges.length > 1;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.day}>{t(`workingHours.days.${day.key}`)}</Text>
        <Switch
          value={day.enabled}
          onValueChange={onToggle}
          trackColor={{ false: colors.switchTrack, true: colors.primary }}
          thumbColor="#FFFFFF"
        />
      </View>

      {day.enabled ? (
        <>
          {day.ranges.map((range, i) => (
            <View key={i} style={styles.rangeRow}>
              <Pressable
                style={styles.timeField}
                onPress={() => onEditRange(i, 'start')}
              >
                <Text style={styles.timeText}>{range.start}</Text>
              </Pressable>
              <Text style={styles.dash}>–</Text>
              <Pressable
                style={styles.timeField}
                onPress={() => onEditRange(i, 'end')}
              >
                <Text style={styles.timeText}>{range.end}</Text>
              </Pressable>
              {canRemove && (
                <Pressable
                  style={styles.removeBtn}
                  onPress={() => onRemoveRange(i)}
                >
                  <MaterialDesignIcons
                    name="close"
                    size={18}
                    color={colors.danger}
                  />
                </Pressable>
              )}
            </View>
          ))}

          <Pressable style={styles.addBtn} onPress={onAddRange}>
            <Text style={styles.addText}>{t('workingHours.addRange')}</Text>
          </Pressable>
        </>
      ) : (
        <Text style={styles.unavailable}>{t('workingHours.unavailable')}</Text>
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
      justifyContent: 'space-between',
    },
    rangeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12,
    },
    day: {
      fontSize: 16,
      fontWeight: '700',
      color: c.text,
    },
    timeField: {
      flex: 1,
      backgroundColor: c.surfaceAlt,
      borderRadius: 12,
      paddingVertical: 12,
      alignItems: 'center',
    },
    timeText: {
      fontSize: 15,
      fontWeight: '600',
      color: c.text,
    },
    dash: {
      marginHorizontal: 10,
      fontSize: 16,
      color: c.textMuted,
    },
    removeBtn: {
      width: 30,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 6,
    },
    addBtn: {
      marginTop: 12,
      alignSelf: 'flex-start',
    },
    addText: {
      fontSize: 14,
      fontWeight: '700',
      color: c.primary,
    },
    unavailable: {
      marginTop: 12,
      fontSize: 14,
      color: c.textFaint,
      fontWeight: '500',
    },
  });

export default DayCard;
