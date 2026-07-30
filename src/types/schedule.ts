export interface ScheduleDay {
  dow: string; // e.g. "Mon"
  date: number; // e.g. 21
}

export interface ScheduleEvent {
  id: string;
  date: number; // day of month
  subject: string;
  student: string;
  start: number; // 24h decimal, e.g. 11 = 11:00, 14.5 = 14:30
  end: number;
}

export interface ScheduleMonth {
  monthName: string;
  year: number;
  firstWeekday: number; // column index (0 = Sun) where date 1 sits
  days: number;
}
