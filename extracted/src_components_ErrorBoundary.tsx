"use client";
import { Component, ReactNode } from "react";

interface Props { children: ReactNode; fallback?: ReactNode; }
interface State { hasError: boolean; errorMessage: string; }

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) { super(props); this.state = { hasError: false, errorMessage: "" }; }
  static getDerivedStateFromError(error: Error): State { return { hasError: true, errorMessage: error.message || "Unknown error" }; }
  componentDidCatch(error: Error) { console.error("ErrorBoundary caught:", error.message); }
  handleRetry = () => this.setState({ hasError: false, errorMessage: "" });
  handleReload = () => window.location.reload();

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#0a0f1e] p-6 text-white">
          <div className="glass w-full max-w-md p-8 text-center">
            <div className="mb-4 text-6xl">⚠️</div>
            <h2 className="mb-2 text-xl font-black">Something Went Wrong</h2>
            <p className="mb-2 text-gray-400 text-sm">The app ran into an unexpected issue.</p>
            <p className="mb-8 rounded-xl bg-red-500/10 px-4 py-2 text-xs text-red-400 border border-red-500/20">{this.state.errorMessage}</p>
            <div className="flex gap-3 justify-center">
              <button onClick={this.handleRetry} className="rounded-full border border-white/10 px-6 py-2.5 text-sm font-semibold transition hover:border-cyan-400/30 hover:text-cyan-400">Try Again</button>
              <button onClick={this.handleReload} className="rounded-full gradient-bg px-6 py-2.5 text-sm font-semibold transition hover:opacity-90">Reload App</button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

---

