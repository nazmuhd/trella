# Trello — Personal

[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0--or--later-3DA639?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/nazmuhd/trello-personal?style=flat-square)](https://github.com/nazmuhd/trello-personal/releases)
[![Runtime requests](https://img.shields.io/badge/runtime%20requests-zero-success?style=flat-square)](#)
[![pnpm](https://img.shields.io/badge/pnpm-12.16.1-F69220?style=flat-square)](https://pnpm.io)

**Offline-first personal kanban — no backend, no CDN.**

A single-user Trello-style board that runs entirely in the browser. Markup, scripts, styles, drag & drop and fonts are all local, so the app makes **zero network requests** at runtime and works from a plain folder.

![Board view](docs/screenshots/board.png)

## Screenshots

| Card | Automation |
|---|---|
| ![Card modal](docs/screenshots/card.png) | ![Automation rules](docs/screenshots/automation.png) |

| Calendar | Dark theme |
|---|---|
| ![Calendar view](docs/screenshots/calendar.png) | ![Dark theme](docs/screenshots/dark.png) |

## Run it

**Just open it** — double-click `trello.html`. Everything works from `file://`, including attachments.

**Or serve it** (recommended — enables the service worker / installable PWA):

```powershell
pnpm serve        # http://127.0.0.1:3000/trello.html
```

Once served, Chrome/Edge offer "Install" in the address bar and the app keeps working offline.

## Tooling

Tailwind CSS **v4** is compiled ahead of time, **Sortable comes from the pnpm package**, and the **fonts are self-hosted** — the app makes no network requests at all.

```powershell
pnpm install      # installs deps, then runs postinstall → vendors Sortable
pnpm build        # vendor Sortable + fonts (if missing) + rebuild tailwind.css
pnpm watch:css    # rebuild CSS on change while you edit
pnpm vendor:fonts --force   # re-download the woff2 files from Google
pnpm serve        # local static server
```

`pnpm install` runs `scripts/vendor-sortable.mjs` (postinstall), which copies `node_modules/sortablejs/Sortable.min.js` → `vendor/sortable.min.js`. pnpm skips lifecycle scripts when the install is already up to date, so after upgrading Sortable run `pnpm build` (or `pnpm vendor:sortable`) to refresh the copy.

`scripts/vendor-fonts.mjs` downloads Inter and Google Sans (latin + latin-ext) into `vendor/fonts/` and writes `fonts.css`. It skips when `fonts.css` already exists, so `pnpm build` stays offline-friendly.

Re-run `pnpm build:css` after adding new Tailwind classes to `trello.html` or `app.js` — only those two files are scanned (`@source` in `tailwind.src.css`).

## Files

| File | Purpose |
|---|---|
| `trello.html` | App shell and all panels |
| `app.js` | All logic (views, storage, sync, automation) |
| `styles.css` | Design system + custom component styles |
| `tailwind.src.css` | **Tailwind v4 entry**: `@import`, `@source`, `@theme` tokens |
| `tailwind.css` | **Generated** — do not edit by hand |
| `fonts.css` | **Generated** `@font-face` rules pointing at `vendor/fonts/` |
| `vendor/fonts/*.woff2` | **Generated** Inter + Google Sans (latin, latin-ext) |
| `vendor/sortable.min.js` | **Generated** — copied from `node_modules/sortablejs` (no CDN) |
| `scripts/vendor-sortable.mjs` | Vendoring step, runs on `postinstall` |
| `scripts/vendor-fonts.mjs` | Font vendoring step (`pnpm vendor:fonts`) |
| `manifest.webmanifest`, `sw.js`, `icon.svg` | PWA bits |
| `serve.mjs` | Tiny static server (no dependencies) |
| `docs/screenshots/` | Images used in this README |
| `LICENSE` | GNU AGPL v3.0 or later |

## Where your data lives

* Board JSON → `localStorage["trello-personal-v4"]`
* Attachments, image covers, snapshots → IndexedDB (`trello-personal`)
* Reminder log → `localStorage["tp-notified"]`
* Optional folder sync → `trello-board.json` in a folder you pick

Old data (v3 / v1 formats) is migrated automatically on first load.

## Features

**Views** — Board · Upcoming · Calendar · Timeline · Table (inline edit) · Dashboard.
**Boards** — multiple boards, favourites, per-board backgrounds, board templates, delete/duplicate.
**Cards** — labels, colour strip, emoji stickers, colour or image covers (upload, or any image attachment "use as cover"), custom fields, comments with Markdown + emoji reactions, attachments (drop anywhere on a card, or paste a screenshot), multiple checklists with per-item due dates, drag-reorder items, convert checklist → cards, recurring cards (daily/weekly/monthly).
**Find** — full-text search with operators (`label:`, `list:`, `due:`, `created:7d`, `edited:today`, `moved:7d`, `is:done`, `is:archived`, `has:attachment`), saved searches, live filters + saved filters.
**Bulk** — multi-select (Ctrl+Click, X, or swipe right), bulk move/label/colour/due/archive/delete, multi-card drag, and a board-tinted action bar.
**Automation** — rules on create / on move / on schedule (runs when the app opens), version snapshots with restore, activity feed, WIP limits, card aging.
**Data** — CSV / Markdown / JSON export (JSON embeds attachments), JSON import, **Trello board-export import**, print/PDF, folder sync, due reminders, storage meter + prune.
**Quality** — undo/redo with inline "Undo" toasts, keyboard navigation (arrows, Enter, keys 1–6), focus-trapped drawers, custom listboxes, centred confirm dialogs, responsive layout with a mobile bottom-sheet card modal, progressive card rendering, storage-quota meter, English / Bahasa Melayu UI.

## Honest limits

* No real-time collaboration, sharing or permissions — it is a single-user app.
* Reminders only fire while the app is open (browser limitation without a push server).
* Folder sync needs a Chromium browser and a user gesture to grant the directory.
* `localStorage` holds the board JSON, so a very large board (>5 MB of text) would hit the quota; attachments are unaffected (they live in IndexedDB).
* Fonts are self-hosted for **latin + latin-ext** only, to keep the repo ~600 KB. Other scripts fall back to the system font stack (re-run `pnpm vendor:fonts --force` after editing the subset list in `scripts/vendor-fonts.mjs`).

## Version

Current release: **v1.0.0** — see [releases](https://github.com/nazmuhd/trello-personal/releases).

## License

Licensed under the **GNU Affero General Public License v3.0 or later** (AGPL-3.0-or-later). See [LICENSE](LICENSE) for the full text.

Because this is a web application, the AGPL's network clause applies: if you run a modified version and let other people use it over a network, you must offer them the corresponding source.
