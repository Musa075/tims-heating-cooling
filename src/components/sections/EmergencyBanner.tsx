"use client";

import React from "react";
import { PhoneCall, AlertTriangle, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function EmergencyBanner() {
  return (
    <section className="bg-gradient-to-r from-cooling via-indigo-600 to-primary-brand py-8 relative overflow-hidden shadow-2xl">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0 text-white">
          {/* Text labels */}
          <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
            <div className="p-3 bg-white/10 rounded-2xl border border-white/20 animate-pulse">
              <AlertTriangle className="w-6 h-6 text-heating fill-current" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight uppercase">Need HVAC Help Today?</h3>
              <p className="text-xs text-indigo-tint/80 font-bold uppercase tracking-widest mt-0.5">
                Fast diagnostic dispatch & emergency repairs for Spring Hill, TN
              </p>
            </div>
          </div>

          {/* Contact buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-heating hover:bg-heating-hover text-primary-brand font-black py-4 px-8 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-3.5"
            >
              <PhoneCall className="w-5 h-5 animate-bounce" />
              <span className="text-base tracking-tight">{BUSINESS_INFO.phone}</span>
            </a>
            
            <a
              href="#contact"
              className="bg-white/10 hover:bg-white/15 border border-white/20 font-bold py-4 px-6 rounded-xl transition-all inline-flex items-center space-x-2 text-sm"
            >
              <ShieldCheck className="w-4 h-4 text-heating" />
              <span>Request Dispatch Online</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
