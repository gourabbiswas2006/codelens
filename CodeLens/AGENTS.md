# AGENTS.md — CodeLens Operational Rules

Rules for anyone (human or AI) modifying this codebase:

1. **Preserve the architecture.** Frontend talks only to the backend REST
   API (`/api/explain`, `/api/debug`, `/api/explain-error`, `/health`).
   Never call an AI provider directly from `frontend/`.
2. **Protect secrets.** `GEMINI_API_KEY` and any future provider key live
   only in `backend/.env` (gitignored). Never log or return them in a
   response.
3. **Maintain API contracts.** If a response shape must change, update it in
   `backend/src/prompts/prompts.js`, `backend/src/services/fallbacks.js`,
   and the corresponding frontend component together — the three must stay
   in sync.
4. **Validate AI responses.** Never pass raw AI output straight to the
   client. All AI calls go through `aiService.js`, which validates required
   fields and falls back to a deterministic offline response on failure.
5. **Test changes.** Run `npm test` (backend) before committing. Tests must
   pass without a real `GEMINI_API_KEY` — they exercise the fallback path.
6. **Don't break existing functionality.** The three MVP features (Explain,
   Debug, Explain Error) must keep working end-to-end after any change.
7. **Update documentation.** Keep `README.md` and `ARCHITECTURE.md` accurate
   when endpoints, env vars, or the project structure change.
8. **Maintain CI.** `.github/workflows/ci.yml` must pass without real AI
   credentials.
9. **Avoid unnecessary dependencies.** Prefer Node's built-in `test` runner
   and small, focused packages over heavy frameworks, per the MVP scope.
10. **Prioritize MVP reliability** over adding new features (see
    "Future Features" in `ARCHITECTURE.md`).
