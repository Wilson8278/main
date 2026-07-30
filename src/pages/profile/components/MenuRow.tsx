import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { MenuItem } from '../../../types/profile';

interface Props {
  item: MenuItem;
  onPress?: () => void;
  /** Optional control rendered on the right (e.g. a Switch). Defaults to a chevron. */
  right?: React.ReactNode;
}

const MenuRow = ({ item, onPress, right }: Props) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && !right && styles.pressed]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.iconWrap}>
        <MaterialDesignIcons
          name={item.icon}
          size={20}
          color={item.iconColor ?? colors.text}
        />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{item.title}</Text>
        {item.subtitle ? (
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        ) : null}
      </View>
      {right ?? (
        <MaterialDesignIcons
          name="chevron-right"
          size={22}
          color={colors.textFaint}
        />
      )}
    </Pressable>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 13,
      paddingHorizontal: 14,
    },
    pressed: {
      backgroundColor: c.surfaceAlt,
    },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: 11,
      backgroundColor: c.surfaceAlt,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    textWrap: {
      flex: 1,
    },
    title: {
      fontSize: 15,
      fontWeight: '600',
      color: c.text,
    },
    subtitle: {
      fontSize: 12.5,
      color: c.textMuted,
      marginTop: 2,
    },
  });

export default MenuRow;
