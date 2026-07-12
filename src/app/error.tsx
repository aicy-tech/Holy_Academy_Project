"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error securely
    console.error("NoorHub Academy route boundary caught error:", error);
  }, [error]);

  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center min-h-[60vh] flex flex-col justify-center items-center gap-6">
      <div className="w-16 h-16 rounded-full bg-orange-50 border border-orange-100 text-brand-orange flex items-center justify-center shadow-md">
        <AlertTriangle className="h-8 w-8" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-serif font-bold text-charcoal">Something Went Wrong</h2>
        <p className="text-xs text-charcoal/60 leading-relaxed max-w-sm">
          We encountered an unexpected error while loading this page. Rest assured, your data is secure and our administrators have been notified.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <button
          onClick={() => reset()}
          className="flex-1 bg-brand-orange hover:bg-accent-orange text-white font-semibold text-xs px-5 py-3 rounded-full shadow-md flex items-center justify-center gap-1.5 transition-all"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Try Again
        </button>
        <Link
          href="/"
          className="flex-1 bg-gray-50 hover:bg-gray-100 border border-gray-200/60 text-charcoal font-semibold text-xs px-5 py-3 rounded-full flex items-center justify-center transition-all"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
