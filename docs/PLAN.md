# Project Plan (Enriched)

This document expands the original high-level plan into explicit substeps, checklists, tests and success criteria for each part of the MVP.

## Part 1: Plan — Goal
Produce a detailed implementation plan for Parts 2–10, include per-part checklists, tests, and success criteria. Create `frontend/AGENTS.md` describing the existing frontend code. Obtain user sign-off before implementing code changes beyond scaffolding.

Checklist
- [ ] Expand each Part below into executable substeps (this file)
- [ ] Create `frontend/AGENTS.md` describing current frontend structure and run instructions
- [ ] Add acceptance tests and success criteria for each Part
- [ ] Get user review and explicit sign-off on this plan

Success criteria
- The plan contains clear substeps for each Part with expected tests and artifacts.
- The `frontend/AGENTS.md` accurately documents the frontend files to allow backend and Docker work to proceed with minimal surprises.
- User confirms the plan and gives permission to proceed to Part 2.

## Part 2: Scaffolding — Goal
Create a minimal FastAPI backend, Dockerfile(s), and start/stop scripts that verify static asset serving and a simple API endpoint.

Substeps
- [ ] Create `backend/` FastAPI app with a health route (`GET /health`) and a sample route (`GET /hello`) returning static HTML.
- [ ] Add a `Dockerfile` for the backend and a `docker-compose.yml` (optional) to run backend and frontend together.
- [ ] Add `scripts/start.*` and `scripts/stop.*` for Windows and Unix to build and run the container(s).
- [ ] Ensure the container reads `.env` from repo root for `OPENROUTER_API_KEY` (no key embedded in repo).

Basic tests & success criteria
- Health endpoint returns 200 with JSON `{"status":"ok"}`.
- `GET /hello` returns `Hello, world` HTML and is reachable from inside container and host via mapped port.
- Start/stop scripts run without interactive prompts and exit with zero status.

## Part 3: Add in Frontend — Goal
Integrate the existing Next.js frontend so it can be run and tested during development. For MVP we will run Next.js separately in the container and proxy to it.

Substeps
- [ ] Confirm `frontend/package.json` scripts: `dev`, `build`, `start`.
- [ ] Add developer README for running the frontend locally (dev mode).
- [ ] Verify the demo Kanban board loads at `/` when frontend is running.

Tests & success criteria
- `npm run dev` launches without missing-dependency errors.
- The Kanban UI loads in browser and unit tests in `frontend` run (if present) via `npm test` or `vitest`.

## Part 4: Fake user sign-in — Goal
Add a simple auth layer requiring the hardcoded credentials (`user`/`password`) before showing the Kanban.

Substeps
- [ ] Implement a login flow in frontend that POSTs to backend `/login` (backend returns a session cookie or in-memory token).
- [ ] Backend implements `/login` that validates `user`/`password` and returns 200 with a token or sets a cookie.
- [ ] Frontend stores session and blocks access to Kanban when not logged in.
- [ ] Add logout route to clear session.

Tests & success criteria
- Login with `user`/`password` succeeds and displays Kanban.
- Bad credentials show an error and do not reveal the Kanban.
- Session persists for the duration of the browser session.

## Part 5: Database modeling — Goal
Design a normalized SQLite schema for `boards`, `columns`, and `cards` that supports a single board per user and efficient updates.

Proposed schema (normalized)
- `users` (id, username, password_hash)
- `boards` (id, user_id, title, created_at)
- `columns` (id, board_id, title, position)
- `cards` (id, column_id, title, description, position, metadata JSON, created_at, updated_at)

Substeps
- [ ] Finalize schema and create SQL migration or creation script executed at backend startup if DB missing.
- [ ] Provide a minimal `db_init` routine that creates tables and an example seed for the single user.

Tests & success criteria
- DB file created if missing and contains tables above.
- Creating, updating, and deleting columns/cards works via backend unit tests.

## Part 6: Backend API — Goal
Expose CRUD API routes for boards/columns/cards and user login. Implement simple authorization checks for the hardcoded user.

Essential routes
- `POST /login` — validate credentials
- `GET /board` — return board + columns + cards for authenticated user
- `POST /columns` — create column
- `PUT /columns/:id` — update column (title/position)
- `POST /cards` — create card
- `PUT /cards/:id` — update card
- `DELETE /cards/:id` — delete card

Substeps
- [ ] Implement routes using FastAPI and pydantic models.
- [ ] Add unit tests for route behavior using `pytest` and `httpx` test client.

Tests & success criteria
- API routes return expected status codes and JSON payloads for valid and invalid inputs.
- Backend unit tests run via `pytest` and pass locally.

## Part 7: Frontend + Backend Integration — Goal
Have the frontend call backend APIs for persistence and state changes.

Substeps
- [ ] Replace local-only state updates in the frontend with calls to backend endpoints.
- [ ] Implement optimistic UI updates where appropriate and refresh state on success.
- [ ] Add integration tests (playwright or similar) to verify end-to-end flows: login -> view board -> move card -> persist change.

Tests & success criteria
- End-to-end flow completes in CI/dev: card moved in UI is persisted in DB and visible after page refresh.

## Part 8: AI connectivity — Goal
Verify backend can call OpenRouter using `OPENROUTER_API_KEY` from `.env` and receive responses.

Substeps
- [ ] Add a lightweight OpenRouter client to backend that wraps an HTTP POST to the API.
- [ ] Add a test endpoint `POST /ai/test` that sends a trivial prompt like "What is 2+2?" and returns the model's reply.

Tests & success criteria
- `POST /ai/test` returns a JSON object containing the model reply and status 200.
- The backend logs API errors clearly but does not crash if the key is missing (returns 502 or 503).

## Part 9: Structured AI integration — Goal
Send the current Kanban JSON plus the user's question (and conversation history) to the model and parse Structured Outputs that may include Kanban updates.

Substeps
- [ ] Define a strict JSON schema for AI Structured Outputs: { response: string, updates?: [{ action, card, column, details }] }
- [ ] Implement backend route `POST /ai/assist` which sends board + convo to model and validates the structured response.
- [ ] If the response contains updates, apply them transactionally to the DB and return the updated board.

Tests & success criteria
- Structured AI responses are validated and applied correctly in unit tests.
- Malformed responses are rejected and return a safe error to the frontend.

## Part 10: UI Chat Widget — Goal
Add an AI chat sidebar allowing users to converse with the model and (optionally) accept Kanban updates suggested by the model.

Substeps
- [ ] Implement a collapsible chat sidebar in the frontend UI.
- [ ] Chat messages are sent to `POST /ai/assist` and responses displayed in the sidebar.
- [ ] If the model suggests board updates, present a confirmation UI before applying them.

Tests & success criteria
- Chat messages and responses flow correctly end-to-end.
- Suggested updates are shown with a preview and only applied after user confirmation.

---

Next actions
- Implement Part 2 scaffolding after user approves this enriched plan.
- I will produce `frontend/AGENTS.md` (created alongside this plan) documenting the frontend; review it and confirm accuracy.
