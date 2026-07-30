import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getSubjectColor } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';

export const SubjectChip = ({ subject }: { subject: string }) => {
  const { isDark } = useTheme();
  const c = getSubjectColor(subject, isDark);
  return (
    <View style={[styles.chip, { backgroundColor: c.bg }]}>
      <Text style={[styles.text, { color: c.fg }]}>{subject}</Text>
    </View>
  );
};

export const ModeChip = ({ mode }: { mode: string }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.chip, { backgroundColor: colors.modeBg }]}>
      <Text style={[styles.text, { color: colors.modeFg }]}>{mode}</Text>
    </View>
  );
};

export const PriceChip = ({ price }: { price: string }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.chip, { backgroundColor: colors.verifiedBg }]}>
      <Text style={[styles.text, { color: colors.verified }]}>{price}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
