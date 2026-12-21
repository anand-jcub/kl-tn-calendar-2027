import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { DaySheet } from './components/DaySheet';
import { Header } from './components/Header';
import { ListDrawer } from './components/ListDrawer';
import { MonthAgenda } from './components/MonthAgenda';
import { MonthGrid } from './components/MonthGrid';
import { SummaryStrip } from './components/SummaryStrip';
import {
  classifyDay,
  getAllHolidaysForState,
  getMonthGrid,
  getMonthSummary,
  getOtherState,
  parseIsoDate,
  toIsoDate,
} from './lib/calendarMath';
import { useCalendarStore } from './state/calendarStore';

export function App() {
  const {
    activeState,
    workRule,
    month,
    selectedIso,
    drawerOpen,
    setActiveState,
    setWorkRule,
    prevMonth,
    nextMonth,
    setSelectedIso,
    setDrawerOpen,
    jumpToDate,
  } = useCalendarStore();

  const [slideDir, setSlideDir] = useState<'left' | 'right' | 'none'>('none');

  const goPrevMonth = useCallback(() => {
    if (month === 0) return;
    setSlideDir('right');
    prevMonth();
  }, [month, prevMonth]);

  const goNextMonth = useCallback(() => {
    if (month === 11) return;
    setSlideDir('left');
    nextMonth();
  }, [month, nextMonth]);

  const days = useMemo(
    () => getMonthGrid(month, activeState, workRule),
    [month, activeState, workRule]
  );

  const summary = useMemo(
    () => getMonthSummary(month, activeState, workRule),
    [month, activeState, workRule]
  );

  const stateHolidays = useMemo(
    () => getAllHolidaysForState(activeState, workRule),
    [activeState, workRule]
  );

  const monthPrefix = `2027-${String(month + 1).padStart(2, '0')}-`;

  const monthHolidays = useMemo(
    () => stateHolidays.filter((h) => h.date.startsWith(monthPrefix)),
    [stateHolidays, monthPrefix]
  );

  const otherStateHolidaysCount = useMemo(() => {
    const other = getAllHolidaysForState(getOtherState(activeState), workRule);
    return other.filter((h) => h.date.startsWith(monthPrefix)).length;
  }, [activeState, workRule, monthPrefix]);

  const nextHoliday = useMemo(() => {
    const endOfMonth = toIsoDate(2027, month + 1, 0);
    return stateHolidays.find((h) => h.date > endOfMonth) ?? null;
  }, [stateHolidays, month]);

  const selectedDay = useMemo(() => {
    if (!selectedIso) return null;
    const d = parseIsoDate(selectedIso);
    return classifyDay(
      d.getFullYear(),
      d.getMonth(),
      d.getDate(),
      activeState,
      workRule,
      d.getMonth() === month
    );
  }, [selectedIso, activeState, workRule, month]);

  // Lock background scroll while a modal sheet or drawer is open
  useEffect(() => {
    if (!drawerOpen && !selectedIso) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, selectedIso]);

  // Keyboard navigation: Left/Right for months, Esc to close sheet/drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedIso) setSelectedIso(null);
        else if (drawerOpen) setDrawerOpen(false);
      } else if (!drawerOpen && !selectedIso) {
        if (e.key === 'ArrowLeft') goPrevMonth();
        if (e.key === 'ArrowRight') goNextMonth();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, selectedIso, goPrevMonth, goNextMonth, setSelectedIso, setDrawerOpen]);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    if (drawerOpen || selectedIso || e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || drawerOpen || selectedIso || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNextMonth();
      else goPrevMonth();
    }
  };

  return (
    <div className={`app-shell state-${activeState.toLowerCase()}`}>
      <main
        className="calendar-card"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Header
          activeState={activeState}
          month={month}
          onStateChange={setActiveState}
          onPrevMonth={goPrevMonth}
          onNextMonth={goNextMonth}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <SummaryStrip summary={summary} activeState={activeState} workRule={workRule} />

        <div
          key={month}
          className={
            slideDir === 'left'
              ? 'month-stage slide-left'
              : slideDir === 'right'
                ? 'month-stage slide-right'
                : 'month-stage'
          }
        >
          <MonthGrid
            days={days}
            selectedIso={selectedIso}
            onSelectDate={(iso) => setSelectedIso(iso)}
          />

          <MonthAgenda
            month={month}
            activeState={activeState}
            workRule={workRule}
            holidays={monthHolidays}
            otherStateHolidaysCount={otherStateHolidaysCount}
            nextHoliday={nextHoliday}
            onSelectDate={(iso) => setSelectedIso(iso)}
            onJumpToDate={(iso) => {
              setSlideDir('none');
              jumpToDate(iso);
            }}
          />
        </div>
      </main>

      <DaySheet
        day={selectedDay}
        activeState={activeState}
        onClose={() => setSelectedIso(null)}
      />

      <ListDrawer
        open={drawerOpen}
        activeState={activeState}
        workRule={workRule}
        onRuleChange={setWorkRule}
        onJumpToDate={(iso) => {
          setSlideDir('none');
          jumpToDate(iso);
        }}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
