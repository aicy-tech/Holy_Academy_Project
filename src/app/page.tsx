"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  CheckCircle2, Star, Users, Globe, ArrowRight, Sparkles, Shield, Award
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { PROGRAMS, TESTIMONIALS } from "@/constants/data";
import ProgramCard from "@/components/ProgramCard";
import TestimonialCard from "@/components/TestimonialCard";

// Dynamic loading of GSAP to ensure no server-side compilation hydration issues
const HomeGSAPHandler = dynamic(() => import("@/components/HomeGSAPHandler"), { ssr: false });

export default function Home() {
  const [activeStep, setActiveStep] = useState(1);

  const stats = [
    { value: "500+", label: "Families Served" },
    { value: "5-Star", label: "Parent Reviews" },
    { value: "USA · UK · Asia · Europe", label: "Global Reach" },
    { value: "1-on-1", label: "Interactive Sessions" },
  ];

  const steps = [
    {
      num: 1,
      title: "Choose a Program",
      desc: "Select from our 7 customized programs tailored beautifully for kids and adult learners."
    },
    {
      num: 2,
      title: "Book a Free Trial",
      desc: "Meet your Al-Azhar certified tutor during a complimentary 1-on-1 assessment class."
    },
    {
      num: 3,
      title: "Start Learning",
      desc: "Embark on structured learning with flexible schedules, monthly report cards, and gentle care."
    }
  ];

  const benefits = [
    {
      title: "Al-Azhar Certified Scholars",
      desc: "Learn from teachers holding authentic chains of transmission (Sanad) and deep pedagogy background.",
      icon: Award
    },
    {
      title: "Flexible Scheduling",
      desc: "Reschedule or cancel easily. Classes are available 24/7 across USA, UK, and European timezones.",
      icon: Globe
    },
    {
      title: "Safe Online Environment",
      desc: "Private virtual learning classrooms monitored for quality, child safety, and kind encouragement.",
      icon: Shield
    },
    {
      title: "Progress Reports",
      desc: "Receive structured monthly reports detailing your child's memorization accuracy, recitation fluency, and behavior.",
      icon: CheckCircle2
    },
    {
      title: "Trial Classes Available",
      desc: "Experience 3 free lessons to meet different scholars and find your perfect teacher match before purchasing.",
      icon: Sparkles
    },
    {
      title: "All Age Groups Served",
      desc: "Programs professionally structured for young kids (ages 4+), teenagers, and adults looking to improve.",
      icon: Users
    }
  ];

  return (
    <div className="relative bg-white overflow-hidden font-sans">
      {/* GSAP trigger handler loaded on client-side */}
      <HomeGSAPHandler />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 md:py-32 bg-gradient-to-b from-orange-50/40 via-white to-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-100/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Column Content */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left animate-fade-in-up">
              <div className="hero-anim-element inline-flex items-center gap-2 self-center lg:self-start bg-orange-50 border border-orange-100 px-4 py-1.5 rounded-full text-xs font-semibold text-brand-orange tracking-wide uppercase">
                <Sparkles className="h-4 w-4 text-brand-orange shrink-0" />
                Trusted by 500+ Families Globally
              </div>

              <h1 className="hero-anim-element text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-charcoal tracking-tight leading-tight">
                Give Your Child the <br />
                <span className="text-brand-orange">Gift of the Quran</span> <br />
                — From Home
              </h1>

              <p className="hero-anim-element text-charcoal/70 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Expert tutors. Flexible schedules. Proven results across USA, UK & beyond. Experience private interactive 1-on-1 virtual Quran learning designed with warmth and trust.
              </p>

              <div className="hero-anim-element flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mt-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto text-center bg-brand-orange hover:bg-accent-orange text-white font-bold py-4 px-10 rounded-full transition-all tracking-wide shadow-lg shadow-orange-500/20 text-sm uppercase"
                >
                  Enroll Your Child Now
                </Link>
                <Link
                  href="/contact?trial=true"
                  className="w-full sm:w-auto text-center bg-white hover:bg-orange-50/50 border-2 border-brand-orange/20 hover:border-brand-orange text-brand-orange font-semibold py-3.5 px-8 rounded-full transition-all flex items-center justify-center gap-1.5 text-sm"
                >
                  Book a Free Trial Class
                </Link>
              </div>

              {/* Statistics strips */}
              <div className="hero-anim-element grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 mt-6 border-t border-gray-100">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center lg:text-left font-sans">
                    <span className="block text-2xl font-bold text-brand-orange leading-none font-sans">
                      {stat.value}
                    </span>
                    <span className="block text-[11px] text-charcoal/50 font-medium mt-1 uppercase tracking-wide">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column Featured Premium Image */}
            <div className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none">
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200"
                  alt="Child learning Quran online using laptop"
                  className="w-full h-full object-cover"
                />

                {/* Floating parent trust badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-lg z-20 flex items-center gap-3 border border-orange-50">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange shrink-0">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-charcoal">Al-Azhar Verified</span>
                    <span className="block text-[10px] text-charcoal/50 mt-0.5">Strict quality monitoring</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust horizontal strip */}
      <section className="bg-charcoal text-white/90 py-5 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-around gap-y-4 gap-x-8 text-center text-xs font-semibold tracking-widest uppercase text-white/50">
            <span className="flex items-center gap-2 hover:text-brand-orange transition-colors"><Shield className="h-4 w-4 text-brand-orange" /> Certified Islamic Tutors</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-2 hover:text-brand-orange transition-colors"><Globe className="h-4 w-4 text-brand-orange" /> USA · UK · Asia · Europe</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-2 hover:text-brand-orange transition-colors"><Users className="h-4 w-4 text-brand-orange" /> 1-on-1 Live Sessions</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-2 hover:text-brand-orange transition-colors"><Star className="h-4 w-4 text-brand-orange fill-current" /> 5-Star Parent Rated</span>
          </div>
        </div>
      </section>

      {/* Programs Grid Section */}
      <section id="programs-grid" className="py-20 md:py-28 bg-white scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Our Programs"
            title="Syllabus Built for Parents' Peace of Mind"
            subtitle="Explore our 7 structured programs designed with modern teaching methods to cultivate a continuous, lifelong love for the Quran in your household."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMS.map((program) => (
              <div key={program.id} className="premium-shadow-hover">
                <ProgramCard program={program} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-orange-50/30 border-y border-orange-50/60 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-brand-orange/3 rounded-full blur-2xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Simple Process"
            title="How It Works"
            subtitle="Start your family's sacred educational journey in three simple steps."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative mt-12">
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-white border border-orange-100 flex items-center justify-center font-bold text-xl text-brand-orange shadow-md relative z-10 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-charcoal mt-6 mb-2.5">{step.title}</h3>
                <p className="text-xs text-charcoal/60 leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid Section */}
      <section id="testimonials-grid" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Parent Success"
            title="Loved by Parents, Trusted by Students"
            subtitle="Read real, heartfelt stories from parent guardians who chose NoorHub Academy for their family's Quranic growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <TestimonialCard key={idx} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Why NoorHub Academy Section */}
      <section className="py-20 bg-charcoal text-white border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(249,115,22,0.03),transparent_40%)] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-widest block">NoorHub Advantage</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2">Why NoorHub Academy?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div key={idx} className="bg-white/5 border border-white/5 p-8 rounded-2xl flex flex-col items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-orange/15 text-brand-orange flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-2">{b.title}</h3>
                    <p className="text-xs text-white/60 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action Segment */}
      <section className="relative py-24 bg-gradient-to-r from-brand-orange to-accent-orange overflow-hidden text-center text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-6">
          <span className="text-white/80 text-xs font-bold uppercase tracking-widest">A Lifetime Blessing</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Your Child&apos;s Quran Journey <br className="hidden sm:inline" /> Starts Today.
          </h2>
          <p className="text-white/85 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Begin with 3 completely free trial lessons. No credit card, commitment, or contract required. Cancel or reschedule anytime.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center mt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto text-center bg-white hover:bg-orange-50 text-brand-orange font-bold py-4 px-10 rounded-full transition-all shadow-lg text-sm uppercase tracking-wide"
            >
              Get Started — It&apos;s Free to Try
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto text-center bg-transparent hover:bg-white/10 border border-white/30 text-white font-semibold py-4 px-10 rounded-full transition-all text-sm uppercase tracking-wide"
            >
              Meet Our Tutors
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
