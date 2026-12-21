# Change Contract — 2027 Kerala & Tamil Nadu Calendar PWA

- **Goal**: Build a minimal, offline-first 2027 calendar PWA for Kerala (`KL`) and Tamil Nadu (`TN`) with instant state toggle, State Govt office working-day defaults, Gregorian dates only, English only, ready to host on GitHub Pages.
- **Shared state owner**: `src/state/calendarStore.ts` (`activeState`, `workRule`, `month`, `selectedIso`, `drawerOpen`).
- **Derived math owner**: `src/lib/calendarMath.ts` (all grid building, day status classification, month/year summaries, long weekends).
- **Single holiday data source**: `src/data/holidays2027.ts`.
- **Views consume only computed data**: `Header`, `SummaryStrip`, `MonthGrid`, `DaySheet`, `ListDrawer`.
- **Verification**: `vitest run`, `npm run build`, and visual inspection of desktop & mobile layouts.
