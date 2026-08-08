# Skill: Beginner Code Analysis

## Purpose
A reusable workflow for turning raw code or terminal error text into a
beginner-friendly, structured explanation. This is the workflow the
code-explanation-agent follows for every request.

## Workflow

```
Receive code (or terminal error text)
        │
        ▼
Identify language (explicit param, or inferred from content)
        │
        ▼
Analyze syntax and structure
        │
        ▼
Explain lines / logical blocks in plain English
        │
        ▼
Detect potential errors (syntax, logic, undeclared variables)
        │
        ▼
If terminal error text was supplied: analyze it directly instead of
inferring from code
        │
        ▼
Generate beginner-friendly explanation
  - avoid jargon
  - use analogies where useful
  - separate "what happened" / "why" / "how to fix"
        │
        ▼
Return structured JSON matching the endpoint's schema
```

## Where this is implemented
- Prompts: `backend/src/prompts/prompts.js`
- Orchestration + validation + fallback: `backend/src/services/aiService.js`
- Response schema enforcement: `backend/src/utils/jsonValidator.js`
- Offline heuristic version of this same workflow (no AI call):
  `backend/src/services/fallbacks.js`

## Guardrails
- Never fabricate line numbers or variable names not present in the input.
- Never return unstructured text — always the JSON schema the caller expects.
- Confidence should be stated, not implied, when the AI provider supports it.
