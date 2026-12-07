# KLYRO — Hardware Technology Platform

Flagship web platform for **KLYRO**, a diversified hardware technology venture under **Belvo Ventures Group (BVG)** engineering intelligent hardware and connected systems across corporate workplaces, education, security, mobility, consumer devices, and industrial IoT.

## Live site : https://klyro-digital-solutions.onrender.com

## Features

- **Multi-View Hardware Ecosystem (12 Pages):** Home, About & Ecosystem Topology, Products Catalogue, Product Specifications (`/products/:slug`), Solutions Architecture, Industries Blueprints, KLYRO NEXUS Flagship Launch, KLYRO LABS R&D, KLYRO FUTURE Roadmap, Support & API Hub, Contact, and Admin CMS.
- **Interactive 3D Hardware Visuals:** Self-contained Canvas + CSS 3D hardware centerpieces (`Hero3DCenterpiece`, `Nexus3DMockup`, animated isometric `HardwareVisual` prototypes per category, `Tilt3DCard`, and scroll-responsive `DepthGrid3D`).
- **Live KLYRO NEXUS Simulator:** Interactive entrance tablet workflow supporting multi-branch switching, live QR check-in/check-out simulation via `/api/v1/nexus/checkin`, Digital Employee ID passes, and centralised HR telemetry.
- **Ambient Motion & Six-Accent System:** GPU-composited (`transform`/`opacity`) aurora blooms, architectural CAD grids, sparklines, telemetry ticker, and full `prefers-reduced-motion` support.
- **Full-Stack Persistence & Admin Console:** Express REST API backed by a local JSON store (`data/klyro-store.json`) for managing products, business enquiries, demo bookings, lab journal updates, and support tickets.

- **NEXUS Prototype Sections:** How It Works, tablet kiosk / QR scan interface, attendance admin dashboard mockup and placeholder pricing on `/nexus` (sample data only). See `CHANGES.md`.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion / Framer Motion, Lucide React
- **Typography:** Switzer, Instrument Serif, JetBrains Mono
- **Backend:** Node.js, Express 4, `tsx` (dev), `esbuild` (production server bundle)
- **Persistence:** Local JSON store (`data/klyro-store.json`, seeded automatically from `server/seedData.ts`)

## Installation & Running

**Prerequisites:** Node.js 18+ and npm.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run in development mode** (Express API + Vite middleware on port `3000`):
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

3. **Run in production mode:**
   ```bash
   npm run build
   NODE_ENV=production npm start
   ```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Express + Vite development server on port `3000` |
| `npm run lint` | Run TypeScript typechecking (`tsc --noEmit`) |
| `npm run build` | Build client assets (`dist/`) and bundle backend (`server.js`) |
| `NODE_ENV=production npm start` | Serve built production app via Node |
| `npm run clean` | Remove `dist/` and `server.js` build artifacts |

## Key API Endpoints

- `GET /api/v1/health` — API health check
- `GET /api/v1/store` — Full catalogue, categories, lab updates, enquiries, demos, and tickets
- `GET/POST/PATCH/DELETE /api/v1/products` — Hardware catalogue management
- `POST /api/v1/enquiries`, `POST /api/v1/demos`, `POST /api/v1/support` — Lead capture & ticketing
- `POST /api/v1/nexus/checkin` — Simulated KLYRO NEXUS optical QR check-in/check-out endpoint

## Folder Structure

```text
├── index.html              # Document entry & Switzer / Instrument Serif / JetBrains Mono fonts
├── server.ts               # Express API server & Vite dev/static middleware (port 3000)
├── server/
│   └── seedData.ts         # Initial categories, products, updates, enquiries, demos & tickets
├── data/
│   └── klyro-store.json    # Auto-generated local JSON persistence store
├── public/assets/          # Static logo and brand assets
└── src/
    ├── App.tsx             # Client router, global state sync & layout shell
    ├── index.css           # Tailwind v4 theme tokens, Swiss type rules & GPU keyframes
    ├── theme/tones.ts      # Six-accent colour system & studio surface tokens
    ├── types/klyro.ts      # Shared TypeScript domain interfaces
    ├── data/               # Static content blueprints & industry profiles
    ├── components/         # 3D hardware mockups, Ambient layers, Topology, Simulator, Forms
    └── pages/              # 12 application views (Home, NEXUS, Labs, Upcoming, Admin, etc.)
```
