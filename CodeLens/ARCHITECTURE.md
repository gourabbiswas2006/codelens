# CodeLens Architecture

**Tagline:** "Don't just run your code. Understand it."

## 1. System overview
CodeLens has three core capabilities, each backed by its own REST endpoint:
1. **Explain Code** (`POST /api/explain`) — line-by-line explanation.
2. **Debug Code** (`POST /api/debug`) — finds and explains the likely bug.
3. **Explain Error** (`POST /api/explain-error`) — translates terminal
   output into plain English.

## 2. Architecture diagram

```mermaid
flowchart LR
  User --> React["React + Vite Frontend"]
  React -->|REST /api| Express["Express Backend"]
  Express --> Validator["Input Validator"]
  Validator --> AIService["aiService.js"]
  AIService -->|configured| Gemini["Gemini API"]
  AIService -->|not configured / call fails| Fallback["Offline Heuristic Fallback"]
  Gemini --> AIService
  AIService --> Express
  Express --> React
```

## 3. Technology stack
- **Frontend:** React 18, Vite, Tailwind CSS, Monaco Editor
  (`@monaco-editor/react`), lucide-react icons.
- **Backend:** Node.js, Express, `@google/genai` (Gemini), helmet, cors,
  express-rate-limit.
- **Testing:** Node's built-in `node:test` runner against an in-process
  Express app — no real AI credentials required.
- **CI:** GitHub Actions — separate backend test job and frontend build job.

## 4. Backend structure
```
backend/
├── src/
│   ├── routes/api.js            # GET /health, POST /api/{explain,debug,explain-error}
│   ├── controllers/codeController.js
│   ├── services/
│   │   ├── aiService.js         # orchestrates provider call, validation, fallback
│   │   ├── fallbacks.js         # deterministic offline responses
│   │   └── providers/geminiProvider.js
│   ├── middleware/{errorHandler.js, rateLimiter.js}
│   ├── validators/inputValidator.js
│   ├── prompts/prompts.js
│   ├── utils/jsonValidator.js
│   ├── app.js                   # Express app factory (used by tests too)
│   └── server.js                # entrypoint
└── tests/api.test.js
```

## 5. API contract
### POST /api/explain
Request: `{ "language": "javascript", "code": "...", "level": "beginner" }`
Response: `{ "success": true, "language", "summary", "difficulty", "keyConcepts", "explanations": [{ "line", "code", "explanation", "concept", "difficulty" }] }`

### POST /api/debug
Request: `{ "language": "javascript", "code": "..." }`
Response: `{ "success": true, "hasError", "errorType", "line", "severity", "whatHappened", "whyItHappened", "howToFix", "correctedCode", "confidence" }`

### POST /api/explain-error
Request: `{ "language": "javascript", "error": "..." }`
Response: `{ "success": true, "errorType", "location", "whatHappened", "whyItHappened", "howToFix", "example" }`

### Errors (all endpoints)
`{ "success": false, "message": "...", "errorCode": "INVALID_INPUT | INPUT_TOO_LARGE | RATE_LIMITED | NOT_FOUND | INTERNAL_ERROR" }`

## 6. AI integration & validation
`aiService.js` is the single place that talks to an AI provider. It:
1. Builds a prompt from `prompts.js`.
2. Sends it via the configured provider (`providers/geminiProvider.js`).
3. Parses and validates the JSON response (`utils/jsonValidator.js`),
   retrying once on a malformed response.
4. Falls back to `services/fallbacks.js` if no provider is configured, or
   both attempts fail — the request still succeeds with a deterministic
   response instead of erroring.

Adding a second provider (NVIDIA, OpenRouter, Groq) means adding a sibling
module in `services/providers/` with the same `{ generate, isConfigured }`
interface and a case in `aiService.js`'s `getProvider()`.

## 7. Security
- `helmet` security headers, `cors` scoped to `CLIENT_URL` in production.
- `express-rate-limit` (20 req/min) on the three AI endpoints.
- Request body capped at 1MB; `code` capped at 20,000 chars, error text at
  8,000 chars.
- API keys live only in `backend/.env` (gitignored), never sent to the
  frontend.
- Centralized error handler never leaks stack traces.

## 8. Environment variables
See `backend/.env.example` and `frontend/.env.example`.

## 9. Data flow
Stateless MVP — no database. Each request is analyzed independently; no
code or history is persisted server-side.

## 10. Testing & CI
`backend/tests/api.test.js` spins up the Express app in-process (no network
port dependency beyond an ephemeral local port) and exercises all three
endpoints plus validation and 404 handling, with `GEMINI_API_KEY` unset so
the fallback path is what's actually tested — this is the "mocked AI
response" for CI. `.github/workflows/ci.yml` runs backend tests and a
frontend production build on every push/PR.

## 11. Future features (not in MVP scope)
Code commenting, flowchart generation, deployment checker, one-click deploy,
code quality scoring, request history, additional language support, a VS
Code extension, and a CLI. The backend API is intentionally
frontend-agnostic so a future CLI or VS Code extension can call the same
three endpoints directly.
