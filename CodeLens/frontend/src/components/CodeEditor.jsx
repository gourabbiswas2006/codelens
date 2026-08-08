import Editor from "@monaco-editor/react";

// Wraps @monaco-editor/react with CodeLens defaults so every view configures
// the editor the same way. `highlightLine` optionally decorates a single
// line (used by DebugView to point at the buggy line).
export function CodeEditor({ language, value, onChange, highlightLine, readOnly = false }) {
  return (
    <div className="rounded-lg overflow-hidden border border-border">
      <Editor
        height="360px"
        language={language === "cpp" ? "cpp" : language}
        theme="vs-dark"
        value={value}
        onChange={(v) => onChange?.(v ?? "")}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', monospace",
          scrollBeyondLastLine: false,
          padding: { top: 12 },
          automaticLayout: true,
        }}
        onMount={(editor, monaco) => {
          if (highlightLine) {
            editor.deltaDecorations(
              [],
              [
                {
                  range: new monaco.Range(highlightLine, 1, highlightLine, 1),
                  options: {
                    isWholeLine: true,
                    className: "bg-red-500/10",
                    linesDecorationsClassName: "border-l-2 border-red-500",
                  },
                },
              ]
            );
          }
        }}
      />
    </div>
  );
}
