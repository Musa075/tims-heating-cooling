"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Flame, CheckCircle } from "lucide-react";
import { WHY_CHOOSE_US, BUSINESS_INFO } from "@/lib/constants";

export default function WhyChooseUs() {
  const leftStats = [
    { value: "4.8", label: "Average rating" },
    { value: "100%", label: "Satisfaction Guarantee" },
    { value: "24/7", label: "Emergency Service" }
  ];

  return (
    <section id="why-choose-us" className="bg-white py-20 sm:py-28 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-0 -z-10 w-96 h-96 bg-cooling/5 rounded-full filter blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Panel: Big messaging & Stats */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1 bg-heating/10 text-heating px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <span>The Tim's Difference</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-brand tracking-tight leading-tight">
                Why Spring Hill Homeowners Trust Tim's
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed">
                We've built our local reputation on honest advice, quick response times, and premium quality repairs. We don't believe in pushy sales tactics or cutting corners.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100">
              {leftStats.map((stat, i) => (
                <div key={i} className="space-y-1 text-center lg:text-left">
                  <div className="text-3xl sm:text-4xl font-black text-primary-brand tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-bold text-muted-brand uppercase tracking-wider leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Verification highlights */}
            <div className="space-y-3.5 bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-md">
              <div className="flex items-center space-x-3 text-sm font-bold">
                <ShieldCheck className="w-5 h-5 text-heating shrink-0" />
                <span>Licensed, Bonded, and Insured</span>
              </div>
              <p className="text-xs text-slate-400">
                Rest easy knowing your property is protected. All technicians undergo strict background checks and continuous factory training.
              </p>
            </div>
          </div>

          {/* Right Panel: Features grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-slate-50 p-6 rounded-2xl border border-slate-100/80 space-y-3 hover:bg-indigo-tint/30 transition-all duration-300 hover:shadow-inner"
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-cooling shrink-0" />
                    <h3 className="text-sm font-extrabold text-primary-brand uppercase tracking-wider">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
