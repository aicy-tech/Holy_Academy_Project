"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail, Phone, Clock, AlertCircle, CheckCircle2, Sparkles, ShieldCheck
} from "lucide-react";

const PROGRAMS_LIST = [
  "Hifz (Quran Memorization)",
  "Nazra (Quran Reading)",
  "Quran with Tajweed",
  "Memorization of Duas & Surahs",
  "Basic Islamiat",
  "Arabic Language — Beginner Level",
  "Arabic Language — Intermediate & Advanced Level"
];

function ContactContent() {
  const searchParams = useSearchParams();
  const initialProgram = searchParams.get("program") || "";

  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    childAge: "",
    country: "United States",
    email: "",
    phone: "",
    program: initialProgram,
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.parentName || !formData.childName || !formData.childAge || !formData.email || !formData.phone || !formData.program) {
      setError("Please fill in all required fields (*).");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuccess(true);
      } else {
        setError(result.error || "An error occurred while submitting your admission inquiry. Please try again.");
      }
    } catch (err) {
      console.error("Admission form fetch failure:", err);
      setError("Unable to connect to the server. Please verify your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Banner Headers */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-brand-orange text-xs font-bold uppercase tracking-widest block mb-2">Enrollment Desk</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal tracking-tight leading-tight">
            Start Your Child&apos;s <span className="text-brand-orange">Quran Journey</span>
          </h1>
          <p className="text-charcoal/60 text-sm md:text-base mt-4">
            Fill in the admission inquiry form below. Our academic coordinators typically respond within 24 hours via WhatsApp or email to schedule your child&apos;s 3 free trial sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">

          {/* Left Column: Interactive Form */}
          <div className="lg:col-span-7">
            {success ? (
              <div className="bg-white border-2 border-brand-orange/40 rounded-3xl p-8 text-center shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100/35 rounded-full blur-2xl pointer-events-none"></div>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-orange-50 text-brand-orange mb-6">
                  <CheckCircle2 className="h-8 w-8 animate-bounce" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-charcoal mb-3 flex items-center justify-center gap-2">
                  Inquiry Transmitted! <Sparkles className="h-5 w-5 text-brand-orange" />
                </h3>
                <p className="text-charcoal/80 text-sm max-w-md mx-auto mb-6 leading-relaxed">
                  Assalamu Alaikum, <strong className="text-brand-orange">{formData.parentName}</strong>. Your premium admission inquiry for <strong className="text-brand-orange">{formData.childName}</strong> has been registered securely.
                </p>
                <div className="bg-orange-50/40 border border-orange-100/50 p-4 rounded-xl max-w-sm mx-auto mb-8 text-xs text-charcoal/60 text-left space-y-2">
                  <div className="flex justify-between"><span>Selected Program:</span> <strong className="text-charcoal truncate ml-2">{formData.program}</strong></div>
                  <div className="flex justify-between"><span>WhatsApp Phone:</span> <strong className="text-charcoal">{formData.phone}</strong></div>
                  <div className="flex justify-between"><span>Selected Country:</span> <strong className="text-charcoal">{formData.country}</strong></div>
                </div>
                <button
                  onClick={() => {
                    setSuccess(false);
                    setFormData({
                      parentName: "",
                      childName: "",
                      childAge: "",
                      country: "United States",
                      email: "",
                      phone: "",
                      program: "",
                      message: ""
                    });
                  }}
                  className="bg-brand-orange hover:bg-accent-orange text-white font-bold py-3.5 px-8 rounded-full transition-all tracking-wider text-xs uppercase shadow-md shadow-orange-500/10"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col gap-5">
                <h3 className="text-lg font-bold text-charcoal border-b border-gray-100 pb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-brand-orange" /> Admission Form
                </h3>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2.5 text-xs">
                    <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Parent Name */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                      Parent Name <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="e.g. Bilal Ahmed"
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal placeholder-gray-400 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-all font-medium"
                    />
                  </div>

                  {/* Child Name */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                      Child Name <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="childName"
                      required
                      value={formData.childName}
                      onChange={handleChange}
                      placeholder="e.g. Yusuf"
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal placeholder-gray-400 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Child Age */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                      Child Age <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="number"
                      name="childAge"
                      required
                      min={1}
                      max={120}
                      value={formData.childAge}
                      onChange={handleChange}
                      placeholder="7"
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal placeholder-gray-400 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-all font-medium"
                    />
                  </div>

                  {/* Country */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                      Country <span className="text-brand-orange">*</span>
                    </label>
                    <select
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal focus:border-brand-orange outline-none transition-all font-medium"
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Pakistan">Pakistan</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                      Email Address <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. parent@example.com"
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal placeholder-gray-400 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-all font-medium"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                      Phone Number (WhatsApp) <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +1 (555) 019-9000"
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal placeholder-gray-400 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Program dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                    Program of Interest <span className="text-brand-orange">*</span>
                  </label>
                  <select
                    name="program"
                    required
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal focus:border-brand-orange outline-none transition-all font-medium"
                  >
                    <option value="" disabled>Select a Program</option>
                    {PROGRAMS_LIST.map((prog) => (
                      <option key={prog} value={prog}>
                        {prog}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                    Special Requirements / Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your child's previous Quran study, preferred timezone schedule, or general queries."
                    className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-charcoal placeholder-gray-400 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-all resize-none font-medium"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-orange hover:bg-accent-orange text-white font-bold py-4 rounded-xl transition-all duration-200 tracking-wider text-xs uppercase shadow-md shadow-orange-500/10 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Transmitting Inquiry...
                    </>
                  ) : (
                    "Submit Admission Inquiry"
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Information details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-gray-50/50 border border-gray-100 p-6 md:p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-serif font-bold text-charcoal flex items-center gap-1.5">
                Global Support Office
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100/50 text-brand-orange flex items-center justify-center shrink-0">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">Email Address</span>
                    <a href="mailto:support@noorhubacademy.com" className="text-sm font-semibold text-charcoal hover:text-brand-orange">
                      support@noorhubacademy.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100/50 text-brand-orange flex items-center justify-center shrink-0">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">WhatsApp support</span>
                    <a href="tel:+18005550199" className="text-sm font-semibold text-charcoal hover:text-brand-orange">
                      +1 (800) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100/50 text-brand-orange flex items-center justify-center shrink-0">
                    <Clock className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">Admissions Response Time</span>
                    <span className="text-xs font-semibold text-charcoal block mt-0.5">
                      We typically respond within 24 hours.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Parent safety guidelines box */}
            <div className="bg-orange-50/30 border border-orange-100/50 p-6 md:p-8 rounded-3xl space-y-4">
              <h4 className="text-sm font-bold text-brand-orange flex items-center gap-1.5 uppercase tracking-wide">
                <ShieldCheck className="h-5 w-5" /> Parent Safety Promise
              </h4>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                All virtual sessions at NoorHub Academy are private, fully interactive 1-on-1 classrooms that are continuously evaluated to guarantee child safety, warm encouragement, and rigorous academic quality.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default function ContactClient() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-white text-charcoal">
        <div className="animate-spin h-8 w-8 border-4 border-brand-orange border-t-transparent rounded-full" />
      </div>
    }>
      <ContactContent />
    </Suspense>
  );
}
