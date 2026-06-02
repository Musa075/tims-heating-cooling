"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { FAQS } from "@/lib/constants";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 bg-cooling/10 text-cooling px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-brand tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 font-medium">
            Got questions about our services, plans, or emergency dispatch? Find answers below.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`bg-slate-50 rounded-2xl border transition-all ${
                  isOpen ? "border-cooling shadow-sm bg-white" : "border-slate-100 hover:bg-slate-100/60"
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-5 sm:p-6 flex justify-between items-center space-x-4 focus:outline-none"
                >
                  <span className="font-extrabold text-sm sm:text-base text-primary-brand tracking-tight">
                    {faq.q}
                  </span>
                  <span className={`p-1.5 rounded-lg shrink-0 transition-colors ${
                    isOpen ? "bg-cooling/10 text-cooling" : "bg-slate-200 text-slate-500"
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {/* Accordion Content Panel */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[300px] border-t border-slate-50" : "max-h-0"
                  }`}
                >
                  <div className="p-5 sm:p-6 text-sm text-slate-500 font-semibold leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
