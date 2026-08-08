// Centralized API client — the only place in the frontend that talks to the
// backend. Never called directly from components; use the exported
// functions below so the request/error shape stays consistent everywhere.

const API_URL = import.meta.env.VITE_API_URL || "";

class ApiRequestError extends Error {
  constructor(message, status, errorCode) {
    super(message);
    this.status = status;
    this.errorCode = errorCode;
  }
}

async function post(path, body) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiRequestError("Could not reach the CodeLens backend. Is it running?", 0, "NETWORK_ERROR");
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new ApiRequestError("Backend returned an unreadable response.", res.status, "BAD_RESPONSE");
  }

  if (!res.ok) {
    throw new ApiRequestError(data.message || "Request failed.", res.status, data.errorCode || "UNKNOWN");
  }
  return data;
}

export function explainCode({ language, code, level }) {
  return post("/api/explain", { language, code, level });
}

export function debugCode({ language, code }) {
  return post("/api/debug", { language, code });
}

export function explainError({ language, error }) {
  return post("/api/explain-error", { language, error });
}

export { ApiRequestError };
