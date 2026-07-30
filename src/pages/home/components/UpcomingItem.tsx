import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { UpcomingSession } from '../../../types/home';
import { SubjectChip } from './Chip';

const UpcomingItem = ({
  item,
  onPress,
}: {
  item: UpcomingSession;
  onPress?: (id: string) => void;
}) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={() => onPress?.(item.id)}
    >
      <View style={styles.timeCol}>
        <Text style={styles.time}>{item.time}</Text>
        <Text style={styles.meridiem}>{item.meridiem}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.chipWrap}>
          <SubjectChip subject={item.subject} />
        </View>
      </View>

      <MaterialDesignIcons
        name="chevron-right"
        size={22}
        color={colors.textFaint}
      />
    </Pressable>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: c.border,
      paddingVertical: 14,
      paddingHorizontal: 14,
      marginBottom: 10,
    },
    timeCol: {
      width: 56,
      alignItems: 'flex-start',
    },
    time: {
      fontSize: 15,
      fontWeight: '700',
      color: c.text,
    },
    meridiem: {
      fontSize: 11,
      color: c.textFaint,
      fontWeight: '600',
      marginTop: 1,
    },
    info: {
      flex: 1,
      marginLeft: 6,
    },
    name: {
      fontSize: 15,
      fontWeight: '700',
      color: c.text,
      marginBottom: 6,
    },
    chipWrap: {
      flexDirection: 'row',
    },
    pressed: {
      opacity: 0.7,
    },
  });

export default UpcomingItem;
