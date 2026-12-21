import { ChevronLeft, ChevronRight, List } from 'lucide-react';
import type { StateCode } from '../data/types';
import { MONTH_NAMES } from '../lib/calendarMath';

interface HeaderProps {
  activeState: StateCode;
  month: number;
  onStateChange: (state: StateCode) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onOpenDrawer: () => void;
}

export function Header({
  activeState,
  month,
  onStateChange,
  onPrevMonth,
  onNextMonth,
  onOpenDrawer,
}: HeaderProps) {
  return (
    <header className="cal-header">
      <div className="month-nav">
        <button
          type="button"
          className="icon-btn"
          onClick={onPrevMonth}
          disabled={month === 0}
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>
        <h1 className="month-title">
          {MONTH_NAMES[month]} <span className="year-label">2027</span>
        </h1>
        <button
          type="button"
          className="icon-btn"
          onClick={onNextMonth}
          disabled={month === 11}
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="header-actions">
        <div className="state-toggle" role="tablist" aria-label="Select state">
          <button
            type="button"
            role="tab"
            aria-selected={activeState === 'KL'}
            className={`toggle-btn ${activeState === 'KL' ? 'active kl' : ''}`}
            onClick={() => onStateChange('KL')}
          >
            KL
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeState === 'TN'}
            className={`toggle-btn ${activeState === 'TN' ? 'active tn' : ''}`}
            onClick={() => onStateChange('TN')}
          >
            TN
          </button>
        </div>

        <button
          type="button"
          className="icon-btn drawer-trigger"
          onClick={onOpenDrawer}
          aria-label="Holidays and summary"
          title="Holidays & Summary"
        >
          <List size={18} />
        </button>
      </div>
    </header>
  );
}
