import { useState } from "react";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { ExplainView } from "./components/ExplainView";
import { DebugView } from "./components/DebugView";
import { TerminalErrorView } from "./components/TerminalErrorView";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {activeTab === "home" && <Dashboard onNavigate={setActiveTab} />}
        {activeTab === "explain" && <ExplainView />}
        {activeTab === "debug" && <DebugView />}
        {activeTab === "error" && <TerminalErrorView />}
      </main>
      <footer className="text-center text-xs text-muted py-6 border-t border-border">
        CodeLens — built for beginners who want to understand, not just copy.
      </footer>
    </div>
  );
}
