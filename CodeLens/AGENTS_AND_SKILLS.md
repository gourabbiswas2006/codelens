# Agents & Skills — Index

## Agent: Code Explanation & Debugging Agent
- **File:** `agents/code-explanation-agent.md`
- **Responsibility:** Analyzes code and terminal errors, returns beginner-
  friendly structured JSON for the three MVP endpoints.
- **Implementation:** `backend/src/services/aiService.js` +
  `backend/src/prompts/prompts.js`.

## Skill: Beginner Code Analysis
- **File:** `skills/beginner-code-analysis/SKILL.md`
- **Responsibility:** Defines the step-by-step workflow the agent follows —
  identify language, analyze structure, explain lines, detect errors,
  generate a plain-English explanation, return structured JSON.
- **Implementation:** Mirrored in both the AI prompt flow
  (`aiService.js`) and the offline fallback flow (`fallbacks.js`), so the
  same workflow runs whether or not an AI provider is configured.

## How they interact with CodeLens
```
User request (frontend)
      │
      ▼
Backend route (routes/api.js)
      │
      ▼
Controller validates input (validators/inputValidator.js)
      │
      ▼
aiService.js — implements the agent, following the
Beginner Code Analysis skill's workflow
      │
      ├── AI provider configured → prompt → validate → retry once on failure
      │                                            │
      │                                            ▼ (still fails)
      └── AI provider not configured, or failed  → fallbacks.js
                                                       │
                                                       ▼
                                          Structured JSON → frontend
```
