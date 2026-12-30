"use client";

import React, { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF] p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-secondary shadow-xl p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 mx-auto flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-primary">
          Something went wrong
        </h2>
        <p className="text-xs text-charcoal/70">
          An unexpected interruption occurred. Please attempt to reload the experience.
        </p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-secondary font-bold text-xs rounded-xl hover:bg-primary-800 transition-colors shadow-md"
        >
          <RotateCcw className="w-4 h-4 text-accent" /> Try Again
        </button>
      </div>
    </div>
  );
}

