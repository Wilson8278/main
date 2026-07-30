import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { ThemeColors } from '../../constants/colors';
import { useTheme } from '../../hooks/useTheme';
import { useWorkingHours } from '../../hooks/useWorkingHours';
import DayCard from './components/DayCard';
import TimePickerModal from './components/TimePickerModal';

interface Editing {
  key: string;
  index: number;
  field: 'start' | 'end';
}

const WorkingHours = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const { days, toggleDay, addRange, removeRange, updateRange } =
    useWorkingHours();
  const [editing, setEditing] = useState<Editing | null>(null);

  const editingValue = editing
    ? days.find(d => d.key === editing.key)?.ranges[editing.index]?.[
        editing.field
      ] ?? '09:00'
    : '09:00';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.headerRow}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialDesignIcons
            name="chevron-left"
            size={26}
            color={colors.text}
          />
        </Pressable>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{t('workingHours.title')}</Text>
          <Text style={styles.subtitle}>{t('workingHours.subtitle')}</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {days.map(day => (
          <DayCard
            key={day.key}
            day={day}
            onToggle={enabled => toggleDay(day.key, enabled)}
            onAddRange={() => addRange(day.key)}
            onRemoveRange={index => removeRange(day.key, index)}
            onEditRange={(index, field) =>
              setEditing({ key: day.key, index, field })
            }
          />
        ))}
      </ScrollView>

      <TimePickerModal
        visible={editing !== null}
        value={editingValue}
        onClose={() => setEditing(null)}
        onSelect={time => {
          if (editing) {
            updateRange(editing.key, editing.index, editing.field, time);
          }
        }}
      />
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: c.bg,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 8,
      paddingBottom: 16,
    },
    backBtn: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    titleBlock: {
      flex: 1,
      marginLeft: 12,
    },
    scroll: {
      paddingHorizontal: 20,
      paddingBottom: 32,
    },
    title: {
      fontSize: 24,
      fontWeight: '800',
      color: c.text,
    },
    subtitle: {
      fontSize: 14,
      color: c.textMuted,
      marginTop: 4,
    },
  });

export default WorkingHours;
