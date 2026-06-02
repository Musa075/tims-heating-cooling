import React from "react";
import { Phone, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-primary-brand/95 backdrop-blur-md border-t border-slate-800 shadow-2xl px-4 py-3">
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="flex items-center justify-center space-x-2 bg-slate-900 border border-slate-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95"
        >
          <Phone className="w-5 h-5 text-cooling animate-pulse" />
          <span>Call Now</span>
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center space-x-2 bg-heating hover:bg-heating-hover text-primary-brand font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95"
        >
          <Calendar className="w-5 h-5" />
          <span>Get Estimate</span>
        </a>
      </div>
    </div>
  );
}
