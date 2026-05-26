Frontend AGENTS — Frontend structure and run instructions
=================================

Overview
- The frontend is a Next.js 16 app located at the repository `frontend/` folder.
- Key UI pieces: Kanban board and components under `src/components/`.

Important files
- `package.json`: dev/build/start/test scripts.
- `src/app/`: Next.js app routes (`page.tsx`, `layout.tsx`, `globals.css`).
- `src/components/`: `KanbanBoard.tsx`, `KanbanCard.tsx`, `KanbanColumn.tsx`, `NewCardForm.tsx`, and tests.
- `src/lib/kanban.ts`: kanban helper logic and unit tests.
- `public/`: static assets.

Scripts
- Start development server:
  - `pnpm run dev` (recommended) or `npm run dev` — runs `next dev`.
- Build and start production:
  - `pnpm run build` then `pnpm run start`.
- Tests:
  - `pnpm run test` or `pnpm run test:unit` — runs `vitest` unit tests.
  - `pnpm run test:e2e` — runs Playwright tests (requires `npx playwright install`).

Notes on pnpm and builds
- `pnpm` is recommended for faster installs and better disk usage. On first install pnpm may prompt to approve native build scripts (esbuild, sharp); run `pnpm approve-builds --all` to allow them or follow prompts.
- If you see network timeouts when installing, try increasing fetch timeout or use a registry mirror:

```powershell
pnpm config set registry https://registry.npmmirror.com/
pnpm install --fetch-timeout=1800000 --fetch-retries=5 --network-concurrency=1
```

Local dev notes
- Node.js >=18 is recommended. From project root run:
  - `cd frontend`
  - `npm install`
  - `npm run dev`
- The app serves at `http://localhost:3000` by default.
- When integrating with the backend, proxy or set API base URLs in the frontend environment variables.

Tests
- Unit tests use `vitest` and are located next to source files.
- E2E tests use Playwright; run `npx playwright install` once to install browser binaries before running `npm run test:e2e`.

Contact
- For backend integration and Docker instructions, see repository `docs/PLAN.md` and `backend/`.
# Frontend AGENTS.md

Purpose
This file documents the existing Next.js frontend structure so backend and DevOps work can proceed with context.

Run / dev commands
- Start dev server: `npm run dev` (runs `next dev`)
- Build: `npm run build` (runs `next build`)
- Start production server: `npm run start` (runs `next start`)
- Unit tests: `npm run test:unit` (uses `vitest`)
- E2E tests: `npm run test:e2e` (uses `playwright`)

Where to look
- `src/app/layout.tsx` and `src/app/page.tsx` — Next.js app shell and the page that mounts the Kanban demo.
- `src/app/globals.css` — global CSS (Tailwind + custom styles may be present).

Core components
- `src/components/KanbanBoard.tsx` — main board component that composes columns and cards.
- `src/components/KanbanColumn.tsx` — renders a column and its cards.
- `src/components/KanbanCard.tsx` — card UI and edit behaviors.
- `src/components/KanbanCardPreview.tsx` — compact card preview used in lists or drag layers.
- `src/components/NewCardForm.tsx` — UI to create a new card.

Client-side logic / utils
- `src/lib/kanban.ts` — contains helper functions and model-level logic used by components and tests.

Tests
- Unit tests: `src/lib/kanban.test.ts`, `src/components/KanbanBoard.test.tsx` — use `vitest` and `@testing-library/react`.
- E2E tests: located under `tests/` and configured with Playwright in `playwright.config.ts`.

Notes & guidance
- The frontend is currently a self-contained demo. For integration with the backend we will:
  - Replace local/mock persistence calls with calls to the backend API (Part 7).
  - Add guarded routes for the login flow (Part 4).
  - Add an AI sidebar component later (Part 10).
- The project uses Next 16 and React 19; verify compatibility when adding server-side code.

If anything here is inaccurate or you want a different level of detail (API reference, props list for each component), tell me and I will expand.
