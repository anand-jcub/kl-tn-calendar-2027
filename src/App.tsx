import { useEffect, useMemo, useRef, type TouchEvent } from 'react';
import { DaySheet } from './components/DaySheet';
import { Header } from './components/Header';
import { ListDrawer } from './components/ListDrawer';
import { MonthGrid } from './components/MonthGrid';
import { SummaryStrip } from './components/SummaryStrip';
import { classifyDay, getMonthGrid, getMonthSummary, parseIsoDate } from './lib/calendarMath';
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

  const days = useMemo(
    () => getMonthGrid(month, activeState, workRule),
    [month, activeState, workRule]
  );

  const summary = useMemo(
    () => getMonthSummary(month, activeState, workRule),
    [month, activeState, workRule]
  );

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
        if (e.key === 'ArrowLeft') prevMonth();
        if (e.key === 'ArrowRight') nextMonth();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, selectedIso, prevMonth, nextMonth, setSelectedIso, setDrawerOpen]);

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
      if (dx < 0) nextMonth();
      else prevMonth();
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
          onPrevMonth={prevMonth}
          onNextMonth={nextMonth}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <SummaryStrip summary={summary} activeState={activeState} workRule={workRule} />

        <MonthGrid
          days={days}
          selectedIso={selectedIso}
          onSelectDate={(iso) => setSelectedIso(iso)}
        />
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
        onJumpToDate={jumpToDate}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
