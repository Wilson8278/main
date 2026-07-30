import { PendingApproval, StatDef, UpcomingSession } from '../types/home';

export const homeUser = {
  name: 'Ahmad Syafiq',
  initials: 'AS',
};

export const homeStats: StatDef[] = [
  { value: 3, labelKey: 'home.stats.todaysSessions' },
  { value: 11, labelKey: 'home.stats.thisWeek' },
  { value: 3, labelKey: 'home.stats.pending' },
];

export const pendingApprovals: PendingApproval[] = [
  {
    id: 'p1',
    initials: 'AZ',
    name: 'Amirah Zulaikha',
    date: 'Thu, 24 Jul',
    subject: 'Mathematics',
    mode: 'Online',
    time: '4:00 PM – 5:30 PM',
  },
  {
    id: 'p2',
    initials: 'MT',
    name: 'Marcus Tan',
    date: 'Fri, 25 Jul',
    subject: 'Physics',
    mode: 'Home',
    time: '2:00 PM – 3:30 PM',
  },
  {
    id: 'p3',
    initials: 'NH',
    name: 'Nur Hakim',
    date: 'Sat, 26 Jul',
    subject: 'Chemistry',
    mode: 'Online',
    time: '10:00 AM – 11:30 AM',
  },
];

export const upcomingToday: UpcomingSession[] = [
  { id: 'u1', time: '11:00', meridiem: 'AM', name: 'Daniel Lim', subject: 'Add Maths' },
  { id: 'u2', time: '2:30', meridiem: 'PM', name: 'Nurul Atiqah', subject: 'English' },
  { id: 'u3', time: '5:00', meridiem: 'PM', name: 'Yong Wei Chen', subject: 'Biology' },
];
