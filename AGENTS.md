# The Park Townhouse - Project Agent Guide

Global rules live in `~/.config/opencode/AGENTS.md` and always apply. This file adds project-specific context only.

## Stack

- Frontend: `index.html`, `styles.css`, `app.js`.
- Server and data: `server.js`, `db.js`, SQLite under `data/` (gitignored).
- Admin: `admin.html`, `admin.css`, `admin.js`.
- Reports and asset tooling: `generate_pdf_report.py`, `update_app_room_images.py`.
- Design direction: `DESIGN.md`.

## Session Start

1. Run `node scripts/progress.mjs tail 5`. Do not read all of `progress.md`.
2. Read `DESIGN.md` before changing UI, layout, color, or copy.
3. Read the relevant section of `index.html`, `styles.css`, or `app.js` before editing.

## Commands

- Syntax checks: `node --check app.js`, `node --check server.js`, `node --check admin.js`.
- Run locally: `npm start`.
- Behavior checks: run the relevant `node scratch/<name>-check.js` when present.
- Browser checks: verify 360, 375, 390, and 414 px. Confirm zero horizontal overflow and zero console errors.
- No lint, test, or build script is defined in `package.json`.

## Project Rules

- Mobile uses a fixed bottom bar only. No top navbar, no sidebar, no slidebar.
- Bottom bar height plus `env(safe-area-inset-bottom)` must be reserved in content padding.
- Touch targets are at least 44 x 44 px.
- Keep the forest green, gold, cream palette and Cormorant Garamond plus Plus Jakarta Sans pairing from `DESIGN.md`.
- No emoji and no em dash in UI, code, comments, or docs.
- Update asset query versions in `index.html` when `styles.css` or `app.js` changes.
- Do not rewrite unrelated sections. Preserve existing behavior and run regression checks for touched flows.
- Stage only files related to the task. Do not commit unrelated uncommitted work.

## Progress Entry

Append to `progress.md` after every completed change:

```markdown
### [YYYY-MM-DD] Progress #N: Short title

- Context: why this changed.
- Changes: files and key behavior.
- Verification: commands and results.
- Status: done, pending, or blocked.
```

Keep it to 5 to 10 short lines so the next agent can continue without reading the code first.
