import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';

interface Props<T extends string> {
  tabs: readonly T[];
  active: T;
  onChange: (tab: T) => void;
  /** Maps a tab value to its display label (e.g. via i18n). Defaults to the value. */
  getLabel?: (tab: T) => string;
}

function SegmentedTabs<T extends string>({
  tabs,
  active,
  onChange,
  getLabel,
}: Props<T>) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.track}>
      {tabs.map(tab => {
        const isActive = tab === active;
        return (
          <Pressable
            key={tab}
            style={[styles.segment, isActive && styles.segmentActive]}
            onPress={() => onChange(tab)}
          >
            <Text
              style={[styles.label, isActive ? styles.labelActive : null]}
            >
              {getLabel ? getLabel(tab) : tab}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    track: {
      flexDirection: 'row',
      backgroundColor: c.segTrack,
      borderRadius: 14,
      padding: 4,
    },
    segment: {
      flex: 1,
      paddingVertical: 9,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    segmentActive: {
      backgroundColor: c.segActive,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 1 },
      elevation: 2,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: c.textMuted,
    },
    labelActive: {
      color: c.text,
      fontWeight: '700',
    },
  });

export default SegmentedTabs;
