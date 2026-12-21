import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { STATE_META } from '../data/holidays2027';
import type { StateCode, WorkRule } from '../data/types';
import {
  findLongWeekends,
  formatShortDate,
  getAllHolidaysForState,
  getYearSummary,
  isWeekOff,
  parseIsoDate,
} from '../lib/calendarMath';

interface ListDrawerProps {
  open: boolean;
  activeState: StateCode;
  workRule: WorkRule;
  onRuleChange: (rule: WorkRule) => void;
  onJumpToDate: (iso: string) => void;
  onClose: () => void;
}

type FilterMode = 'all' | 'public' | 'overlap' | 'long_weekends';

export function ListDrawer({
  open,
  activeState,
  workRule,
  onRuleChange,
  onJumpToDate,
  onClose,
}: ListDrawerProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const holidays = useMemo(
    () => getAllHolidaysForState(activeState, workRule),
    [activeState, workRule]
  );

  const filteredHolidays = useMemo(() => {
    if (filter === 'public')
      return holidays.filter((h) => !isWeekOff(parseIsoDate(h.date), activeState, workRule));
    if (filter === 'overlap')
      return holidays.filter((h) => isWeekOff(parseIsoDate(h.date), activeState, workRule));
    return holidays;
  }, [holidays, filter, activeState, workRule]);

  const longWeekends = useMemo(
    () => findLongWeekends(activeState, workRule),
    [activeState, workRule]
  );

  const klSummary = useMemo(() => getYearSummary('KL', workRule), [workRule]);
  const tnSummary = useMemo(() => getYearSummary('TN', workRule), [workRule]);

  if (!open) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="list-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="2027 Holidays and Summary"
      >
        <div className="drawer-header">
          <div>
            <h2>{STATE_META[activeState].name} — 2027</h2>
            <p className="drawer-sub">{STATE_META[activeState].goRef}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-section">
          <div className="section-label">Working-day rule</div>
          <div className="rule-group" role="radiogroup" aria-label="Working day rule">
            {(
              [
                { id: 'govt', label: 'State Govt' },
                { id: 'bank', label: 'Banks' },
                { id: 'sundays_only', label: 'Sundays only' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={workRule === opt.id}
                className={`rule-btn ${workRule === opt.id ? 'active' : ''}`}
                onClick={() => onRuleChange(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="rule-hint">
            {workRule === 'govt' && STATE_META[activeState].govtRuleLabel}
            {workRule === 'bank' && 'Sundays + 2nd & 4th Saturdays off (includes bank holidays)'}
            {workRule === 'sundays_only' && 'Only Sundays marked as weekly off'}
          </p>
        </div>

        <div className="drawer-section">
          <div className="section-label">2027 Year Comparison</div>
          <div className="compare-grid">
            <div className={`compare-card ${activeState === 'KL' ? 'active' : ''}`}>
              <div className="compare-title">Kerala</div>
              <div className="compare-stat">
                <strong>{klSummary.workingDays}</strong> working
              </div>
              <div className="compare-sub">
                {klSummary.publicHolidays} weekday holidays · {klSummary.weekOffs} off
              </div>
            </div>
            <div className={`compare-card ${activeState === 'TN' ? 'active' : ''}`}>
              <div className="compare-title">Tamil Nadu</div>
              <div className="compare-stat">
                <strong>{tnSummary.workingDays}</strong> working
              </div>
              <div className="compare-sub">
                {tnSummary.publicHolidays} weekday holidays · {tnSummary.weekOffs} off
              </div>
            </div>
          </div>
        </div>

        <div className="drawer-section drawer-list-section">
          <div className="filter-row" role="tablist" aria-label="Filter holidays">
            {(
              [
                { id: 'all', label: `All (${holidays.length})` },
                { id: 'public', label: 'Public' },
                { id: 'overlap', label: 'Weekend' },
                { id: 'long_weekends', label: `Long (${longWeekends.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-chip ${filter === tab.id ? 'active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filter === 'long_weekends' ? (
            <ul className="drawer-list">
              {longWeekends.map((lw) => (
                <li key={lw.start}>
                  <button
                    type="button"
                    className="drawer-row"
                    onClick={() => onJumpToDate(lw.start)}
                  >
                    <div>
                      <div className="drawer-row-title">{lw.labels.join(' · ')}</div>
                      <div className="drawer-row-date">
                        {formatShortDate(lw.start)} – {formatShortDate(lw.end)}
                      </div>
                    </div>
                    <span className="days-pill">{lw.days}d</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="drawer-list">
              {filteredHolidays.map((h) => {
                const onOffDay = isWeekOff(parseIsoDate(h.date), activeState, workRule);
                return (
                  <li key={`${h.date}-${h.name}`}>
                    <button
                      type="button"
                      className="drawer-row"
                      onClick={() => onJumpToDate(h.date)}
                    >
                      <div>
                        <div className="drawer-row-title">
                          {h.name}
                          {h.lunar ? ' *' : ''}
                        </div>
                        <div className="drawer-row-date">{formatShortDate(h.date)}</div>
                      </div>
                      {onOffDay && <span className="mini-badge amber">Off day</span>}
                      {h.category === 'bank_only' && (
                        <span className="mini-badge">Bank</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <p className="footnote">
            * Lunar dates (Ramzan, Bakrid, Muharram, Milad) are subject to moon sighting.
          </p>
        </div>
      </aside>
    </div>
  );
}
