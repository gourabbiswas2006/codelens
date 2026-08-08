const SUPPORTED_LANGUAGES = [
  "javascript", "typescript", "python", "java", "c", "cpp", "csharp",
  "go", "rust", "html", "css", "sql", "general",
];

const MAX_CODE_LENGTH = 20000;
const MAX_ERROR_LENGTH = 8000;

class ValidationError extends Error {
  constructor(message, errorCode = "INVALID_INPUT") {
    super(message);
    this.status = 400;
    this.errorCode = errorCode;
  }
}

function normalizeLanguage(language) {
  const lang = String(language || "").toLowerCase().trim();
  if (!lang) return "general";
  if (!SUPPORTED_LANGUAGES.includes(lang)) return lang.slice(0, 40);
  return lang;
}

function validateCodePayload(body) {
  const { code } = body;
  if (typeof code !== "string" || !code.trim()) {
    throw new ValidationError("Code content is required.");
  }
  if (code.length > MAX_CODE_LENGTH) {
    throw new ValidationError(
      `Code exceeds the ${MAX_CODE_LENGTH}-character limit.`,
      "INPUT_TOO_LARGE"
    );
  }
  return {
    code,
    language: normalizeLanguage(body.language),
    level: body.level || "beginner",
  };
}

function validateErrorPayload(body) {
  const { error } = body;
  if (typeof error !== "string" || !error.trim()) {
    throw new ValidationError("Terminal error text is required.");
  }
  if (error.length > MAX_ERROR_LENGTH) {
    throw new ValidationError(
      `Error text exceeds the ${MAX_ERROR_LENGTH}-character limit.`,
      "INPUT_TOO_LARGE"
    );
  }
  return {
    error,
    language: normalizeLanguage(body.language || "general"),
  };
}

module.exports = {
  ValidationError,
  normalizeLanguage,
  validateCodePayload,
  validateErrorPayload,
  SUPPORTED_LANGUAGES,
  MAX_CODE_LENGTH,
  MAX_ERROR_LENGTH,
};
