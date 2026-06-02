"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import { TESTIMONIALS, BUSINESS_INFO } from "@/lib/constants";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="bg-light-brand py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 bg-heating/10 text-heating px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-brand tracking-tight">
            Loved By Spring Hill Homeowners
          </h2>
          <p className="text-slate-500 font-medium">
            Read real feedback from local residents who trust us for their heating and cooling repairs.
          </p>
        </div>

        {/* Mobile Testimonials (Slider / Carousel style) */}
        <div className="md:hidden space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100/80 min-h-[220px] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold text-cooling uppercase tracking-wider">Verified Reviewer</span>
                <div className="flex text-heating">
                  {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-sm italic text-slate-600 leading-relaxed font-medium">
                "{TESTIMONIALS[activeIndex].text}"
              </p>
            </div>

            <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
              <div>
                <h4 className="font-extrabold text-sm text-primary-brand">{TESTIMONIALS[activeIndex].name}</h4>
                <p className="text-[10px] text-muted-brand uppercase font-bold tracking-wider">{TESTIMONIALS[activeIndex].city}</p>
              </div>
            </div>
          </div>

          {/* Carousel Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-primary-brand shadow-sm active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-primary-brand shadow-sm active:scale-95 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop Testimonials (Grid style) */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-md border border-slate-100/80 flex flex-col justify-between hover:shadow-lg hover:border-cooling/15 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-cooling uppercase tracking-widest bg-indigo-tint px-2 py-0.5 rounded-full">
                    Verified Customer
                  </span>
                  <div className="flex text-heating">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs italic text-slate-500 leading-relaxed font-semibold">
                  "{t.text}"
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-50">
                <h4 className="font-extrabold text-sm text-primary-brand">{t.name}</h4>
                <p className="text-[9px] text-muted-brand uppercase font-extrabold tracking-widest">{t.city}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary review numbers */}
        <div className="mt-12 text-center">
          <p className="text-xs text-muted-brand font-bold uppercase tracking-widest">
            Licensed & trusted in Middle TN. Read more on Google & Facebook.
          </p>
        </div>

      </div>
    </section>
  );
}
