import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';

interface Props<T extends string> {
  items: readonly T[];
  active: T;
  onChange: (item: T) => void;
  getLabel?: (item: T) => string;
}

function FilterChips<T extends string>({
  items,
  active,
  onChange,
  getLabel,
}: Props<T>) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.row}>
      {items.map(item => {
        const isActive = item === active;
        return (
          <Pressable
            key={item}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onChange(item)}
          >
            <Text style={[styles.text, isActive && styles.textActive]}>
              {getLabel ? getLabel(item) : item}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 8,
    },
    chip: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 10,
      backgroundColor: c.surfaceAlt,
    },
    chipActive: {
      backgroundColor: c.primary,
    },
    text: {
      fontSize: 13,
      fontWeight: '600',
      color: c.textMuted,
    },
    textActive: {
      color: c.onPrimary,
      fontWeight: '700',
    },
  });

export default FilterChips;
