import React, { ErrorInfo } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export function PageLoading() {
  return (
    <main
      className="min-h-[70vh] px-5 py-16 md:px-10"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="mx-auto max-w-[1360px] animate-pulse">
        <div className="h-3 w-32 bg-black/15" />
        <div className="mt-6 h-20 max-w-3xl bg-black/[0.07]" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item}>
              <div className="aspect-[4/5] bg-black/[0.06]" />
              <div className="mt-4 h-4 w-2/3 bg-black/[0.08]" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export class SiteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Hoodie render error", error, info);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="grid min-h-screen place-items-center bg-[#faf9f9] px-6 text-center text-black">
        <div className="max-w-lg">
          <AlertTriangle className="mx-auto h-10 w-10" />
          <p className="mt-6 font-label-caps text-[10px] uppercase tracking-[.3em]">
            Interface interrupted
          </p>
          <h1 className="mt-3 font-display-xl text-5xl font-black uppercase leading-[.9]">
            The system lost its place.
          </h1>
          <p className="mt-5 text-sm text-black/55">
            Your saved pieces remain on this device. Reload to return to the
            collection.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-6 py-4 font-label-caps text-xs font-bold uppercase text-white"
          >
            <RotateCcw className="h-4 w-4" /> Reload system
          </button>
        </div>
      </main>
    );
  }
}
