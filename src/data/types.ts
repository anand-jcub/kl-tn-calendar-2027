export type StateCode = 'KL' | 'TN';

export type WorkRule = 'govt' | 'bank' | 'sundays_only';

export type HolidayCategory = 'public' | 'national' | 'bank_only' | 'festival_on_off';

export interface HolidayRecord {
  date: string; // YYYY-MM-DD
  name: string;
  states: StateCode[];
  category: HolidayCategory;
  lunar?: boolean;
  note?: string;
}

export type DayStatus = 'working' | 'holiday' | 'week_off' | 'holiday_on_week_off';

export interface DayInfo {
  iso: string; // YYYY-MM-DD
  year: number;
  month: number; // 0-11
  day: number; // 1-31
  weekday: number; // 0 (Sun) - 6 (Sat)
  inCurrentMonth: boolean;
  status: DayStatus;
  holidays: HolidayRecord[];
  otherStateHolidays: HolidayRecord[];
  isToday: boolean;
}

export interface PeriodSummary {
  totalDays: number;
  workingDays: number;
  publicHolidays: number; // falling on working days
  weekOffs: number; // Sundays + rule Saturdays (including overlapping holidays)
  holidaysOnWeekOff: number;
  allHolidaysCount: number; // distinct dates with holidays
}

export interface LongWeekend {
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
  days: number;
  labels: string[];
}
