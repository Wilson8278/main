import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { initialWorkingHours } from '../mocks/workingHours';
import { DayAvailability } from '../types/workingHours';

interface WorkingHoursContextValue {
  days: DayAvailability[];
  getDay: (key: string) => DayAvailability | undefined;
  toggleDay: (key: string, enabled: boolean) => void;
  addRange: (key: string) => void;
  removeRange: (key: string, index: number) => void;
  updateRange: (
    key: string,
    index: number,
    field: 'start' | 'end',
    value: string,
  ) => void;
}

const WorkingHoursContext = createContext<WorkingHoursContextValue | undefined>(
  undefined,
);

export const WorkingHoursProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [days, setDays] = useState<DayAvailability[]>(initialWorkingHours);

  const patchDay = useCallback(
    (key: string, fn: (d: DayAvailability) => DayAvailability) => {
      setDays(prev => prev.map(d => (d.key === key ? fn(d) : d)));
    },
    [],
  );

  const value = useMemo<WorkingHoursContextValue>(
    () => ({
      days,
      getDay: key => days.find(d => d.key === key),
      toggleDay: (key, enabled) => patchDay(key, d => ({ ...d, enabled })),
      addRange: key =>
        patchDay(key, d => {
          const last = d.ranges[d.ranges.length - 1];
          const start = last?.end ?? '09:00';
          return { ...d, ranges: [...d.ranges, { start, end: '18:00' }] };
        }),
      removeRange: (key, index) =>
        patchDay(key, d => ({
          ...d,
          ranges: d.ranges.filter((_, i) => i !== index),
        })),
      updateRange: (key, index, field, val) =>
        patchDay(key, d => ({
          ...d,
          ranges: d.ranges.map((r, i) =>
            i === index ? { ...r, [field]: val } : r,
          ),
        })),
    }),
    [days, patchDay],
  );

  return (
    <WorkingHoursContext.Provider value={value}>
      {children}
    </WorkingHoursContext.Provider>
  );
};

export const useWorkingHours = (): WorkingHoursContextValue => {
  const ctx = useContext(WorkingHoursContext);
  if (!ctx) {
    throw new Error('useWorkingHours must be used within a WorkingHoursProvider');
  }
  return ctx;
};
