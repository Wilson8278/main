import { DayAvailability } from '../types/workingHours';

export const initialWorkingHours: DayAvailability[] = [
  {
    key: 'mon',
    enabled: true,
    ranges: [
      { start: '09:00', end: '12:00' },
      { start: '14:00', end: '18:00' },
    ],
  },
  { key: 'tue', enabled: true, ranges: [{ start: '09:00', end: '18:00' }] },
  { key: 'wed', enabled: true, ranges: [{ start: '09:00', end: '18:00' }] },
  { key: 'thu', enabled: true, ranges: [{ start: '14:00', end: '20:00' }] },
  { key: 'fri', enabled: true, ranges: [{ start: '09:00', end: '18:00' }] },
  { key: 'sat', enabled: true, ranges: [{ start: '10:00', end: '14:00' }] },
  { key: 'sun', enabled: false, ranges: [{ start: '09:00', end: '18:00' }] },
];

// Selectable times in 30-minute steps (00:00 .. 23:30).
export const TIME_OPTIONS: string[] = (() => {
  const out: string[] = [];
  for (let h = 0; h < 24; h++) {
    for (const m of [0, 30]) {
      out.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
    }
  }
  return out;
})();

/** "09:30" -> 9.5 */
export const parseHM = (s: string) => {
  const [h, m] = s.split(':').map(Number);
  return h + m / 60;
};
