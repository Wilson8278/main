import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { profileUser } from '../../../mocks/profile';
import Avatar from '../../home/components/Avatar';
import { SubjectChip } from '../../home/components/Chip';
import type { MdiIconName } from '../../../types/profile';

const Stars = ({ rating, color }: { rating: number; color: string }) => (
  <View style={{ flexDirection: 'row' }}>
    {[0, 1, 2, 3, 4].map(i => {
      let name: MdiIconName = 'star-outline';
      if (rating >= i + 1) name = 'star';
      else if (rating >= i + 0.5) name = 'star-half-full';
      return (
        <MaterialDesignIcons key={i} name={name} size={16} color={color} />
      );
    })}
  </View>
);

const ProfileHeader = ({ onEdit }: { onEdit?: () => void }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Avatar initials={profileUser.initials} size={64} badge="check" />

        <View style={styles.info}>
          <Text style={styles.name}>{profileUser.name}</Text>
          <View style={styles.verifiedPill}>
            <Text style={styles.verifiedText}>{t('profile.verifiedTutor')}</Text>
          </View>
          <View style={styles.ratingRow}>
            <Stars rating={profileUser.rating} color={colors.primary} />
            <Text style={styles.ratingText}>
              {profileUser.rating.toFixed(1)}
            </Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [styles.editBtn, pressed && styles.pressed]}
          onPress={onEdit}
        >
          <Text style={styles.editText}>{t('profile.edit')}</Text>
        </Pressable>
      </View>

      <View style={styles.divider} />

      <View style={styles.subjects}>
        {profileUser.subjects.map(s => (
          <SubjectChip key={s} subject={s} />
        ))}
      </View>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: c.surface,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: c.border,
      padding: 18,
      marginHorizontal: 18,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    info: {
      flex: 1,
      marginLeft: 14,
    },
    name: {
      fontSize: 18,
      fontWeight: '800',
      color: c.text,
    },
    verifiedPill: {
      alignSelf: 'flex-start',
      backgroundColor: c.verifiedBg,
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 3,
      marginTop: 6,
    },
    verifiedText: {
      fontSize: 11.5,
      fontWeight: '700',
      color: c.verified,
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    ratingText: {
      fontSize: 13,
      fontWeight: '700',
      color: c.text,
      marginLeft: 6,
    },
    editBtn: {
      backgroundColor: c.surfaceAlt,
      borderRadius: 10,
      paddingHorizontal: 14,
      paddingVertical: 7,
    },
    editText: {
      fontSize: 13,
      fontWeight: '600',
      color: c.text,
    },
    pressed: {
      opacity: 0.7,
    },
    divider: {
      height: 1,
      backgroundColor: c.border,
      marginVertical: 16,
    },
    subjects: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
  });

export default ProfileHeader;
