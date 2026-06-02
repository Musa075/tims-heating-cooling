"use client";

import React, { useState } from "react";
import { MapPin, Map, Check, Radio } from "lucide-react";
import { SERVICE_AREAS } from "@/lib/constants";

export default function ServiceAreas() {
  const [activeArea, setActiveArea] = useState(0);

  return (
    <section id="service-areas" className="bg-light-brand py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left panel: Cities and listings */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1 bg-cooling/10 text-cooling px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <span>Middle Tennessee Coverage</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-brand tracking-tight">
                Our HVAC Service Areas
              </h2>
              <p className="text-slate-500 font-medium">
                We dispatch certified heating and cooling technicians daily throughout Spring Hill and neighboring cities. Click on a community to view details.
              </p>
            </div>

            {/* List selector */}
            <div className="space-y-3">
              {SERVICE_AREAS.map((area, idx) => (
                <button
                  key={area.name}
                  onClick={() => setActiveArea(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex justify-between items-center ${
                    activeArea === idx
                      ? "bg-white border-cooling shadow-md scale-[1.01]"
                      : "bg-slate-100/50 hover:bg-slate-100 border-transparent"
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2 rounded-xl flex items-center justify-center shrink-0 ${
                      activeArea === idx ? "bg-cooling/10 text-cooling" : "bg-slate-200 text-slate-500"
                    }`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm uppercase tracking-wider text-primary-brand">{area.name}, TN</h3>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">ZIP Code: {area.zip}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    activeArea === idx ? "border-cooling" : "border-slate-300"
                  }`}>
                    {activeArea === idx && <div className="w-2.5 h-2.5 rounded-full bg-cooling" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right panel: Graphic interactive map representation */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl overflow-hidden aspect-[4/3]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cooling/5 rounded-full filter blur-xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-heating/5 rounded-full filter blur-xl" />
              
              {/* Graphic map lines simulation */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 150 Q 150 100 250 150 T 400 150" fill="none" stroke="#6366F1" strokeWidth="2" />
                  <path d="M100 50 Q 200 200 300 100 T 400 50" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
                  <circle cx="120" cy="110" r="40" fill="none" stroke="#6366F1" strokeWidth="1" strokeDasharray="5,5" />
                  <circle cx="280" cy="180" r="60" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="5,5" />
                </svg>
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Radio className="w-4 h-4 text-heating animate-pulse" />
                    <span className="text-xs uppercase tracking-widest font-semibold text-slate-400">Live Coverage Zone</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-slate-800 text-cooling px-2.5 py-1 rounded-full border border-slate-700">
                    Active Dispatch
                  </span>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] text-heating uppercase tracking-widest font-extrabold">Currently Viewing</span>
                  <h3 className="text-3xl font-black">{SERVICE_AREAS[activeArea].name}, Tennessee</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-semibold">
                    {SERVICE_AREAS[activeArea].description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-semibold">Service Guarantee:</span>
                  <span className="text-white font-bold flex items-center gap-1">
                    <Check className="w-4 h-4 text-success-brand" />
                    Same-Day Availability
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
