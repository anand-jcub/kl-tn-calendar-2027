import { X } from 'lucide-react';
import { STATE_META } from '../data/holidays2027';
import type { DayInfo, StateCode } from '../data/types';
import { formatFullDate, getOtherState } from '../lib/calendarMath';

interface DaySheetProps {
  day: DayInfo | null;
  activeState: StateCode;
  onClose: () => void;
}

const STATUS_BADGE: Record<DayInfo['status'], { label: string; cls: string }> = {
  working: { label: 'Working Day', cls: 'working' },
  holiday: { label: 'Public Holiday', cls: 'holiday' },
  week_off: { label: 'Week Off', cls: 'week_off' },
  holiday_on_week_off: { label: 'Festival on Week Off', cls: 'overlap' },
};

export function DaySheet({ day, activeState, onClose }: DaySheetProps) {
  if (!day) return null;

  const badge = STATUS_BADGE[day.status];
  const otherState = getOtherState(activeState);
  const otherName = STATE_META[otherState].name;

  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <div
        className="day-sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={formatFullDate(day.iso)}
      >
        <div className="sheet-header">
          <div>
            <p className="sheet-date">{formatFullDate(day.iso)}</p>
            <span className={`status-pill ${badge.cls}`}>{badge.label}</span>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close details">
            <X size={18} />
          </button>
        </div>

        <div className="sheet-body">
          {day.holidays.length > 0 ? (
            <ul className="sheet-holiday-list">
              {day.holidays.map((h) => (
                <li key={`${h.date}-${h.name}`} className="sheet-holiday-item">
                  <div className="holiday-item-title">
                    {h.name}
                    {h.lunar && <span className="lunar-badge">Lunar *</span>}
                    {h.category === 'bank_only' && <span className="tag-badge">Banks Only</span>}
                  </div>
                  {h.note && <p className="holiday-item-note">{h.note}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="sheet-empty">
              {day.status === 'week_off'
                ? `Regular weekly off for ${STATE_META[activeState].name}.`
                : `Regular working day in ${STATE_META[activeState].name}.`}
            </p>
          )}

          <div className="cross-state-box">
            <span className="cross-state-label">{otherName}:</span>{' '}
            {day.otherStateHolidays.length > 0 ? (
              <strong>{day.otherStateHolidays.map((h) => h.name).join(', ')}</strong>
            ) : (
              <span>No declared holiday</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
