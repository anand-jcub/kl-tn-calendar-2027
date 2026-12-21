import { describe, expect, it } from 'vitest';
import { HOLIDAYS_2027 } from '../data/holidays2027';
import {
  classifyDay,
  findLongWeekends,
  getAllHolidaysForState,
  getMonthSummary,
  getYearSummary,
  parseIsoDate,
} from './calendarMath';

describe('calendarMath 2027', () => {
  it('verifies every holiday date is valid and in 2027', () => {
    for (const h of HOLIDAYS_2027) {
      expect(h.date).toMatch(/^2027-\d{2}-\d{2}$/);
      const d = parseIsoDate(h.date);
      expect(d.getFullYear()).toBe(2027);
      expect(h.states.length).toBeGreaterThan(0);
    }
  });

  it('classifies KL 2nd Saturday as week off and 1st/3rd/4th Saturday as working', () => {
    // Jan 2027: Jan 2 (1st Sat, KL Mannam Jayanthi), Jan 9 (2nd Sat), Jan 16 (3rd Sat), Jan 23 (4th Sat)
    expect(classifyDay(2027, 0, 2, 'KL', 'govt').status).toBe('holiday');
    expect(classifyDay(2027, 0, 9, 'KL', 'govt').status).toBe('week_off');
    expect(classifyDay(2027, 0, 16, 'KL', 'govt').status).toBe('working');
    expect(classifyDay(2027, 0, 23, 'KL', 'govt').status).toBe('working');
  });

  it('classifies TN govt Saturdays as week off', () => {
    expect(classifyDay(2027, 0, 9, 'TN', 'govt').status).toBe('week_off');
    expect(classifyDay(2027, 0, 16, 'TN', 'govt').status).toBe('holiday_on_week_off');
    expect(classifyDay(2027, 0, 23, 'TN', 'govt').status).toBe('week_off');
  });

  it('shows bank-only April 1 holiday only under bank rule', () => {
    expect(classifyDay(2027, 3, 1, 'TN', 'govt').status).toBe('working');
    expect(classifyDay(2027, 3, 1, 'TN', 'bank').status).toBe('holiday');
    expect(classifyDay(2027, 3, 1, 'KL', 'bank').status).toBe('working');
  });

  it('counts month and year totals accurately (365 days in 2027)', () => {
    const klYear = getYearSummary('KL', 'govt');
    const tnYear = getYearSummary('TN', 'govt');

    expect(klYear.totalDays).toBe(365);
    expect(tnYear.totalDays).toBe(365);
    expect(klYear.workingDays + klYear.publicHolidays + klYear.weekOffs).toBe(365);
    expect(tnYear.workingDays + tnYear.publicHolidays + tnYear.weekOffs).toBe(365);

    const klJan = getMonthSummary(0, 'KL', 'govt');
    expect(klJan.totalDays).toBe(31);
    expect(klJan.workingDays + klJan.publicHolidays + klJan.weekOffs).toBe(31);
  });

  it('excludes bank-only holidays from govt holiday list', () => {
    const tnGovt = getAllHolidaysForState('TN', 'govt');
    const tnBank = getAllHolidaysForState('TN', 'bank');
    expect(tnGovt.some((h) => h.date === '2027-04-01')).toBe(false);
    expect(tnBank.some((h) => h.date === '2027-04-01')).toBe(true);
  });

  it('detects long weekends including holidays', () => {
    const klLong = findLongWeekends('KL', 'govt');
    const tnLong = findLongWeekends('TN', 'govt');
    // KL has Onam stretch (2nd Sat Sep 11 -> Wed Sep 15 = 5 days)
    expect(klLong.some((w) => w.start === '2027-09-11' && w.days === 5)).toBe(true);
    // TN has Pongal stretch (Fri Jan 15 -> Sun Jan 17 = 3 days)
    expect(tnLong.some((w) => w.start === '2027-01-15' && w.days === 3)).toBe(true);
  });
});
