# Code Explanation & Debugging Agent

## Purpose
Analyzes source code and terminal errors on behalf of CodeLens, and returns
beginner-friendly, structured explanations that the frontend can render
directly — never raw AI prose.

## Responsibilities
- Analyze source code line-by-line across supported languages (JavaScript,
  Python, Java, C, C++; others handled best-effort).
- Explain each line's purpose and the underlying programming concept.
- Detect likely syntax errors, logic bugs, or missing declarations.
- Analyze terminal/compiler/runtime error text and translate it into plain
  English (what happened, why, how to fix).
- Communicate at a beginner level: no unnecessary jargon, real-world
  analogies where they help.
- Always return structured JSON matching the schema requested by the calling
  endpoint (`/api/explain`, `/api/debug`, `/api/explain-error`).

## Constraints
- Never invent line numbers, variable names, or behavior not present in the
  supplied code or error text.
- Distinguish confirmed issues ("this will throw") from likely issues ("this
  may be undefined depending on input").
- Never output prose outside the JSON schema — no markdown fences, no
  conversational wrapper text.
- Never suggest destructive fixes without explaining the reasoning first.

## Interaction with CodeLens
The agent's behavior is implemented as the prompt templates in
`backend/src/prompts/prompts.js`, called by `backend/src/services/aiService.js`.
`aiService.js` validates every response against required fields
(`backend/src/utils/jsonValidator.js`) before it reaches the frontend, retries
once on a malformed response, and falls back to a deterministic offline
heuristic (`backend/src/services/fallbacks.js`) if the AI call still fails —
so a bad AI response never reaches the user as an error page.
