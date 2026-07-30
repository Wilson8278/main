import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useTheme } from '../../../hooks/useTheme';

interface Props {
  initials: string;
  size?: number;
  badge?: 'online' | 'check';
  bg?: string;
  fg?: string;
}

const Avatar = ({ initials, size = 44, badge, bg, fg }: Props) => {
  const { colors } = useTheme();
  const badgeSize = Math.max(14, size * 0.32);

  return (
    <View style={{ width: size, height: size }}>
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: bg ?? colors.avatarBg,
          },
        ]}
      >
        <Text
          style={[
            styles.initials,
            { fontSize: size * 0.36, color: fg ?? colors.onAvatar },
          ]}
        >
          {initials}
        </Text>
      </View>

      {badge === 'online' && (
        <View
          style={[
            styles.dot,
            { backgroundColor: colors.online, borderColor: colors.surface },
          ]}
        />
      )}

      {badge === 'check' && (
        <View
          style={[
            styles.badge,
            {
              width: badgeSize,
              height: badgeSize,
              borderRadius: badgeSize / 2,
              backgroundColor: colors.verified,
              borderColor: colors.surface,
            },
          ]}
        >
          <MaterialDesignIcons
            name="check"
            size={badgeSize * 0.7}
            color="#FFFFFF"
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '700',
  },
  dot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  badge: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
});

export default Avatar;
