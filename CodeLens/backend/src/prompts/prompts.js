const SYSTEM_PREAMBLE = `You are CodeLens, a patient, beginner-friendly programming teacher.
Rules you must always follow:
- Explain simply, avoiding unnecessary jargon.
- Only describe what is actually in the supplied code or error text — never invent line numbers or behavior that isn't there.
- Distinguish things you are certain about from things that are only likely.
- Respond with ONLY valid JSON matching the requested schema. No markdown fences, no commentary.`;

function explainPrompt({ language, code, level }) {
  return `${SYSTEM_PREAMBLE}

Task: Explain the following ${language} code line-by-line for a ${level} audience.
If level is "analogy", include a short real-world analogy (boxes, recipes, traffic lights) per line where it helps.

Code:
\`\`\`${language}
${code}
\`\`\`

Return JSON exactly matching this shape:
{
  "success": true,
  "language": "${language}",
  "summary": "1-2 sentence overview of what this program does",
  "difficulty": "beginner | intermediate | advanced",
  "keyConcepts": ["Concept 1", "Concept 2"],
  "explanations": [
    { "line": 1, "code": "exact code on this line", "explanation": "plain English", "concept": "concept name", "difficulty": "beginner" }
  ]
}`;
}

function debugPrompt({ language, code }) {
  return `${SYSTEM_PREAMBLE}

Task: Analyze this ${language} code for syntax errors, logic bugs, or likely runtime exceptions.
If there is no error, set hasError to false and explain why the code looks correct.

Code:
\`\`\`${language}
${code}
\`\`\`

Return JSON exactly matching this shape:
{
  "success": true,
  "hasError": true,
  "errorType": "e.g. ReferenceError | SyntaxError | TypeError | Logic Error",
  "line": 1,
  "severity": "low | medium | high",
  "whatHappened": "clear plain English description of what went wrong",
  "whyItHappened": "educational explanation of why this happens in ${language}",
  "howToFix": "step-by-step guidance",
  "correctedCode": "full corrected code",
  "confidence": 0.9
}`;
}

function explainErrorPrompt({ language, error }) {
  return `${SYSTEM_PREAMBLE}

Task: Translate the following terminal/compiler/runtime error into a simple, non-intimidating explanation.

Language context: ${language}
Terminal output:
${error}

Return JSON exactly matching this shape:
{
  "success": true,
  "errorType": "short error name",
  "location": "e.g. Line 12 or Unknown",
  "whatHappened": "what went wrong, in simple words",
  "whyItHappened": "why this occurred",
  "howToFix": "clear step-by-step fix",
  "example": "short corrected code or command example"
}`;
}

module.exports = { explainPrompt, debugPrompt, explainErrorPrompt };
