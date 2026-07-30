import type React from 'react';
import type MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

export type MdiIconName = React.ComponentProps<typeof MaterialDesignIcons>['name'];

export interface MenuItem {
  title: string;
  icon: MdiIconName;
  subtitle?: string;
  iconColor?: string;
}

/** Menu entry as stored in mocks. `titleKey`/`subtitleKey` are i18n keys resolved
 *  at render; `subtitle` is a literal for data that must NOT be translated
 *  (e.g. a bank name + account number). */
export interface MenuItemDef {
  titleKey: string;
  subtitleKey?: string;
  subtitle?: string;
  icon: MdiIconName;
  iconColor?: string;
}

export interface ProfileUser {
  name: string;
  initials: string;
  rating: number;
  subjects: string[];
}
