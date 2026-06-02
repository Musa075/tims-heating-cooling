"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, Shield, Snowflake, Flame, ChevronDown } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled
          ? "bg-primary-brand/95 backdrop-blur-md shadow-lg py-3 text-white"
          : "bg-transparent py-5 text-primary-brand"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-cooling to-heating p-0.5 shadow-md">
              <div className="flex items-center justify-center w-full h-full bg-primary-brand rounded-[6px]">
                <span className="relative flex items-center">
                  <Snowflake className="w-4 h-4 text-cooling animate-pulse absolute -left-2" />
                  <Flame className="w-4 h-4 text-heating absolute -right-2" />
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-extrabold tracking-tight transition-colors duration-300 ${isScrolled ? "text-white" : "text-primary-brand"}`}>
                TIM'S
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-cooling">
                Heating & Cooling
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex space-x-5 text-sm font-medium items-center">
            {/* Services Dropdown */}
            <div className="relative group py-2">
              <button
                className={`flex items-center space-x-1 transition-colors hover:text-heating cursor-pointer focus:outline-none ${isScrolled ? "text-slate-200" : "text-slate-600"
                  }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {/* Dropdown panel */}
              <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900 border border-slate-800 text-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-2">
                {SERVICES.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${s.id}`}
                    className="flex flex-col p-2.5 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <span className="font-bold text-xs uppercase tracking-wider text-white hover:text-heating transition-colors">
                      {s.title}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                      {s.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {[
              { name: "Why Choose Us", href: "/why-choose-us" },
              { name: "Maintenance", href: "/maintenance" },
              { name: "Testimonials", href: "/testimonials" },
              { name: "Financing", href: "/financing" },
              { name: "FAQ", href: "/faq" },
              { name: "Contact", href: "/contact" }
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors hover:text-heating ${isScrolled ? "text-slate-200" : "text-slate-600"
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className={`flex items-center space-x-2 font-bold transition-colors ${isScrolled ? "text-heating hover:text-white" : "text-primary-brand hover:text-cooling"
                }`}
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/contact"
              className="bg-heating hover:bg-heating-hover text-primary-brand font-semibold px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Schedule Service
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className={`p-2 rounded-lg bg-indigo-tint/10 flex items-center justify-center ${isScrolled ? "text-white" : "text-primary-brand"
                }`}
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${isScrolled ? "text-white" : "text-primary-brand"
                } focus:outline-none`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary-brand text-white border-t border-slate-800 shadow-2xl py-6 px-4 space-y-4">
          <nav className="flex flex-col space-y-4 text-center">
            {/* Mobile Services Collapsible */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-center space-x-1 text-lg font-medium text-slate-300 hover:text-heating py-2"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileServicesOpen && (
                <div className="bg-slate-950/60 rounded-xl py-2 px-4 mt-1 grid grid-cols-2 gap-2 text-left">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.id}
                      href={`/services/${s.id}`}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileServicesOpen(false);
                      }}
                      className="text-xs text-slate-400 hover:text-white py-1.5 font-bold uppercase tracking-wider"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { name: "Why Choose Us", href: "/why-choose-us" },
              { name: "Maintenance", href: "/maintenance" },
              { name: "Testimonials", href: "/testimonials" },
              { name: "Financing", href: "/financing" },
              { name: "FAQ", href: "/faq" },
              { name: "Contact", href: "/contact" }
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-300 hover:text-heating py-2"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col items-center space-y-4 pt-4 border-t border-slate-800">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center space-x-2 font-bold text-heating text-lg"
            >
              <Phone className="w-5 h-5" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-heating hover:bg-heating-hover text-primary-brand font-bold py-3 rounded-lg shadow-lg"
            >
              Schedule Service
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
