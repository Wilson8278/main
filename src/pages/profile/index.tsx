import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../constants/colors';
import { useTheme } from '../../hooks/useTheme';
import { profileMenu } from '../../mocks/profile';
import MenuRow from './components/MenuRow';
import ProfileHeader from './components/ProfileHeader';

const Profile = () => {
  const insets = useSafeAreaInsets();
  const { colors, isDark, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.screenTitle}>{t('profile.title')}</Text>

        <ProfileHeader onEdit={() => {}} />

        {/* Appearance — theme toggle */}
        <View style={styles.card}>
          <MenuRow
            item={{
              title: t('profile.appearance'),
              icon: isDark ? 'weather-night' : 'white-balance-sunny',
              subtitle: colors.themeName,
              iconColor: isDark ? colors.primary : '#F0A020',
            }}
            right={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.switchTrack, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            }
          />
        </View>

        {/* Menu */}
        <View style={styles.card}>
          {profileMenu.map((def, i) => (
            <React.Fragment key={def.titleKey}>
              {i > 0 && <View style={styles.divider} />}
              <MenuRow
                item={{
                  title: t(def.titleKey),
                  subtitle:
                    def.subtitle ??
                    (def.subtitleKey ? t(def.subtitleKey) : undefined),
                  icon: def.icon,
                  iconColor: def.iconColor,
                }}
                onPress={() => {}}
              />
            </React.Fragment>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: c.bg,
    },
    scroll: {
      paddingBottom: 32,
    },
    screenTitle: {
      fontSize: 24,
      fontWeight: '800',
      color: c.text,
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 16,
    },
    card: {
      backgroundColor: c.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: c.border,
      marginHorizontal: 18,
      marginTop: 16,
      overflow: 'hidden',
    },
    divider: {
      height: 1,
      backgroundColor: c.border,
      marginLeft: 66,
    },
  });

export default Profile;
