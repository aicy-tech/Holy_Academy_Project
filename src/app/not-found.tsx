"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center min-h-[70vh] flex flex-col justify-center items-center gap-6">
      <div className="text-8xl font-serif font-black text-brand-orange/15 select-none leading-none">
        404
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-charcoal leading-tight">
          This page doesn&apos;t exist — but your child&apos;s Quran journey can start today.
        </h2>
        <p className="text-xs sm:text-sm text-charcoal/60 leading-relaxed max-w-md mx-auto">
          We couldn&apos;t find the page you were looking for. Let&apos;s guide you back to our sacred education courses or start your free trial class right away.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full justify-center">
        <Link
          href="/contact?trial=true"
          className="bg-brand-orange hover:bg-accent-orange text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition-all shadow-lg shadow-orange-500/10 flex items-center justify-center gap-1.5"
        >
          <Sparkles className="h-4 w-4 text-white" />
          Enroll Your Child Today
        </Link>
        <Link
          href="/"
          className="bg-transparent hover:bg-gray-50 border border-gray-200/80 text-charcoal font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition-all flex items-center justify-center gap-1"
        >
          Go Back Home
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
