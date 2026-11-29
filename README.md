# Bed & Row — Square Foot Garden Planner

A visual planner for [square foot gardening](https://www.squarefootgardening.org/): lay out 4×4 foot beds, combine or split squares, plant them with spacing-accurate dot layouts, and get a plant list and planting schedule for the whole garden.

## Getting started

```bash
npm install
npx prisma migrate deploy   # creates dev.db and applies the schema
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Data is stored locally in a SQLite file (`dev.db`) via Prisma — everything you plan is saved automatically and persists across restarts.

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Prisma + SQLite (`@prisma/adapter-better-sqlite3`) for local persistence
- shadcn/ui (Base UI) for interactive primitives
- Server Actions for all reads/writes — see `src/lib/actions.ts`

Vegetable spacing and timing data (from the square foot gardening method) lives in `src/lib/vegetables.ts`.

## Notes for a future online deployment

This uses a local SQLite file, which is ideal for running on your own machine but won't work as-is on serverless hosts like Vercel (ephemeral filesystem). If you want to put this online later, swap the Prisma datasource/adapter for a hosted Postgres database (e.g. via the Vercel Marketplace) — the schema and Server Actions won't need to change.
