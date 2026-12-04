# RailDesk BD (`raildesk-bd`)

> **Bangladesh Railway Intercity Timetable, Route Stepper, Operating Day Checker & Statutory Fare Calculator**

**RailDesk BD** is a fast, deterministic, bilingual (**EN / বাংলা**) railway timetable and journey-planning workstation for Bangladesh Railway intercity corridors (formerly prototyped as `NRL`). Built as a static single-page application in `frontEnd/` with strict data integrity, segment-accurate distance & fare math, honest schedule provenance, and zero backend dependencies.

- **Live App**: [https://nrl-zeta.vercel.app/](https://nrl-zeta.vercel.app/)
- **Repository**: [https://github.com/niloykm/raildesk-bd](https://github.com/niloykm/raildesk-bd)
- **Issues**: [https://github.com/niloykm/raildesk-bd/issues](https://github.com/niloykm/raildesk-bd/issues)

---

## Key Capabilities

1. **Bidirectional Intercity Roster (22 Verified Directional Services)**:
   - Major corridors: **Dhaka ⇄ Chattogram** (`701/702 Subarna`, `787/788 Sonar Bangla`, `703/704 Mohanagar`), **Dhaka ⇄ Rajshahi** (`753/754 Silk City`, `759/760 Padma`, `769/770 Dhumketu`), **Dhaka ⇄ Sylhet** (`709/710 Parabat`, `773/774 Kalni`), **Dhaka ⇄ Khulna / Benapole** (`725/726 Sundarban`, `795/796 Benapole` via Padma Bridge), and **Dhaka ⇄ Rangpur** (`771/772 Rangpur Express`).
   - Deterministic duration computation with overnight (`+1d`) rollover handling and weekly off-day filtering.
2. **Segment-Accurate Route & Fare Engine**:
   - Intermediate station pairs (e.g., *Dhaka → Natore* or *Biman Bandar → Cumilla*) compute exact segment distance (`toHalt.distanceKm - fromHalt.distanceKm`), segment departure/arrival times, segment duration, and proportional fares identically across the timetable list, route stepper, fare calculator, and offline journey pass.
   - Statutory Bangladesh Railway fare breakdown: Base Fare + **15% VAT** (AC classes only: `SNIGDHA`, `AC_S`, `AC_B`) + **৳50 Bedding Charge** (berth classes: `AC_B`, `F_BERTH`) + **৳20 Online Service Charge** (Online e-Ticket vs ৳0 Station Counter), with `1–4` passenger multiplier.
3. **Deterministic BST Schedule Stepper & Time Simulator**:
   - Estimates current scheduled position against live **Bangladesh Standard Time (`Asia/Dhaka`, UTC+6)** with an interactive time-preview slider so commuters can inspect every halt, platform, and arrival/departure window without fabricated GPS or seat claims.
4. **Offline-First Printable Journey Pass & Bilingual UI**:
   - Full English / বাংলা (`isBengali`) interface toggle across controls, station names, schedules, fare breakdowns, and travel help.
   - Generates a print-ready boarding summary card with dynamic QR verification payload, live departure countdown, Copy action, and automatic off-day warnings if the selected train does not run on the chosen date.

---

## Architecture

RailDesk BD runs completely client-side as a static SPA inside `frontEnd/` with no runtime backend or database:

- **Static Dataset & Tariff Engine (`frontEnd/src/data/railway.ts`)**: Holds the curated `BR-2026.1` station, corridor, and intercity train roster alongside segment distance/time calculations and statutory fare formulas.
- **Application Shell (`frontEnd/src/App.tsx`)**: Manages bilingual (`EN / বাংলা`) state, light/dark theme persistence (`localStorage`), client-side URL syncing (`/`, `/trains`, `/fares`, `/pass`, `/summary`), and route filtering.
- **UI Modules (`frontEnd/src/components/`)**:
  - `TopStatusBar` — Navigation, theme switcher, and EN/বাংলা language toggle.
  - `WorkstationControls` & `StationSelector` — Route search, corridor presets, travel date, seat class, and off-day filters.
  - `ScheduleTable` — Filtered train cards with progressive disclosure panels.
  - `TrainTimeline` — BST schedule stepper, halt platforms, and interactive time-preview slider.
  - `FareCalculator` — Statutory class-by-class fare breakdown across booking channels and passenger counts.
  - `JourneyCard` — Printable summary pass with QR payload and clipboard copy.
  - `RailwayInfo` & `ErrorBoundary` — Bilingual passenger FAQ and resilient error/cache-reset boundary.
- **Deployment**: Hosted on Vercel (`frontEnd/vercel.json` handles SPA rewrites and asset cache headers) and triggered automatically via `.github/workflows/vercel-redeploy.yml` (`VERCEL_DEPLOY_HOOK_FRONTEND`) on pushes to `main` touching `frontEnd/**` or via manual `workflow_dispatch`.

---

## Repository Layout

```text
raildesk-bd/
├── .github/workflows/
│   └── vercel-redeploy.yml   # Frontend-only Vercel deploy hook workflow
├── frontEnd/                 # RailDesk BD React + TypeScript + Vite SPA
│   ├── src/
│   │   ├── components/       # UI modules (StationSelector, ScheduleTable, FareCalculator, etc.)
│   │   ├── data/railway.ts   # Static BR-2026.1 dataset & fare/route math
│   │   ├── types/railway.ts  # Strict TypeScript domain types
│   │   ├── App.tsx           # State, bilingual toggle, route filtering & URL sync
│   │   └── main.tsx          # Entry point & legacy SW/cache cleanup
│   ├── index.html
│   └── vercel.json           # Vercel SPA rewrites & cache-control headers
├── DESIGN.md                 # Visual & UX specification
├── ENGINEERING.md            # Engineering standards & architecture notes
└── README.md
```

---

## Data Disclaimer

- Timetables, halt sequences, operating days, and distance-based fare calculations use a **curated static reference dataset (`BR-2026.1`)**, not a live Bangladesh Railway API feed.
- Always confirm live seat availability, final fares, and official schedule updates on [eticket.railway.gov.bd](https://eticket.railway.gov.bd/) or [railway.gov.bd](https://railway.gov.bd/) (or via SMS: `TR <Train_No> to 9999`) before traveling.
- Train running position shown in the timeline is **estimated from the published timetable against Bangladesh Standard Time (`Asia/Dhaka`, UTC+6)**, not live GPS telemetry.

---

## Tech Stack

- **Frontend**: React 19, TypeScript (strict, zero `any`), Vite 6, Tailwind CSS 4 (`@custom-variant dark`), Framer Motion (`<MotionConfig reducedMotion="user">`), Lucide React, `qrcode`.
- **Governance**: [`DESIGN.md`](./DESIGN.md) • [`ENGINEERING.md`](./ENGINEERING.md)

---

## Local Development

```bash
cd frontEnd
npm install
npm run dev      # Start Vite dev server
npm run build    # Strict tsc --noEmit + production Vite build
npm run lint     # ESLint verification
```
