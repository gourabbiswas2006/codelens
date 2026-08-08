import { Loader2, AlertTriangle, Sparkles } from "lucide-react";

export function LoadingState({ label = "Analyzing..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted">
      <Loader2 size={28} className="animate-spin text-accent" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
      <AlertTriangle size={18} className="shrink-0 mt-0.5" />
      <span>{message}</span>
    </div>
  );
}

export function EmptyState({ label }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted text-center px-6">
      <Sparkles size={28} className="text-accent2" />
      <p className="text-sm max-w-xs">{label}</p>
    </div>
  );
}
