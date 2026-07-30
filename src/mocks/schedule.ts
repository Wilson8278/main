import { ScheduleDay, ScheduleEvent, ScheduleMonth } from '../types/schedule';

export const scheduleWeek: ScheduleDay[] = [
  { dow: 'Mon', date: 21 },
  { dow: 'Tue', date: 22 },
  { dow: 'Wed', date: 23 },
  { dow: 'Thu', date: 24 },
  { dow: 'Fri', date: 25 },
  { dow: 'Sat', date: 26 },
  { dow: 'Sun', date: 27 },
];

export const scheduleMonth: ScheduleMonth = {
  monthName: 'July',
  year: 2025,
  firstWeekday: 1,
  days: 31,
};

export const scheduleEvents: ScheduleEvent[] = [
  { id: 'e1', date: 21, subject: 'Add Maths', student: 'Daniel Lim', start: 11, end: 12 },
  { id: 'e2', date: 21, subject: 'English', student: 'Nurul Atiqah', start: 14.5, end: 15.5 },
  { id: 'e3', date: 23, subject: 'Physics', student: 'Marcus Tan', start: 14, end: 15.5 },
  { id: 'e4', date: 24, subject: 'Biology', student: 'Yong Wei Chen', start: 10, end: 11 },
  { id: 'e5', date: 25, subject: 'Chemistry', student: 'Farah Iman', start: 16, end: 17 },
  { id: 'e6', date: 26, subject: 'Physics', student: 'Marcus Tan', start: 9, end: 10.5 },
];

export const formatTime = (h: number) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${hh}:${mm.toString().padStart(2, '0')}`;
};
