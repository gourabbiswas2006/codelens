import { useState } from "react";
import { LanguageSelector } from "./LanguageSelector";
import { LoadingState, ErrorBanner, EmptyState } from "./States";
import { explainError } from "../api/client";
import { EXAMPLES } from "../data/examples";

export function TerminalErrorView() {
  const [language, setLanguage] = useState("javascript");
  const [errorText, setErrorText] = useState(EXAMPLES.javascript.error);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setErrorText(EXAMPLES[lang]?.error ?? "");
    setResult(null);
  };

  const handleTranslate = async () => {
    if (!errorText.trim() || loading) return;
    setLoading(true);
    setApiError(null);
    try {
      const data = await explainError({ language, error: errorText });
      setResult(data);
    } catch (err) {
      setApiError(err.message || "Unable to translate this error right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3">
        <LanguageSelector value={language} onChange={handleLanguageChange} disabled={loading} />
        <textarea
          value={errorText}
          onChange={(e) => setErrorText(e.target.value)}
          disabled={loading}
          rows={14}
          placeholder="Paste your terminal error, stack trace, or compiler output here..."
          className="w-full bg-surface border border-border rounded-lg p-3 text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50"
        />
        <button
          onClick={handleTranslate}
          disabled={loading || !errorText.trim()}
          className="w-full py-2.5 rounded-lg bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {loading ? "Translating..." : "Explain Error"}
        </button>
        <ErrorBanner message={apiError} />
      </div>

      <div className="bg-surface border border-border rounded-lg p-4 min-h-[420px] overflow-y-auto">
        {loading && <LoadingState label="Translating the error..." />}
        {!loading && !result && !apiError && (
          <EmptyState label="Paste a confusing terminal error and click Explain Error for a plain-English breakdown." />
        )}
        {!loading && result && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-semibold">{result.errorType}</span>
              {result.location && <span className="text-xs text-muted">{result.location}</span>}
            </div>
            <Section title="What happened" text={result.whatHappened} />
            <Section title="Why it happened" text={result.whyItHappened} />
            <Section title="How to fix it" text={result.howToFix} />
            {result.example && (
              <div>
                <p className="text-xs uppercase tracking-wide text-muted mb-1">Example</p>
                <pre className="text-xs font-mono bg-bg border border-border rounded-md p-3 overflow-x-auto whitespace-pre-wrap">
                  {result.example}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, text }) {
  if (!text) return null;
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted mb-1">{title}</p>
      <p className="text-sm">{text}</p>
    </div>
  );
}
