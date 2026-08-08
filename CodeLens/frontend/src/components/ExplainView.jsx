import { useState } from "react";
import { CodeEditor } from "./CodeEditor";
import { LanguageSelector } from "./LanguageSelector";
import { LoadingState, ErrorBanner, EmptyState } from "./States";
import { explainCode } from "../api/client";
import { EXAMPLES } from "../data/examples";

const LEVELS = [
  { value: "beginner", label: "Plain English" },
  { value: "analogy", label: "Analogy (ELI5)" },
  { value: "intermediate", label: "Concept Deep Dive" },
];

export function ExplainView() {
  const [language, setLanguage] = useState("javascript");
  const [level, setLevel] = useState("beginner");
  const [code, setCode] = useState(EXAMPLES.javascript.code);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setCode(EXAMPLES[lang]?.code ?? "");
    setResult(null);
  };

  const handleExplain = async () => {
    if (!code.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const data = await explainCode({ language, code, level });
      setResult(data);
    } catch (err) {
      setError(err.message || "Unable to explain this code right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <LanguageSelector value={language} onChange={handleLanguageChange} disabled={loading} />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            disabled={loading}
            className="bg-bg border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50"
          >
            {LEVELS.map((l) => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
        </div>

        <CodeEditor language={language} value={code} onChange={setCode} />

        <button
          onClick={handleExplain}
          disabled={loading || !code.trim()}
          className="w-full py-2.5 rounded-lg bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {loading ? "Explaining..." : "Explain Code"}
        </button>

        <ErrorBanner message={error} />
      </div>

      <div className="bg-surface border border-border rounded-lg p-4 min-h-[420px] overflow-y-auto">
        {loading && <LoadingState label="Reading your code..." />}
        {!loading && !result && !error && (
          <EmptyState label="Paste code and click Explain Code to get a line-by-line breakdown." />
        )}
        {!loading && result && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted">{result.summary}</p>
              {result.keyConcepts?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {result.keyConcepts.map((c) => (
                    <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-accent/15 text-accent2">
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-3">
              {result.explanations?.map((exp) => (
                <div key={exp.line} className="border border-border rounded-md p-3">
                  <div className="flex items-center gap-2 text-xs text-muted mb-1">
                    <span className="font-mono">Line {exp.line}</span>
                    {exp.concept && (
                      <span className="px-1.5 py-0.5 rounded bg-bg border border-border">{exp.concept}</span>
                    )}
                  </div>
                  <code className="block text-xs font-mono text-accent2 mb-1.5 break-all">{exp.code}</code>
                  <p className="text-sm">{exp.explanation}</p>
                  {exp.analogy && <p className="text-xs text-muted mt-1 italic">{exp.analogy}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
