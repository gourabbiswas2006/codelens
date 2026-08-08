// Thin wrapper around @google/genai so aiService.js doesn't depend on the
// SDK shape directly — swapping providers later means adding a sibling file
// here with the same generate(prompt) interface.

let GoogleGenAI;
try {
  // Loaded lazily so the app still boots (and serves fallback responses)
  // if the SDK isn't installed yet, e.g. in a fresh checkout before `npm install`.
  ({ GoogleGenAI } = require("@google/genai"));
} catch {
  GoogleGenAI = null;
}

function isConfigured() {
  return Boolean(GoogleGenAI && process.env.GEMINI_API_KEY);
}

function getClient() {
  if (!isConfigured()) return null;
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

/**
 * Sends `prompt` to Gemini and returns the raw text response.
 * Throws on any provider-side failure — caller is responsible for fallback.
 */
async function generate(prompt) {
  const client = getClient();
  if (!client) {
    throw new Error("Gemini provider is not configured (missing GEMINI_API_KEY or SDK).");
  }
  const response = await client.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.6-flash",
    contents: prompt,
    config: { responseMimeType: "application/json" },
  });
  return response.text || "{}";
}

module.exports = { generate, isConfigured };
