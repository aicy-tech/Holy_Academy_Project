"use client";

import React from "react";
import { Testimonial } from "@/constants/data";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white border border-gray-100/80 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between h-full">
      {/* Decorative quotes background mark */}
      <div className="absolute top-6 right-6 text-orange-200/20 font-serif text-6xl select-none leading-none">&ldquo;</div>

      <div className="relative z-10">
        {/* Visual 5 orange stars */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(testimonial.stars)].map((_, i) => (
            <Star key={i} className="h-4 w-4 text-brand-orange fill-current" />
          ))}
        </div>

        <p className="text-xs text-charcoal/80 italic leading-relaxed">
          &ldquo;{testimonial.feedback}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-gray-50 relative z-10">
        {/* Initials badge circle */}
        <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-100 text-brand-orange font-bold flex items-center justify-center text-xs">
          {testimonial.initials}
        </div>
        <div>
          <h4 className="text-xs font-bold text-charcoal leading-none">{testimonial.name}</h4>
          <span className="text-[10px] text-charcoal/40 font-semibold block mt-1.5 uppercase tracking-widest">{testimonial.location}</span>
        </div>
      </div>
    </div>
  );
}
