/**
 * Parses a raw AI response string as JSON and checks it has the required
 * top-level fields. Throws on failure so the caller can retry or fall back.
 */
function parseAndValidate(rawText, requiredFields) {
  const cleaned = (rawText || "")
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`AI response was not valid JSON: ${err.message}`);
  }

  const missing = requiredFields.filter((field) => !(field in parsed));
  if (missing.length > 0) {
    throw new Error(`AI response missing required fields: ${missing.join(", ")}`);
  }

  return parsed;
}

/**
 * Runs an async producer() up to `attempts` times, validating the result
 * with parseAndValidate each time. Returns the first valid parse, or throws
 * the last error if every attempt fails.
 */
async function generateValidated(producer, requiredFields, attempts = 2) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const rawText = await producer();
      return parseAndValidate(rawText, requiredFields);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

module.exports = { parseAndValidate, generateValidated };
