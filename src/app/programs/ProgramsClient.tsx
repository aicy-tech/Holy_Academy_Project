"use client";

import React, { useState } from "react";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import { PROGRAMS, Program } from "@/constants/data";
import { Clock, HelpCircle, X, Check } from "lucide-react";

export default function ProgramsClient() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-orange text-xs font-bold uppercase tracking-widest block mb-2">Our Programs</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal tracking-tight leading-tight">
            Meticulously Designed <br />
            <span className="text-brand-orange">Syllabus for Every Age</span>
          </h1>
          <p className="text-charcoal/60 text-sm md:text-base mt-4 leading-relaxed">
            NoorHub Academy programs are developed by child pedagogy experts alongside certified Al-Azhar scholars. Click on any card below to expand syllabus topics, requirements, and enrollment routes.
          </p>
        </div>

        {/* Programs Expanded List */}
        <div className="flex flex-col gap-12 md:gap-16">
          {PROGRAMS.map((prog, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={prog.id}
                id={prog.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gray-50/50 p-6 md:p-8 rounded-3xl border border-gray-100/80 scroll-mt-24 ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Left image column */}
                <div className={`lg:col-span-5 relative overflow-hidden rounded-2xl aspect-video lg:aspect-square w-full shadow-lg ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}>
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm border border-orange-100 text-brand-orange font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                    {prog.ageGroup}
                  </div>
                </div>

                {/* Right details column */}
                <div className={`lg:col-span-7 flex flex-col gap-4 ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}>
                  <span className="text-[10px] text-brand-orange uppercase font-bold tracking-widest block">
                    Curriculum Course {index + 1}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-charcoal leading-tight">
                    {prog.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                    {prog.extendedDesc}
                  </p>

                  <div className="bg-white/80 border border-orange-50 p-4 rounded-xl flex items-center justify-between text-xs text-charcoal/60 mt-2">
                    <span className="flex items-center gap-1.5 font-medium"><Clock className="h-4 w-4 text-brand-orange" /> {prog.lessons}</span>
                    <span className="font-semibold text-brand-orange">{prog.ageGroup}</span>
                  </div>

                  {/* Syllabus lists preview */}
                  <div className="mt-4">
                    <h4 className="text-[11px] text-charcoal/40 uppercase tracking-wider font-bold mb-2.5">Syllabus Overview</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {prog.syllabus.map((topic, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-charcoal/80 leading-normal">
                          <Check className="h-3.5 w-3.5 text-brand-orange shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-gray-100">
                    <Link
                      href={`/contact?program=${encodeURIComponent(prog.title)}`}
                      className="bg-brand-orange hover:bg-accent-orange text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-full transition-all text-center"
                    >
                      Enroll in this Program
                    </Link>
                    <button
                      onClick={() => setSelectedProgram(prog)}
                      className="bg-white hover:bg-orange-50/40 border border-orange-100 text-brand-orange font-semibold text-xs uppercase tracking-wider py-3 px-6 rounded-full transition-all text-center"
                    >
                      Full Details & FAQ
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Program Dialog Modal popup */}
        {selectedProgram && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative border border-orange-50">
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 bg-gray-50 hover:bg-orange-50 text-brand-orange p-2 rounded-full transition-all"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="text-[10px] text-brand-orange uppercase font-bold tracking-widest block mb-1">Expanded Curriculum Overview</span>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">
                {selectedProgram.title}
              </h3>

              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed mb-6">
                {selectedProgram.extendedDesc}
              </p>

              <div className="grid grid-cols-2 gap-4 bg-orange-50/40 border border-orange-100/50 p-4 rounded-xl mb-6 text-center text-xs">
                <div>
                  <span className="block text-[10px] text-charcoal/40 font-bold uppercase tracking-widest">Age Group</span>
                  <span className="block font-semibold text-charcoal mt-1">{selectedProgram.ageGroup}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-charcoal/40 font-bold uppercase tracking-widest">Classes Schedule</span>
                  <span className="block font-semibold text-brand-orange mt-1">{selectedProgram.lessons}</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold text-charcoal uppercase tracking-widest mb-3 border-b border-gray-100 pb-2">Full Topics Syllabus</h4>
                <div className="flex flex-col gap-3">
                  {selectedProgram.syllabus.map((topic, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs text-charcoal/80 leading-normal">
                      <span className="w-5 h-5 rounded-full bg-orange-50 text-brand-orange font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[10px] text-charcoal/40 flex items-center gap-1">
                  <HelpCircle className="h-4 w-4 text-brand-orange" /> Sanad Certified Pedagogy Method
                </span>
                <Link
                  href={`/contact?program=${encodeURIComponent(selectedProgram.title)}`}
                  className="w-full sm:w-auto bg-brand-orange hover:bg-accent-orange text-white font-bold text-xs uppercase tracking-wider py-3.5 px-8 rounded-full transition-all shadow-md shadow-orange-500/10 text-center"
                >
                  Start Your Free Trial Class
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
