"use client";

import React from "react";
import { HandCoins, Landmark, Percent, ClipboardCheck, ArrowRight } from "lucide-react";

export default function FinancingSection() {
  const financingPoints = [
    {
      icon: <Landmark className="w-6 h-6 text-heating" />,
      title: "Flexible Monthly Payments",
      desc: "Fit your HVAC purchase into your budget with manageable payment schedules tailored to your household income."
    },
    {
      icon: <Percent className="w-6 h-6 text-cooling" />,
      title: "Low Promotional Rates",
      desc: "Take advantage of special low-interest financing or no-interest terms for eligible equipment replacements."
    },
    {
      icon: <ClipboardCheck className="w-6 h-6 text-heating" />,
      title: "Quick & Easy Approval",
      desc: "Complete the online application in minutes. Most homeowners receive credit decisions almost instantly."
    }
  ];

  return (
    <section id="financing" className="bg-white py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-primary-brand rounded-3xl p-8 sm:p-12 md:p-16 border border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Overlay graphics */}
          <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-cooling/10 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-6 text-white text-center lg:text-left">
              <div className="inline-flex items-center space-x-1.5 bg-heating/10 text-heating px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-heating/20">
                <HandCoins className="w-4 h-4" />
                <span>Flexible HVAC Financing</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Upgrade Today, Pay Over Time
              </h2>
              <p className="text-sm text-slate-400 font-medium leading-relaxed">
                Don't let budget constraints prevent you from securing your home's comfort. We offer multiple financing options through trusted local institutions to make system replacements stress-free.
              </p>
              
              <div className="pt-2 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <a
                  href="/contact"
                  className="bg-heating hover:bg-heating-hover text-primary-brand font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center justify-center space-x-2"
                >
                  <span>Apply For Financing</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 space-y-6">
              {financingPoints.map((point, index) => (
                <div
                  key={index}
                  className="bg-slate-950/40 border border-slate-800/80 p-5 sm:p-6 rounded-2xl flex items-start space-x-4 hover:border-slate-700/60 transition-colors"
                >
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl shrink-0 flex items-center justify-center">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">{point.title}</h3>
                    <p className="text-xs text-slate-400 font-semibold leading-relaxed mt-1">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
