import { useCallback, useEffect, useState } from 'react';
import type { StateCode, WorkRule } from '../data/types';

const STORAGE_KEY = 'kl-tn-calendar-2027:prefs';

interface CalendarPrefs {
  state: StateCode;
  rule: WorkRule;
}

function loadPrefs(): CalendarPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CalendarPrefs>;
      const state: StateCode = parsed.state === 'TN' ? 'TN' : 'KL';
      const rule: WorkRule =
        parsed.rule === 'bank' || parsed.rule === 'sundays_only' || parsed.rule === 'govt'
          ? parsed.rule
          : 'govt';
      return { state, rule };
    }
  } catch {
    // Ignore storage errors (private mode, etc.)
  }
  return { state: 'KL', rule: 'govt' };
}

function savePrefs(prefs: CalendarPrefs): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors
  }
}

export function getInitialMonth(): number {
  const now = new Date();
  return now.getFullYear() === 2027 ? now.getMonth() : 0;
}

export function useCalendarStore() {
  const [prefs, setPrefs] = useState<CalendarPrefs>(loadPrefs);
  const [month, setMonth] = useState<number>(getInitialMonth);
  const [selectedIso, setSelectedIso] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    savePrefs(prefs);
  }, [prefs]);

  const setActiveState = useCallback((state: StateCode) => {
    setPrefs((prev) => ({ ...prev, state }));
  }, []);

  const setWorkRule = useCallback((rule: WorkRule) => {
    setPrefs((prev) => ({ ...prev, rule }));
  }, []);

  const prevMonth = useCallback(() => {
    setMonth((m) => (m > 0 ? m - 1 : 0));
  }, []);

  const nextMonth = useCallback(() => {
    setMonth((m) => (m < 11 ? m + 1 : 11));
  }, []);

  const jumpToDate = useCallback((iso: string) => {
    const [, m] = iso.split('-').map(Number);
    if (m >= 1 && m <= 12) {
      setMonth(m - 1);
    }
    setSelectedIso(iso);
    setDrawerOpen(false);
  }, []);

  return {
    activeState: prefs.state,
    workRule: prefs.rule,
    month,
    selectedIso,
    drawerOpen,
    setActiveState,
    setWorkRule,
    setMonth,
    prevMonth,
    nextMonth,
    setSelectedIso,
    setDrawerOpen,
    jumpToDate,
  };
}
