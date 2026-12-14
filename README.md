# Spryzo — Cadence app page

A responsive app details page for **Cadence**, a fictional daily planner and focus timer, built for the **Spryzo** storefront.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Lucide icons
- Instrument Sans / Instrument Serif

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (defaults to `http://localhost:5173`).

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
```

## Configure the install flow

Everything install-related lives in `src/config.ts`:

- `downloadUrl` / `downloadFileName` — where the real package is hosted.
- `demoMode` — `true` simulates the transfer with a progress bar and toasts; `false` hands the download to the browser.
- `downloadDuration` — length of the simulated transfer.
- `storageKey` / `wishlistKey` — localStorage keys for installed and wishlisted state.

## Storefront content

All app copy, screenshots metadata, reviews, release notes, permissions, and similar apps live in `src/data/app.ts`. Screenshots and app artwork are hand-built SVG/CSS components, so the page works fully offline and at any resolution.

## Brand assets

- `public/spryzo-logo.png` — primary wordmark on light surfaces
- `public/spryzo-logo-white.png` — wordmark for dark surfaces
- `public/spryzo-icon.png` — favicon / app tile
