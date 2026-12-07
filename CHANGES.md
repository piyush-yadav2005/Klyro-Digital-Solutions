# KLYRO NEXUS — Website Prototype Update

Existing layout, colours, fonts, header, navigation and components were **not changed**.
All additions reuse the current Tailwind tokens, `theme/tones.ts`, `Ambient` charts and `MotionPrimitives`.

## Completed changes

| Area | Change | Files |
|---|---|---|
| Nexus page → How It Works | 4-step workflow (Digital ID → scan → central sync → admin reporting) | `components/NexusHowItWorks.tsx` |
| Nexus page → Tablet kiosk + QR scanning interface | Tablet mockup with check-in / check-out toggle and simulated scan states | `components/NexusKioskScan.tsx` |
| Nexus page → Admin dashboard | Total employees, present / absent / attendance rate, daily check-in chart, branch attendance, check-in/out records with search, branch filter, "Check out" action and sample CSV export | `components/NexusAdminDashboard.tsx` |
| Nexus page → Pricing | 3 placeholder plans (no real prices) that scroll to the demo form | `components/NexusPricing.tsx` |
| Sample data | All demo values in one labelled file | `data/nexusDemoData.ts` |
| Navigation | In-page section chips on `/nexus`; deep links such as `/nexus#pricing` now work; Home "Featured Product" links to How it works / Admin dashboard / Pricing | `pages/NexusPage.tsx`, `pages/HomePage.tsx`, `App.tsx` |
| Section numbering | Existing Nexus labels renumbered (02→03, 03→07) to fit the new sequence (text only) | `pages/NexusPage.tsx` |

Already present and kept as-is: Home, About, KLYRO NEXUS overview, live QR simulator, Digital ID, contact/enquiry and demo forms, mobile navigation, admin console.

## Sample data notice
Everything in the new mockups is illustrative and labelled "Sample data" / "Placeholder pricing". No real company or employee information is shown.

## Pending backend integrations
- Live attendance data for the new dashboard (currently `data/nexusDemoData.ts`; the simulator already calls `POST /api/v1/nexus/checkin`).
- Persisting the dashboard "Check out" action and a real CSV/report export endpoint.
- Real QR scanning (camera + signed QR payloads) and Digital ID issuing.
- HRIS / payroll integration, HR notifications, role-based admin login.
- Final pricing and a billing / quote workflow.
- Email delivery for enquiry and demo requests (currently stored in `data/klyro-store.json`).

## Run locally
```
npm install
npm run dev        # http://localhost:3000
npm run lint       # TypeScript check
npm run build && NODE_ENV=production npm start
```

## Verification status
The environment used to prepare this update had no internet access, so `npm install`, the dev server, a browser pass and the console check were **not run**. Please run the commands above and check `/`, `/nexus` (all section chips), `/nexus#pricing`, mobile width and the browser console before submission.
