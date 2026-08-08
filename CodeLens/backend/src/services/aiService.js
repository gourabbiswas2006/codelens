const gemini = require("./providers/geminiProvider");
const { generateValidated } = require("../utils/jsonValidator");
const { explainPrompt, debugPrompt, explainErrorPrompt } = require("../prompts/prompts");
const fallbacks = require("./fallbacks");

// Provider registry — add a sibling provider module + a case here to
// support NVIDIA / OpenRouter / Groq later without touching controllers.
function getProvider() {
  const name = (process.env.AI_PROVIDER || "gemini").toLowerCase();
  switch (name) {
    case "gemini":
    default:
      return gemini;
  }
}

async function explainCode(payload) {
  const provider = getProvider();
  if (provider.isConfigured()) {
    try {
      return await generateValidated(
        () => provider.generate(explainPrompt(payload)),
        ["language", "summary", "explanations"]
      );
    } catch (err) {
      console.error("[aiService] explain call failed, using fallback:", err.message);
    }
  }
  return fallbacks.explainFallback(payload);
}

async function debugCode(payload) {
  const provider = getProvider();
  if (provider.isConfigured()) {
    try {
      return await generateValidated(
        () => provider.generate(debugPrompt(payload)),
        ["hasError", "whatHappened", "howToFix", "correctedCode"]
      );
    } catch (err) {
      console.error("[aiService] debug call failed, using fallback:", err.message);
    }
  }
  return fallbacks.debugFallback(payload);
}

async function explainError(payload) {
  const provider = getProvider();
  if (provider.isConfigured()) {
    try {
      return await generateValidated(
        () => provider.generate(explainErrorPrompt(payload)),
        ["errorType", "whatHappened", "whyItHappened", "howToFix"]
      );
    } catch (err) {
      console.error("[aiService] explain-error call failed, using fallback:", err.message);
    }
  }
  return fallbacks.explainErrorFallback(payload);
}

module.exports = { explainCode, debugCode, explainError };
