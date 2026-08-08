import { BookOpen, Bug, Terminal, ArrowRight } from "lucide-react";

const CARDS = [
  {
    id: "explain",
    icon: BookOpen,
    title: "Explain Code",
    description: "Get a plain-English, line-by-line breakdown of any code snippet.",
  },
  {
    id: "debug",
    icon: Bug,
    title: "Debug Code",
    description: "Find the buggy line, understand why it happened, and see a fix.",
  },
  {
    id: "error",
    icon: Terminal,
    title: "Explain Error",
    description: "Paste a scary terminal error and get a simple explanation.",
  },
];

export function Dashboard({ onNavigate }) {
  return (
    <div className="max-w-3xl mx-auto text-center py-12">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs text-muted mb-6">
        Beginner-friendly developer tool
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-3">
        Don't just run your code.
        <br />
        <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
          Understand it.
        </span>
      </h1>
      <p className="text-muted max-w-xl mx-auto mb-10">
        CodeLens explains your code line-by-line, helps you debug errors with real
        understanding, and translates intimidating terminal output into plain English.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 text-left">
        {CARDS.map(({ id, icon: Icon, title, description }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className="group bg-surface border border-border rounded-xl p-5 hover:border-accent transition-colors"
          >
            <Icon size={22} className="text-accent2 mb-3" />
            <h3 className="font-semibold mb-1 flex items-center gap-1">
              {title}
              <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-sm text-muted">{description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
