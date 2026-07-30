export interface TimeRange {
  start: string; // "09:00"
  end: string; // "18:00"
}

export interface DayAvailability {
  key: string; // 'mon' | 'tue' | ...
  enabled: boolean;
  ranges: TimeRange[];
}
