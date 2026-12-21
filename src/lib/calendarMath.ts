import { HOLIDAYS_2027, YEAR } from '../data/holidays2027';
import type {
  DayInfo,
  HolidayRecord,
  LongWeekend,
  PeriodSummary,
  StateCode,
  WorkRule,
} from '../data/types';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function toIsoDate(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function getOtherState(state: StateCode): StateCode {
  return state === 'KL' ? 'TN' : 'KL';
}

export function getSaturdayOccurrence(day: number): number {
  return Math.ceil(day / 7);
}

export function isWeekOff(date: Date, state: StateCode, rule: WorkRule): boolean {
  const weekday = date.getDay();
  if (weekday === 0) return true; // Sundays always off
  if (weekday !== 6) return false;

  if (rule === 'sundays_only') return false;
  if (rule === 'bank') {
    const occ = getSaturdayOccurrence(date.getDate());
    return occ === 2 || occ === 4;
  }
  // rule === 'govt'
  if (state === 'TN') return true; // TN govt offices: all Saturdays off
  return getSaturdayOccurrence(date.getDate()) === 2; // KL govt offices: 2nd Saturday off
}

export function getHolidaysForDate(
  iso: string,
  state: StateCode,
  rule: WorkRule
): HolidayRecord[] {
  return HOLIDAYS_2027.filter((h) => {
    if (h.date !== iso || !h.states.includes(state)) return false;
    if (h.category === 'bank_only' && rule !== 'bank') return false;
    return true;
  });
}

export function getAllHolidaysForState(state: StateCode, rule: WorkRule): HolidayRecord[] {
  return HOLIDAYS_2027.filter((h) => {
    if (!h.states.includes(state)) return false;
    if (h.category === 'bank_only' && rule !== 'bank') return false;
    return true;
  });
}

export function getTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

export function classifyDay(
  year: number,
  month: number,
  day: number,
  state: StateCode,
  rule: WorkRule,
  inCurrentMonth = true,
  todayIso = getTodayIso()
): DayInfo {
  const date = new Date(year, month, day);
  const iso = toIsoDate(date.getFullYear(), date.getMonth(), date.getDate());
  const holidays = getHolidaysForDate(iso, state, rule);
  const otherStateHolidays = getHolidaysForDate(iso, getOtherState(state), rule);
  const weekOff = isWeekOff(date, state, rule);

  let status: DayInfo['status'] = 'working';
  if (holidays.length > 0 && weekOff) {
    status = 'holiday_on_week_off';
  } else if (holidays.length > 0) {
    status = 'holiday';
  } else if (weekOff) {
    status = 'week_off';
  }

  return {
    iso,
    year: date.getFullYear(),
    month: date.getMonth(),
    day: date.getDate(),
    weekday: date.getDay(),
    inCurrentMonth,
    status,
    holidays,
    otherStateHolidays,
    isToday: iso === todayIso,
  };
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getMonthGrid(
  month: number,
  state: StateCode,
  rule: WorkRule,
  year = YEAR
): DayInfo[] {
  const firstDayWeekday = new Date(year, month, 1).getDay();
  const totalDays = getDaysInMonth(year, month);
  const todayIso = getTodayIso();
  const cells: DayInfo[] = [];

  // Leading days from previous month
  for (let i = firstDayWeekday - 1; i >= 0; i--) {
    cells.push(classifyDay(year, month, -i, state, rule, false, todayIso));
  }

  // Current month days
  for (let d = 1; d <= totalDays; d++) {
    cells.push(classifyDay(year, month, d, state, rule, true, todayIso));
  }

  // Trailing days to complete the final week row
  const remainder = cells.length % 7;
  if (remainder > 0) {
    const trailing = 7 - remainder;
    for (let d = 1; d <= trailing; d++) {
      cells.push(classifyDay(year, month + 1, d, state, rule, false, todayIso));
    }
  }

  return cells;
}

export function summarizeDays(days: DayInfo[]): PeriodSummary {
  let workingDays = 0;
  let publicHolidays = 0;
  let weekOffs = 0;
  let holidaysOnWeekOff = 0;
  let allHolidaysCount = 0;

  for (const day of days) {
    if (day.holidays.length > 0) allHolidaysCount++;
    if (day.status === 'working') workingDays++;
    else if (day.status === 'holiday') publicHolidays++;
    else if (day.status === 'week_off') weekOffs++;
    else if (day.status === 'holiday_on_week_off') {
      weekOffs++;
      holidaysOnWeekOff++;
    }
  }

  return {
    totalDays: days.length,
    workingDays,
    publicHolidays,
    weekOffs,
    holidaysOnWeekOff,
    allHolidaysCount,
  };
}

export function getMonthSummary(
  month: number,
  state: StateCode,
  rule: WorkRule,
  year = YEAR
): PeriodSummary {
  const totalDays = getDaysInMonth(year, month);
  const todayIso = getTodayIso();
  const days: DayInfo[] = [];
  for (let d = 1; d <= totalDays; d++) {
    days.push(classifyDay(year, month, d, state, rule, true, todayIso));
  }
  return summarizeDays(days);
}

export function getYearDays(state: StateCode, rule: WorkRule, year = YEAR): DayInfo[] {
  const todayIso = getTodayIso();
  const days: DayInfo[] = [];
  for (let m = 0; m < 12; m++) {
    const count = getDaysInMonth(year, m);
    for (let d = 1; d <= count; d++) {
      days.push(classifyDay(year, m, d, state, rule, true, todayIso));
    }
  }
  return days;
}

export function getYearSummary(state: StateCode, rule: WorkRule, year = YEAR): PeriodSummary {
  return summarizeDays(getYearDays(state, rule, year));
}

export function findLongWeekends(
  state: StateCode,
  rule: WorkRule,
  year = YEAR
): LongWeekend[] {
  const days = getYearDays(state, rule, year);
  const results: LongWeekend[] = [];
  let streak: DayInfo[] = [];

  const flush = () => {
    const hasHoliday = streak.some((d) => d.holidays.length > 0);
    if (streak.length >= 3 && hasHoliday) {
      const labels = Array.from(
        new Set(streak.flatMap((d) => d.holidays.map((h) => h.name)))
      );
      results.push({
        start: streak[0].iso,
        end: streak[streak.length - 1].iso,
        days: streak.length,
        labels,
      });
    }
    streak = [];
  };

  for (const day of days) {
    if (day.status !== 'working') {
      streak.push(day);
    } else {
      flush();
    }
  }
  flush();

  return results;
}

export function formatShortDate(iso: string): string {
  const d = parseIsoDate(iso);
  return `${WEEKDAY_SHORT[d.getDay()]}, ${MONTH_NAMES[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
}

export function formatFullDate(iso: string): string {
  const d = parseIsoDate(iso);
  return `${WEEKDAY_SHORT[d.getDay()]}, ${MONTH_NAMES[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}
