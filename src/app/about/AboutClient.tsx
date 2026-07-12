"use client";

import React from "react";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import { TUTORS } from "@/constants/data";
import { Shield, Award, Users, Heart } from "lucide-react";

export default function AboutClient() {
  const values = [
    {
      title: "Authenticity",
      desc: "Every lesson is deeply rooted in authentic Islamic scholarship. Our teachers hold verified chains of transmission (Sanad).",
      icon: Shield
    },
    {
      title: "Pedagogical Excellence",
      desc: "Our teaching systems are designed by childhood educators to keep lessons fun, rewarding, and encouraging.",
      icon: Award
    },
    {
      title: "Global Inclusivity",
      desc: "We serve students across USA, UK, Asia, and Europe with robust 24/7 schedules that fit into busy modern lifestyles.",
      icon: Users
    },
    {
      title: "Nurturing Heart",
      desc: "No shouting or harsh correction. We treat children with gentle care, building a loving relationship with the Holy Quran.",
      icon: Heart
    }
  ];

  return (
    <div className="py-12 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up">
          <span className="text-brand-orange text-xs font-bold uppercase tracking-widest block mb-2">Our Mission</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal tracking-tight leading-tight">
            Nurturing Continuous Love <br />
            <span className="text-brand-orange">For the Book of Allah</span>
          </h1>
          <p className="text-charcoal/60 text-sm md:text-base mt-4 leading-relaxed">
            NoorHub Academy was founded by educators and parent guardians who wanted premium, authentic online Quranic learning that children truly look forward to every week.
          </p>
        </div>

        {/* Our Story Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 pb-12 border-b border-gray-100">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-widest">Our Legacy</span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-charcoal leading-tight">
              Bridging Traditional Scholarship with Modern Virtual Learning
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
              We realized that while many local communities lack access to certified scholars, traditional remote programs often feel generic or overly robotic for modern students. We wanted something intentional, warm, and highly professional.
            </p>
            <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
              By connecting elite teachers (including scholars directly graduated from Al-Azhar) with modern visual systems and gentle encouragement, we created a virtual learning sanctuary. Today, hundreds of families across the USA, UK, and Europe trust us as their child&apos;s home-learning companion.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/10 to-transparent rounded-3xl blur-2xl pointer-events-none"></div>
            <div className="bg-[#05140c]/5 border border-orange-100 p-8 rounded-3xl relative overflow-hidden shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-orange text-white font-bold flex items-center justify-center font-serif text-lg">ن</div>
                <span className="font-bold text-charcoal text-sm">NoorHub Academy</span>
              </div>
              <div className="flex flex-col gap-4 text-xs text-charcoal/60">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span>Admissions Department</span>
                  <strong className="text-charcoal">Global Desk Open 24/7</strong>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span>Accreditation Standards</span>
                  <strong className="text-charcoal">Al-Azhar Verified</strong>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span>Main Coverage Area</span>
                  <strong className="text-charcoal">USA · UK · Asia · Europe</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-24">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-widest">Our Guiding Light</span>
            <h2 className="text-3xl font-serif font-bold text-charcoal mt-1">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 bg-orange-50 text-brand-orange flex items-center justify-center rounded-lg mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-charcoal mb-2">{val.title}</h3>
                  <p className="text-xs text-charcoal/60 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Meet Our Tutors */}
        <section className="mb-24">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-widest">Our Academic Advisors</span>
            <h2 className="text-3xl font-serif font-bold text-charcoal mt-1">World-Class Scholars</h2>
            <p className="text-xs text-charcoal/60 mt-2">Learn from Al-Azhar certified scholars holding high chains of transmission (Sanad).</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TUTORS.map((tutor, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                <div className="p-6">
                  {/* Initials avatar placeholder */}
                  <div className="w-12 h-12 rounded-full bg-orange-50 border border-orange-100 text-brand-orange font-bold flex items-center justify-center text-sm mb-4">
                    {tutor.initials}
                  </div>
                  <h3 className="text-base font-bold text-charcoal">{tutor.name}</h3>
                  <span className="text-[10px] text-brand-orange font-bold uppercase tracking-wider block mt-1">{tutor.role}</span>
                  <p className="text-xs text-charcoal/60 leading-relaxed mt-3.5">{tutor.bio}</p>
                </div>
                <div className="bg-gray-50/50 p-4 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {tutor.credentials.map((cred, idx) => (
                    <span key={idx} className="bg-white border border-gray-100 text-charcoal/70 text-[9px] px-2 py-0.5 rounded-md font-medium">
                      {cred}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-gradient-to-r from-brand-orange to-accent-orange rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
          <span className="text-white/80 text-xs font-bold uppercase tracking-widest">Ready to Begin?</span>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mt-2 mb-4">
            Enroll in NoorHub Academy Today
          </h2>
          <p className="text-xs sm:text-sm text-white/80 max-w-md mx-auto mb-8">
            Experience 3 completely free interactive live trials. Learn at your own comfortable pace from anywhere in the world.
          </p>
          <div className="flex justify-center">
            <Link
              href="/contact"
              className="bg-white hover:bg-orange-50 text-brand-orange font-bold py-3.5 px-8 rounded-full transition-all text-xs uppercase tracking-wider"
            >
              Get Started Now
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
