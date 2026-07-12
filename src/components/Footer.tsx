"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Programs", href: "/programs" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const programs = [
    { name: "Hifz (Quran Memorization)", href: "/programs#hifz" },
    { name: "Nazra (Quran Reading)", href: "/programs#nazra" },
    { name: "Quran with Tajweed", href: "/programs#tajweed" },
    { name: "Memorization of Duas", href: "/programs#duas-surahs" },
    { name: "Basic Islamiat", href: "/programs#islamiat" },
  ];

  return (
    <footer className="bg-charcoal text-white/70 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Foot top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-white/5">

          {/* Logo & Slogan column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-brand-orange text-white font-bold flex items-center justify-center text-xl shadow-lg shadow-orange-500/10">
                ن
              </div>
              <div className="flex flex-col">
                <span className="text-white font-sans tracking-wide text-lg font-bold leading-none">
                  NoorHub
                </span>
                <span className="text-brand-orange text-[10px] tracking-widest font-semibold uppercase mt-0.5">
                  Academy
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/60 mt-2">
              A premium, parent-trusted Islamic EdTech platform teaching Quran recitation, Hifz, Tajweed, and Arabic to children & families worldwide.
            </p>
            {/* Social icons using clean, reliable Inline SVGs */}
            <div className="flex gap-4 mt-4 text-white/50 hover:text-white transition-all">
              <a href="#" className="hover:text-brand-orange transition-colors" aria-label="Facebook">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-orange transition-colors" aria-label="Instagram">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-orange transition-colors" aria-label="Youtube">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-orange transition-colors" aria-label="WhatsApp">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.011 12 .011c3.2 0 6.205 1.246 8.462 3.511C22.719 5.787 23.96 8.795 23.96 12c-.004 6.651-5.34 11.988-11.939 11.988-2.005-.001-3.975-.503-5.767-1.46L0 24zm6.59-3.814c1.684.997 3.504 1.523 5.37 1.524 5.485 0 9.948-4.464 9.952-9.95.002-2.657-1.02-5.155-2.879-7.017C17.17 2.88 14.685 1.855 12 1.855 6.516 1.855 2.057 6.315 2.054 11.8c-.001 1.954.512 3.86 1.487 5.545l-.974 3.556 3.639-.955zM17.41 14.28c-.297-.15-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.073-.297-.15-1.255-.463-2.39-1.353-.883-.787-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.007-.242-.384-.487-.332-.669-.335-.173-.003-.371-.003-.57-.003-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 2.462 1.791 4.845 2.039 5.093.249.248 3.526 2.713 8.542 4.872 1.193.513 2.124.82 2.85 1.05.197.062 1.144.331 1.95.143.901-.212 2.766-.744 3.162-1.463.397-.718.397-1.334.279-1.463-.119-.129-.417-.228-.715-.378z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider relative after:absolute after:bottom-[-4px] after:left-0 after:w-6 after:h-[2px] after:bg-brand-orange">
              Explore
            </h4>
            <div className="grid grid-cols-1 gap-2.5 mt-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm hover:text-brand-orange transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Programs Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider relative after:absolute after:bottom-[-4px] after:left-0 after:w-6 after:h-[2px] after:bg-brand-orange">
              Programs
            </h4>
            <div className="grid grid-cols-1 gap-2.5 mt-2">
              {programs.map((p) => (
                <Link
                  key={p.name}
                  href={p.href}
                  className="text-sm hover:text-brand-orange transition-colors truncate"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider relative after:absolute after:bottom-[-4px] after:left-0 after:w-6 after:h-[2px] after:bg-brand-orange">
              Global Support
            </h4>
            <div className="flex flex-col gap-3 mt-2 text-sm">
              <a
                href="mailto:support@noorhubacademy.com"
                className="hover:text-brand-orange transition-colors flex items-center gap-2"
              >
                <Mail className="h-4.5 w-4.5 text-brand-orange shrink-0" />
                <span className="truncate">support@noorhubacademy.com</span>
              </a>
              <a
                href="tel:+18005550199"
                className="hover:text-brand-orange transition-colors flex items-center gap-2"
              >
                <Phone className="h-4.5 w-4.5 text-brand-orange shrink-0" />
                <span>+1 (800) 555-0199</span>
              </a>
              <div className="flex items-start gap-2 text-white/50 text-xs mt-1">
                <MapPin className="h-4.5 w-4.5 text-brand-orange shrink-0 mt-0.5" />
                <span>Serving Families across USA, UK, Asia & Europe 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Foot Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 text-xs text-white/40">
          <p>© {currentYear} NoorHub Academy. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-[10px] border border-white/10 px-2 py-0.5 rounded text-white/30 uppercase tracking-widest font-bold">
              USA · UK · Asia · Europe
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
