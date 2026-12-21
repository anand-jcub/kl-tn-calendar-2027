import type { PeriodSummary, StateCode, WorkRule } from '../data/types';
import { STATE_META } from '../data/holidays2027';

interface SummaryStripProps {
  summary: PeriodSummary;
  activeState: StateCode;
  workRule: WorkRule;
}

const RULE_LABELS: Record<WorkRule, string> = {
  govt: 'Govt Offices',
  bank: 'Banks',
  sundays_only: 'Sundays only',
};

export function SummaryStrip({ summary, activeState, workRule }: SummaryStripProps) {
  const stateName = STATE_META[activeState].name;

  return (
    <div className="summary-strip" aria-live="polite">
      <div className="summary-metrics">
        <span className="metric">
          <strong>{summary.workingDays}</strong> working
        </span>
        <span className="metric-sep">·</span>
        <span className="metric holiday-text">
          <strong>{summary.publicHolidays}</strong>{' '}
          {summary.publicHolidays === 1 ? 'holiday' : 'holidays'}
        </span>
        <span className="metric-sep">·</span>
        <span className="metric muted">
          <strong>{summary.weekOffs}</strong> off
        </span>
      </div>
      <div className="summary-context">
        {stateName} · {RULE_LABELS[workRule]}
      </div>
    </div>
  );
}
