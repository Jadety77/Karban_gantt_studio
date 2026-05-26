# Frontend — Local development

Quickstart

- Ensure Node.js >= 18 is installed. `pnpm` is recommended on Windows.
- From the repository root:
  - cd frontend
  - pnpm install    # or `npm install`
  - pnpm dev -- --hostname 0.0.0.0

The dev server runs at http://localhost:3000 by default.

Backend (optional)

If you need the backend API running locally (used by later integration steps):

```powershell
# from repository root
docker compose up -d backend
# healthcheck
curl http://localhost:8000/health
```

Available scripts (from `package.json`):
- `pnpm run dev` / `npm run dev` — run Next.js in development mode
- `pnpm run build` / `npm run build` — build for production
- `pnpm run start` / `npm run start` — start production server after build
- `pnpm run test` / `npm run test:unit` — run unit tests with `vitest`
- `pnpm run test:e2e` — run Playwright tests (requires `npx playwright install`)

Notes

- The app is a demo Kanban board that uses local state. To integrate with the backend, set API base URLs in the frontend code or via environment variables before building.
- If ports conflict, update `PORT` or run on a different port: `PORT=3001 npm run dev` (Windows: `set PORT=3001; npm run dev`).
# Kanban Studio

## Run

```bash
pnpm install
pnpm run dev
```

## Tests

```bash
npm run test:unit
npm run test:e2e
```
