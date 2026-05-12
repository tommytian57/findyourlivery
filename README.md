# FindYourLivery

Live aviation monitoring dashboard for tracking aircraft flying in special
liveries. Implements the Figma design
[`Special Liveries Tracking Website`](https://www.figma.com/design/E0FXXA6OyCxlLQDhZEZQkW/Untitled?node-id=1-304&m=dev).

Built with:

- **Vite + React + TypeScript**
- **Tailwind CSS** (dark aviation-inspired theme)
- **Leaflet + react-leaflet** (Esri World Imagery satellite basemap)
- **lucide-react** icons
- Google Fonts: **Inter** (UI + headings), **JetBrains Mono** (tabular / technical labels)

---

## Where are the HTML and CSS files? (for demos / coursework)

Modern React apps are not usually one giant `page.html` file. Split like this:

| What you’d call it | Where it actually lives in this project |
|--------------------|----------------------------------------|
| **HTML shell** — the single page the browser loads, `<head>`, title, fonts | **`index.html`** (project root, next to `package.json`) |
| **CSS** — colors, scrollbar, Leaflet tweaks, `@tailwind` setup | **`src/index.css`** (imported once from `src/main.tsx`) |
| **CSS tokens** — fonts, radius (`rounded-card`, `rounded-input`), shadows | **`tailwind.config.js`** (root) |
| **“HTML” for the UI** — layout, headings, sidebar, buttons (written as JSX) | **`src/App.tsx`** and **`src/components/*.tsx`** |

So: open **`index.html`** and **`src/index.css`** first for your professor. The visible layout is **`App.tsx`** + **`components/`** — that is HTML-like markup, just inside `.tsx` files.

After `npm run build`, compiled assets land in **`dist/`** (`index.html` + hashed `.css` / `.js`); that’s production output, not what you edit day to day.

### Less clutter in the sidebar (Cursor / VS Code)

`node_modules/` has **thousands** of dependency folders — that is normal, but you almost never open it.  
This repo includes **`.vscode/settings.json`**, which **hides from the file explorer** (only — files stay on disk):

- `node_modules/`
- `dist/`
- `.vite/`

Reload the window if the tree does not update (`Developer: Reload Window`). The site still runs the same: `npm install` / `npm run dev` unchanged.

---

## Features

- Full-bleed satellite map with animated flyTo when a livery is selected
- Searchable airport bar (UI stub)
- Coordinate + scale chips overlaid on the map (match Figma)
- Sidebar listing six active special liveries with status, aircraft,
  registration, and departure/arrival details
- Clickable map markers + sidebar cards stay in sync
- Live tracking footer

## Getting started

```bash
npm install
cp .env.example .env.local   # then paste your FR24 token
npm run dev
```

Then open http://localhost:5173.

## FlightRadar24 API setup

The search bar queries a local airport dataset for autocomplete, and once you
select an airport the app fetches live flights around it from the
**FlightRadar24** API (`https://fr24api.flightradar24.com`).

Your API token is kept **server-side only**:

1. Create `.env.local` (already git-ignored):

   ```env
   FR24_API_TOKEN=your_bearer_token_here
   # FR24_API_BASE=https://fr24api.flightradar24.com/api   # optional override
   # FR24_API_VERSION=v1                                    # optional override
   ```

2. Restart the dev server so Vite loads the new env vars.

Under the hood, the frontend only ever calls `/api/fr24/...`. Vite's dev
proxy (configured in `vite.config.ts`) attaches the `Authorization: Bearer
<token>` and `Accept-Version` headers before forwarding to FlightRadar24, so
the secret never reaches the browser bundle.

### Production deployment

For production, do **not** expose `.env.local` to the client. Deploy behind a
tiny Node/serverless function (e.g. a Vercel/Netlify/Cloudflare function)
that performs the same header-injection proxy from `/api/fr24/*` to the
FlightRadar24 base URL.

## Scripts

- `npm run dev` — Start dev server
- `npm run build` — Type-check and produce a production build in `dist/`
- `npm run preview` — Preview the production build locally

## Project structure

```
index.html             # Browser page shell: meta, fonts, <div id="root">
tailwind.config.js     # Theme: colors, font families → Tailwind classes
vite.config.ts         # Dev server + FlightRadar24 API proxy

src/
  main.tsx             # Entry: mounts React app, imports ./index.css
  App.tsx              # App shell: map + sidebar layout
  index.css            # Tailwind directives + Leaflet + custom CSS
  components/
    MapPanel.tsx       # Leaflet map, overlays, airport + live-flight markers
    SearchBar.tsx      # Autocomplete airport search
    Sidebar.tsx        # Brand header, flight groups, footer
    LiveryCard.tsx     # Individual flight card
  data/
    airports.ts        # Airport loading/search helpers
    specialLiveries.ts # Curated special-livery registrations
    airlines.ts        # ICAO → airline names
    aircraftTypes.ts   # ICAO type → readable model names
  lib/
    fr24.ts            # FlightRadar24 API client (via /api/fr24 proxy)
    useSpecialLiveriesAtAirport.ts   # Live data hook + grouping
```
