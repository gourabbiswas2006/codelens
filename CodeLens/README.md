# CodeLens

> "Don't just run your code. Understand it."

CodeLens is a beginner-friendly developer productivity app that explains
code line-by-line, debugs errors with real explanations (not just fixed
code), and translates intimidating terminal output into plain English.

## Features
1. **Explain Code** (`POST /api/explain`) — line-by-line breakdown with
   concept tags and optional analogies.
2. **Debug Code** (`POST /api/debug`) — finds the likely bug, explains what
   happened / why / how to fix it, highlights the line in the editor.
3. **Explain Error** (`POST /api/explain-error`) — paste a terminal error,
   get a plain-English translation.

Every AI-backed feature has a deterministic offline fallback, so the app is
fully usable (and testable in CI) without a Gemini API key.

## Project structure
```
CodeLens/
├── backend/     Node.js + Express REST API, Gemini integration
├── frontend/    React + Vite + Tailwind + Monaco Editor
├── agents/      Custom hackathon agent definition
├── skills/      Custom hackathon skill definition
├── .github/     CI workflow
├── .vscode/     Editor tasks/launch config
├── AGENTS.md, AGENTS_AND_SKILLS.md, ARCHITECTURE.md
```

## Quick start

### Prerequisites
- Node.js 18+
- (Optional) A Gemini API key — the app works without one, using offline
  fallback responses.

### Install & run
```bash
npm install          # installs both backend/ and frontend/ (npm workspaces)
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# edit backend/.env and add GEMINI_API_KEY if you have one

npm run dev           # starts backend (port 5000) + frontend (port 5173)
```
Open http://localhost:5173.

If `npm run dev` at the root doesn't work in your setup, run each side
separately:
```bash
npm run dev:backend    # or: cd backend && npm run dev
npm run dev:frontend   # or: cd frontend && npm run dev
```

### Test / lint / build
```bash
npm test               # backend tests (Node's built-in test runner, no AI key needed)
npm run lint            # eslint on both backend and frontend
npm run build           # production frontend build (dist/)
```

## Environment variables
**backend/.env**
```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
AI_PROVIDER=gemini
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.6-flash
```

**frontend/.env**
```
VITE_API_URL=
```
Leave `VITE_API_URL` empty in development — Vite's dev server proxies
`/api/*` to `http://localhost:5000` (see `frontend/vite.config.js`). Set it
explicitly if you deploy frontend and backend to different origins.

## Troubleshooting
- **"Could not reach the CodeLens backend"** — make sure `npm run dev:backend`
  is running on port 5000, or that `VITE_API_URL` points at the right host.
- **CORS errors in production** — set `CLIENT_URL` in `backend/.env` to your
  deployed frontend origin.
- **AI responses look generic** — you're on the offline fallback path; add a
  valid `GEMINI_API_KEY` to `backend/.env` and restart the backend.

## GitHub Actions
`.github/workflows/ci.yml` runs on every push/PR: backend tests (no real AI
key required) and a frontend production build.
