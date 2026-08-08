import { Eye } from "lucide-react";
import clsx from "clsx";

const TABS = [
  { id: "home", label: "Home" },
  { id: "explain", label: "Explain Code" },
  { id: "debug", label: "Debug Code" },
  { id: "error", label: "Explain Error" },
];

export function Header({ activeTab, onTabChange }) {
  return (
    <header className="border-b border-border bg-surface/60 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <button
          onClick={() => onTabChange("home")}
          className="flex items-center gap-2 shrink-0"
        >
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-accent2 flex items-center justify-center">
            <Eye size={18} className="text-bg" />
          </div>
          <span className="font-semibold text-lg tracking-tight">CodeLens</span>
        </button>

        <nav className="flex items-center gap-1 bg-bg/60 border border-border rounded-lg p-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={clsx(
                "px-3 py-1.5 text-sm rounded-md transition-colors",
                activeTab === tab.id
                  ? "bg-accent text-white"
                  : "text-muted hover:text-text"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
