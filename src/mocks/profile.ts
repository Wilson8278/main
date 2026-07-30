import { MenuItemDef, ProfileUser } from '../types/profile';

export const profileUser: ProfileUser = {
  name: 'Ahmad Syafiq',
  initials: 'AS',
  rating: 4.8,
  subjects: ['Mathematics', 'Physics', 'Chemistry'],
};

export const profileMenu: MenuItemDef[] = [
  {
    titleKey: 'profile.menu.mySubjects',
    subtitleKey: 'profile.menu.mySubjectsSub',
    icon: 'bookshelf',
    iconColor: '#4E8CF0',
  },
  {
    titleKey: 'profile.menu.requestNewSubject',
    subtitleKey: 'profile.menu.requestNewSubjectSub',
    icon: 'pencil-outline',
    iconColor: '#E9873A',
  },
  {
    titleKey: 'profile.menu.workingHours',
    subtitleKey: 'profile.menu.workingHoursSub',
    icon: 'clock-outline',
  },
  {
    titleKey: 'profile.menu.payoutSettings',
    subtitle: 'Maybank •••• 4821', // data, not translated
    icon: 'bank-outline',
  },
  {
    titleKey: 'profile.menu.statements',
    subtitleKey: 'profile.menu.statementsSub',
    icon: 'file-document-outline',
  },
  {
    titleKey: 'profile.menu.helpSupport',
    subtitleKey: 'profile.menu.helpSupportSub',
    icon: 'lifebuoy',
  },
];
