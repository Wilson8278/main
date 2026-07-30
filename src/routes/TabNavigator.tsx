import React, { forwardRef } from 'react';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import {
  BottomTabBarButtonProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Home, Bookings, Schedule, Income, Profile } from '../pages';
import { ROUTE_NAMES } from './routeName';
import { useTheme } from '../hooks/useTheme';

const Tab = createBottomTabNavigator();

const CustomTabBarButton = forwardRef<any, BottomTabBarButtonProps>(
  (props, ref) => (
    <Pressable ref={ref} {...props} android_ripple={{ color: 'transparent' }} />
  ),
);

const renderTabBarButton = (props: any) => <CustomTabBarButton {...props} />;

const ICON_SIZE = 24;

const getTabBarIcon = (routeName: string, color: string) => {
  switch (routeName) {
    case ROUTE_NAMES.HOME:
      return (
        <MaterialDesignIcons name="home-outline" size={ICON_SIZE} color={color} />
      );
    case ROUTE_NAMES.BOOKINGS:
      return (
        <MaterialDesignIcons
          name="calendar-outline"
          size={ICON_SIZE}
          color={color}
        />
      );
    case ROUTE_NAMES.SCHEDULE:
      return (
        <MaterialDesignIcons
          name="clock-outline"
          size={ICON_SIZE}
          color={color}
        />
      );
    case ROUTE_NAMES.INCOME:
      return (
        <MaterialDesignIcons name="trending-up" size={ICON_SIZE} color={color} />
      );
    case ROUTE_NAMES.PROFILE:
      return (
        <MaterialDesignIcons
          name="account-outline"
          size={ICON_SIZE}
          color={color}
        />
      );
    default:
      return (
        <MaterialDesignIcons name="help-circle" size={ICON_SIZE} color={color} />
      );
  }
};

const TabNavigator = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      initialRouteName={ROUTE_NAMES.HOME}
      screenOptions={({ route }) => ({
        animation: 'none',
        tabBarButton: renderTabBarButton,
        tabBarIcon: ({ color }) => getTabBarIcon(route.name, color),
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarStyle: {
          height: 62 + insets.bottom,
          // Equal breathing room above the icon and below the label.
          paddingTop: 10,
          paddingBottom: insets.bottom + 10,
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
        },
        // Let each tab lay out as a column (icon on top, label below).
        tabBarItemStyle: {
          paddingVertical: 0,
        },
        // Small, tidy gap between the icon and its label.
        tabBarIconStyle: {
          marginBottom: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4,
          marginBottom: 0,
        },
      })}
    >
      <Tab.Screen
        name={ROUTE_NAMES.HOME}
        component={Home}
        options={{ tabBarLabel: t('tabs.home') }}
      />
      <Tab.Screen
        name={ROUTE_NAMES.BOOKINGS}
        component={Bookings}
        options={{ tabBarLabel: t('tabs.bookings') }}
      />
      <Tab.Screen
        name={ROUTE_NAMES.SCHEDULE}
        component={Schedule}
        options={{ tabBarLabel: t('tabs.schedule') }}
      />
      <Tab.Screen
        name={ROUTE_NAMES.INCOME}
        component={Income}
        options={{ tabBarLabel: t('tabs.income') }}
      />
      <Tab.Screen
        name={ROUTE_NAMES.PROFILE}
        component={Profile}
        options={{ tabBarLabel: t('tabs.profile') }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
