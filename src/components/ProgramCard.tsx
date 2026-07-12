"use client";

import React from "react";
import Link from "next/link";
import { Program } from "@/constants/data";
import { ArrowRight, Clock, Award, Users } from "lucide-react";

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300 flex flex-col justify-between group h-full">
      <div>
        {/* Card Accent Image */}
        <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
          <img
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 left-4 bg-white/95 backdrop-blur-sm border border-gray-100 px-3 py-1 rounded-full text-[10px] font-semibold text-brand-orange uppercase tracking-wider">
            {program.ageGroup}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-bold text-charcoal group-hover:text-brand-orange transition-colors duration-200">
            {program.title}
          </h3>
          <p className="text-xs text-charcoal/60 leading-relaxed mt-2.5">
            {program.desc}
          </p>
        </div>
      </div>

      {/* Card Action footer */}
      <div className="px-6 pb-6 pt-4 border-t border-gray-50 flex items-center justify-between">
        <span className="text-[10px] text-charcoal/40 font-semibold tracking-wider uppercase">
          {program.lessons.split(" ")[0]} Sessions / Wk
        </span>
        <Link
          href={`/programs#${program.id}`}
          className="text-brand-orange hover:text-accent-orange text-xs font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
        >
          Learn More
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
