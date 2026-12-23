# TierGrow

Interactive vertical garden tower planner — organize tiers, pocket layouts, colors, harvests, and care schedules.

**Live app:** https://tiergrow.garden/

## Features
- **Multi-tower planning** — Manage Original 4/5-tier, Leaf 5/7-tier, or custom stacks (6 pockets per tier) with preset and custom per-tier colors and labels.
- **3D & top-down views** — Spinnable Three.js tower (lazy-loaded & code-split) plus a circular top-down tier carousel with swap, reorder, quick-plant, and undo.
- **Plant catalog & varieties** — Searchable catalog with seed varieties, custom entries, days-to-harvest countdown, companion tips, crop rotation hints, frost dates, and placement warnings.
- **Care log & tools** — Watered / Fed / Rotate 90° tracking with overdue alerts, IndexedDB pocket photos, seed shopping list, upcoming harvests & `.ics` export, printable pocket map, season snapshots, starter templates, dark mode, JSON backup/import, and shareable URL-hash links.
- **Two-way Google Sheets sync** — OAuth sign-in via Google Identity Services to create, push, auto-sync, and pull plans from your Google Sheet (plus styled copy-paste, CSV export/import, and published CSV URL import).
- **Offline PWA** — Installable manifest and auto-versioned service worker caching the app shell for offline garden use.

## Local Development
```bash
npm install
npm run dev
```

To enable one-click Google Sheets sign-in locally, create a `.env.local` file with your Web OAuth Client ID (with `http://localhost:5173` added to Authorized JavaScript origins):

```bash
VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
# Optional: shows a "Support This Project" link in the footer
# VITE_SUPPORT_URL=https://ko-fi.com/yourhandle
# Optional: enables cookieless Umami analytics & feature event counts in production
# VITE_UMAMI_WEBSITE_ID=your-umami-website-id
```

## Scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | Run TypeScript typechecking (`tsc --noEmit`) |
| `npm test` | Run Vitest unit tests |

## Deployment
Pushes to `main` automatically run `.github/workflows/deploy.yml` to typecheck, test, build with `VITE_GOOGLE_CLIENT_ID` (and optional `VITE_SUPPORT_URL` / `VITE_UMAMI_WEBSITE_ID`) from GitHub Actions repository variables, and deploy to `https://tiergrow.garden/` via GitHub Pages.

*Unofficial planner compatible with GreenStalk® vertical planters. Not affiliated with or endorsed by GardenWell Inc.*
