"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Calendar, Star, ShieldCheck, Clock, Award } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-tint via-white to-white pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 -z-10 w-[50%] h-[100%] bg-gradient-to-bl from-cooling/10 to-transparent rounded-full filter blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 left-10 -z-10 w-72 h-72 bg-heating/5 rounded-full filter blur-2xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Quick alert banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-slate-900 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-md"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-heating animate-ping" />
              <span>Need Emergency AC or Heat Help? We Are Dispatched Now!</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-brand tracking-tight leading-none"
            >
              Fast & Reliable <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cooling to-indigo-600">
                Heating & Cooling
              </span>{" "}
              Services <br />
              in Spring Hill, TN
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-brand max-w-xl mx-auto lg:mx-0 font-medium"
            >
              Trusted local HVAC experts providing repairs, installations, maintenance, and 24/7 emergency service. Family-owned and committed to upfront honest pricing.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5 text-heating animate-pulse" />
                <span>Call Now: {BUSINESS_INFO.phone}</span>
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center space-x-2 bg-heating hover:bg-heating-hover text-primary-brand font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                <span>Request Free Estimate</span>
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg sm:max-w-none mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-heating fill-current shrink-0" />
                <div>
                  <div className="text-sm font-bold text-primary-brand">{BUSINESS_INFO.rating} Stars</div>
                  <div className="text-[10px] font-semibold text-muted-brand uppercase tracking-wider">Top Rated</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-cooling shrink-0" />
                <div>
                  <div className="text-sm font-bold text-primary-brand">Licensed</div>
                  <div className="text-[10px] font-semibold text-muted-brand uppercase tracking-wider">& Insured</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-heating shrink-0" />
                <div>
                  <div className="text-sm font-bold text-primary-brand">Fast Response</div>
                  <div className="text-[10px] font-semibold text-muted-brand uppercase tracking-wider">Times</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-cooling shrink-0" />
                <div>
                  <div className="text-sm font-bold text-primary-brand">Local HVAC</div>
                  <div className="text-[10px] font-semibold text-muted-brand uppercase tracking-wider">Experts</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Graphical/Illustrative Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Visual representation card */}
            <div className="relative bg-gradient-to-br from-slate-900 to-primary-brand text-white p-8 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cooling/10 rounded-full filter blur-xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-heating/10 rounded-full filter blur-2xl" />

              <div className="relative z-10 space-y-6">
                <div className="flex justify-between items-start">
                  <span className="bg-cooling/20 text-cooling px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-cooling/30">
                    Spring Hill, TN
                  </span>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-heating fill-current" />
                    ))}
                  </div>
                </div>

                <div className="py-4 border-y border-slate-800/80 space-y-2">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Featured Protection</div>
                  <h4 className="text-xl font-bold text-white">Full-System Precision Tune-Ups</h4>
                  <p className="text-xs text-slate-400">Ensure your AC and furnace don't fail you. Prevent system breakdowns and enjoy high-efficiency comfort.</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Response Guarantee:</span>
                    <span className="text-white font-bold">Under 2 Hours</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Local Area Dispatch:</span>
                    <span className="text-white font-bold">Spring Hill & Columbia</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#contact"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-cooling to-indigo-600 hover:from-indigo-600 hover:to-cooling text-white font-bold py-3.5 rounded-xl shadow-lg transition-all"
                  >
                    <span>Request Service Online</span>
                    <Calendar className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
