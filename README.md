# 2027 Calendar — Kerala & Tamil Nadu (PWA)

Minimal, offline-first Progressive Web App for the **2027** calendar with an instant toggle between **Kerala (KL)** and **Tamil Nadu (TN)**.

## Features

- **Instant `KL | TN` toggle** persisted locally
- **Official 2027 holiday lists**:
  - Kerala: `G.O. (P) No. 22/2026/GAD` (Oct 1, 2026)
  - Tamil Nadu: `G.O. (Ms.) No. 613, Public (Misc.) Dept.` (Oct 6, 2026)
- **Working-day calculations** defaulting to State Government offices:
  - Kerala: Sundays + 2nd Saturday off
  - Tamil Nadu: Sundays + all Saturdays off
  - Switchable in the menu to **Banks (2nd & 4th Sat)** or **Sundays only**
- **Cross-state hint** when tapping a date so you can see if the other state has a holiday
- **Long weekends & year comparison** in the side drawer
- **Offline-ready PWA** with service worker caching and relative paths (`base: './'`) for GitHub Pages

## Development

```bash
npm install
npm run dev
npx vitest run
npm run build
```

## Notes

- Dates marked with `*` (Ramzan, Bakrid, Muharram, Milad) are lunar dates subject to moon sighting.
- Deployed via GitHub Pages (`.github/workflows/deploy.yml`).
