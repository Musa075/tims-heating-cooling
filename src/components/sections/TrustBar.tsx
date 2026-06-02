"use client";

import React from "react";
import { Star, ShieldCheck, Heart, CircleCheck, Sparkles } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    { icon: <Star className="w-5 h-5 text-heating fill-current" />, label: "4.8 Star Customer Rating" },
    { icon: <Heart className="w-5 h-5 text-cooling" />, label: "Locally Owned & Operated" },
    { icon: <ShieldCheck className="w-5 h-5 text-heating" />, label: "Residential HVAC Specialists" },
    { icon: <CircleCheck className="w-5 h-5 text-cooling" />, label: "Upfront, Honest Pricing" },
    { icon: <Sparkles className="w-5 h-5 text-heating" />, label: "Quality Workmanship Guaranteed" }
  ];

  return (
    <section className="bg-slate-900 border-y border-slate-800 py-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center lg:justify-between items-center gap-6 lg:gap-4">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center space-x-2.5 text-white/90">
              <span className="shrink-0 flex items-center justify-center p-1.5 rounded-lg bg-slate-800 border border-slate-700/80">
                {item.icon}
              </span>
              <span className="text-sm font-bold tracking-tight">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
