"use client";

import React from "react";

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeader({ tag, title, subtitle, centered = true }: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl mb-12 md:mb-16 flex flex-col gap-2.5 ${centered ? "mx-auto text-center" : "text-left"}`}>
      <span className="text-brand-orange text-xs font-bold uppercase tracking-widest block">
        {tag}
      </span>
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm md:text-base text-charcoal/60 leading-relaxed mt-2.5">
          {subtitle}
        </p>
      )}
    </div>
  );
}
