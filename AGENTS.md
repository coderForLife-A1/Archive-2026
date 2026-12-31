# AGENTS.md — 2026 Personal Archive

## Goal
Build a fast, static, zero-cloud personal archive for 2026 and 2027 goals (DEV New Year Challenge), deployed on Vercel.

## Stack
- React + Vite
- Tailwind CSS v4
- `lucide-react` for icons
- Static JSON data (`src/data/archive_2026.json`) — NO backend, NO external API calls, NO auth.

## Design Direction
- Brutalist-minimalist dark terminal aesthetic (`#0a0a0a` background, `#141414` cards, `#262626` borders, crisp monospace accents for metadata/dates, clean sans-serif for body copy).
- High contrast, zero generic purple/neon AI gradients, zero bloat animations.
- Fully responsive (mobile + desktop).

## Rules
- Clean, concise, human-readable code without unnecessary comments.
- Prefix custom state/helper variables where natural if helpful, keep components modular.
- Every project card must show a `status` badge (`Shipped`, `WIP`, or `Archived`) and clicking opens a detail modal with stack, summary, and an honest `friction` note ("What broke / What's unfinished").
- Keep all data strictly inside `src/data/archive_2026.json`. Do not hardcode project lists in JSX.