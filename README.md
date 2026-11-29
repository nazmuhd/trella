# Trello — Personal

[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0--or--later-3DA639?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/nazmuhd/trello-personal?style=flat-square)](https://github.com/nazmuhd/trello-personal/releases)
[![Runtime requests](https://img.shields.io/badge/runtime%20requests-zero-success?style=flat-square)](#)
[![pnpm](https://img.shields.io/badge/pnpm-12.16.1-F69220?style=flat-square)](https://pnpm.io)

**Offline-first personal kanban — no backend, no CDN.**

A single-user Trello-style board that runs entirely in the browser. Everything is local, so it makes **zero network requests** at runtime and works from a plain folder.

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

Once served, Chrome/Edge offer "Install" in the address bar and the app keeps working offline. Rebuild styles after editing with `pnpm build`.

## Where your data lives

* Board JSON → `localStorage["trello-personal-v4"]`
* Attachments, image covers, snapshots → IndexedDB (`trello-personal`)
* Reminder log → `localStorage["tp-notified"]`
* Optional folder sync → `trello-board.json` in a folder you pick

Old data (v3 / v1 formats) is migrated automatically on first load.

## Features

- [x] Six views — board, upcoming, calendar, timeline, table, dashboard
- [x] Multiple boards, favourites, backgrounds, board templates
- [x] Cards with labels, colour strips, stickers and covers
- [x] Multiple checklists, per-item due dates, drag ordering, convert to cards
- [x] Attachments by drag-drop or paste, any image usable as the cover
- [x] Custom fields, Markdown comments, emoji reactions
- [x] Recurring cards — daily, weekly, monthly
- [x] Search operators, saved searches, live and saved filters
- [x] Multi-select bulk actions and multi-card drag
- [x] Automation rules on create, on move, or on a schedule
- [x] Version snapshots with restore, plus an activity feed
- [x] Import Trello exports; export JSON, CSV, Markdown, PDF
- [x] Undo/redo, keyboard navigation, WIP limits, card aging
- [x] Dark mode, installable PWA, mobile bottom-sheet card view
- [x] English and Bahasa Melayu

## Honest limits

* Single-user only — no collaboration, sharing or permissions.
* Reminders fire only while the app is open.
* Folder sync needs a Chromium browser.
* `localStorage` holds the board JSON (~5 MB cap); attachments live in IndexedDB.
* Fonts are self-hosted for latin + latin-ext only.

## Version

Current release: **v1.0.0** — see [releases](https://github.com/nazmuhd/trello-personal/releases).

## License

Licensed under the **GNU Affero General Public License v3.0 or later** (AGPL-3.0-or-later). See [LICENSE](LICENSE) for the full text.

Because this is a web application, the AGPL's network clause applies: if you run a modified version and let other people use it over a network, you must offer them the corresponding source.
