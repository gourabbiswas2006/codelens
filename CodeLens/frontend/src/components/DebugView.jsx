import { useState } from "react";
import { CodeEditor } from "./CodeEditor";
import { LanguageSelector } from "./LanguageSelector";
import { LoadingState, ErrorBanner, EmptyState } from "./States";
import { debugCode } from "../api/client";
import { EXAMPLES } from "../data/examples";

const SEVERITY_COLOR = {
  low: "text-yellow-300 bg-yellow-500/10 border-yellow-500/30",
  medium: "text-orange-300 bg-orange-500/10 border-orange-500/30",
  high: "text-red-300 bg-red-500/10 border-red-500/30",
};

export function DebugView() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState('console.log(username);');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setResult(null);
  };

  const handleDebug = async () => {
    if (!code.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const data = await debugCode({ language, code });
      setResult(data);
    } catch (err) {
      setError(err.message || "Unable to debug this code right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3">
        <LanguageSelector value={language} onChange={handleLanguageChange} disabled={loading} />
        <CodeEditor
          language={language}
          value={code}
          onChange={setCode}
          highlightLine={result?.hasError ? result.line : undefined}
        />
        <button
          onClick={handleDebug}
          disabled={loading || !code.trim()}
          className="w-full py-2.5 rounded-lg bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {loading ? "Debugging..." : "Debug Code"}
        </button>
        <ErrorBanner message={error} />
      </div>

      <div className="bg-surface border border-border rounded-lg p-4 min-h-[420px] overflow-y-auto">
        {loading && <LoadingState label="Looking for bugs..." />}
        {!loading && !result && !error && (
          <EmptyState label="Paste code with a bug and click Debug Code to see what's wrong and why." />
        )}
        {!loading && result && (
          <div className="space-y-4">
            {!result.hasError ? (
              <p className="text-sm text-emerald-300">No obvious issues found in this code. 🎉</p>
            ) : (
              <>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-sm font-semibold">{result.errorType}</span>
                  <span className="text-xs text-muted">Line {result.line}</span>
                  {result.severity && (
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${SEVERITY_COLOR[result.severity] || SEVERITY_COLOR.medium}`}>
                      {result.severity}
                    </span>
                  )}
                </div>
                <Section title="What happened" text={result.whatHappened} />
                <Section title="Why it happened" text={result.whyItHappened} />
                <Section title="How to fix it" text={result.howToFix} />
                {result.correctedCode && (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted mb-1">Corrected code</p>
                    <pre className="text-xs font-mono bg-bg border border-border rounded-md p-3 overflow-x-auto whitespace-pre-wrap">
                      {result.correctedCode}
                    </pre>
                  </div>
                )}
                {typeof result.confidence === "number" && (
                  <p className="text-xs text-muted">Confidence: {Math.round(result.confidence * 100)}%</p>
                )}
              </>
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
