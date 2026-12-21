import { ChevronRight } from 'lucide-react';
import { STATE_META } from '../data/holidays2027';
import type { HolidayRecord, StateCode, WorkRule } from '../data/types';
import {
  formatShortDate,
  getOtherState,
  isWeekOff,
  MONTH_NAMES,
  parseIsoDate,
  WEEKDAY_SHORT,
} from '../lib/calendarMath';

interface MonthAgendaProps {
  month: number;
  activeState: StateCode;
  workRule: WorkRule;
  holidays: HolidayRecord[];
  otherStateHolidaysCount: number;
  nextHoliday: HolidayRecord | null;
  onSelectDate: (iso: string) => void;
  onJumpToDate: (iso: string) => void;
}

export function MonthAgenda({
  month,
  activeState,
  workRule,
  holidays,
  otherStateHolidaysCount,
  nextHoliday,
  onSelectDate,
  onJumpToDate,
}: MonthAgendaProps) {
  const stateName = STATE_META[activeState].name;
  const otherStateName = STATE_META[getOtherState(activeState)].name;

  return (
    <section className="month-agenda" aria-label={`Holidays in ${MONTH_NAMES[month]}`}>
      <div className="agenda-header">
        <h2 className="agenda-title">
          {MONTH_NAMES[month]} Holidays
        </h2>
        <span className="agenda-count">
          {holidays.length === 0 ? 'None' : `${holidays.length} ${holidays.length === 1 ? 'day' : 'days'}`}
        </span>
      </div>

      {holidays.length > 0 ? (
        <ul className="agenda-list">
          {holidays.map((h) => {
            const d = parseIsoDate(h.date);
            const onOffDay = isWeekOff(d, activeState, workRule);
            return (
              <li key={`${h.date}-${h.name}`}>
                <button
                  type="button"
                  className="agenda-row"
                  onClick={() => onSelectDate(h.date)}
                >
                  <span className={`agenda-date-badge ${onOffDay ? 'amber' : 'rose'}`}>
                    <span className="agenda-day">{d.getDate()}</span>
                    <span className="agenda-dow">{WEEKDAY_SHORT[d.getDay()]}</span>
                  </span>
                  <span className="agenda-info">
                    <span className="agenda-name">
                      {h.name}
                      {h.lunar ? ' *' : ''}
                    </span>
                    <span className="agenda-meta">
                      {onOffDay && <span className="mini-badge amber">Off day</span>}
                      {h.category === 'bank_only' && <span className="mini-badge">Banks only</span>}
                      {h.lunar && <span className="agenda-hint">Moon sighting</span>}
                      {!onOffDay && h.category !== 'bank_only' && !h.lunar && (
                        <span className="agenda-hint">Public holiday</span>
                      )}
                    </span>
                  </span>
                  <ChevronRight size={16} className="agenda-chevron" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="agenda-empty">
          <p className="agenda-empty-text">
            No declared holidays in {MONTH_NAMES[month]} for {stateName}.
            {otherStateHolidaysCount > 0 && (
              <span>
                {' '}
                ({otherStateName} has {otherStateHolidaysCount}.)
              </span>
            )}
          </p>
          {nextHoliday && (
            <button
              type="button"
              className="agenda-next-btn"
              onClick={() => onJumpToDate(nextHoliday.date)}
            >
              <span>
                Next: <strong>{nextHoliday.name}</strong> · {formatShortDate(nextHoliday.date)}
              </span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
