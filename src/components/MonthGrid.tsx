import type { DayInfo } from '../data/types';
import { WEEKDAY_SHORT } from '../lib/calendarMath';

interface MonthGridProps {
  days: DayInfo[];
  selectedIso: string | null;
  onSelectDate: (iso: string) => void;
}

export function MonthGrid({ days, selectedIso, onSelectDate }: MonthGridProps) {
  return (
    <section className="month-grid-wrap" aria-label="Monthly calendar">
      <div className="weekday-row" role="row">
        {WEEKDAY_SHORT.map((label, idx) => (
          <div
            key={label}
            className={`weekday-cell ${idx === 0 ? 'sun' : ''}`}
            role="columnheader"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="days-grid" role="grid">
        {days.map((day) => {
          const isSelected = day.iso === selectedIso;
          const primaryHoliday = day.holidays[0];
          const hasOtherState = day.otherStateHolidays.length > 0;

          const classes = [
            'day-cell',
            day.status,
            day.inCurrentMonth ? 'in-month' : 'out-month',
            day.isToday ? 'today' : '',
            isSelected ? 'selected' : '',
          ]
            .filter(Boolean)
            .join(' ');

          const ariaLabel = [
            day.iso,
            day.holidays.map((h) => h.name).join(', '),
            day.status === 'week_off' ? 'Week off' : '',
            day.status === 'working' ? 'Working day' : '',
          ]
            .filter(Boolean)
            .join(' — ');

          return (
            <button
              key={day.iso}
              type="button"
              className={classes}
              onClick={() => onSelectDate(day.iso)}
              aria-label={ariaLabel}
              aria-pressed={isSelected}
            >
              <span className="day-num-row">
                <span className="day-num">{day.day}</span>
                {primaryHoliday?.lunar && <span className="lunar-mark" title="Lunar date">*</span>}
              </span>

              {primaryHoliday ? (
                <span className="holiday-label" title={day.holidays.map((h) => h.name).join(' · ')}>
                  {primaryHoliday.name}
                  {day.holidays.length > 1 ? ` +${day.holidays.length - 1}` : ''}
                </span>
              ) : hasOtherState && day.inCurrentMonth ? (
                <span className="other-state-dot" title="Holiday in the other state" />
              ) : null}

              {primaryHoliday && (
                <span
                  className={`mobile-dot ${day.status === 'holiday_on_week_off' ? 'amber' : 'rose'}`}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="legend">
        <span className="legend-item">
          <span className="legend-swatch holiday" /> Public Holiday
        </span>
        <span className="legend-item">
          <span className="legend-swatch week_off" /> Week Off
        </span>
        <span className="legend-item">
          <span className="legend-swatch overlap" /> Festival on Off Day
        </span>
        <span className="legend-item">
          <span className="legend-swatch other" /> Other State
        </span>
      </div>
    </section>
  );
}
