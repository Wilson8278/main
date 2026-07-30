export type SessionMode = 'Online' | 'Home';

export interface StatItem {
  value: number;
  label: string;
}

/** Stat as stored in mocks — `labelKey` is an i18n key resolved at render. */
export interface StatDef {
  value: number;
  labelKey: string;
}

export interface PendingApproval {
  id: string;
  initials: string;
  name: string;
  date: string;
  subject: string;
  mode: SessionMode;
  time: string;
}

export interface UpcomingSession {
  id: string;
  time: string; // e.g. "11:00"
  meridiem: string; // e.g. "AM"
  name: string;
  subject: string;
}
