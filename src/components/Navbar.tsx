"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Programs", href: "/programs" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-md py-3"
          : "bg-white border-b border-transparent py-4 md:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-brand-orange text-white font-bold flex items-center justify-center text-xl shadow-lg shadow-orange-500/10 group-hover:bg-accent-orange transition-colors">
              ن
            </div>
            <div className="flex flex-col">
              <span className="text-charcoal font-sans tracking-wide text-lg font-bold leading-none">
                NoorHub
              </span>
              <span className="text-brand-orange text-[10px] tracking-widest font-semibold uppercase mt-0.5">
                Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold tracking-wide transition-all ${
                  isActive(link.href)
                    ? "text-brand-orange font-bold relative after:absolute after:bottom-[-6px] after:left-0 after:right-0 after:h-[2.5px] after:bg-brand-orange after:rounded-full"
                    : "text-charcoal/70 hover:text-brand-orange"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Call To Action */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact?enroll=true"
              className="bg-brand-orange hover:bg-accent-orange text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-all duration-200 shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/15"
            >
              Enroll Now
            </Link>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal/80 hover:text-brand-orange p-2 rounded-lg"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed inset-0 z-45 transform transition-all duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Background Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Menu Side panel */}
        <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-6 flex flex-col justify-between shadow-2xl border-l border-orange-50">
          <div>
            <div className="flex items-center justify-between border-b border-orange-50 pb-4 mb-6">
              <span className="text-charcoal font-sans text-base font-bold">
                NoorHub Academy
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-charcoal/60 hover:text-brand-orange p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-semibold px-4 py-3 rounded-xl transition-all ${
                    isActive(link.href)
                      ? "bg-orange-50 text-brand-orange"
                      : "text-charcoal/70 hover:bg-orange-50/50 hover:text-brand-orange"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-8 pt-4 border-t border-orange-50">
            <Link
              href="/contact?enroll=true"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-brand-orange hover:bg-accent-orange text-white font-semibold py-3.5 rounded-full transition-all shadow-md shadow-orange-500/10"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
