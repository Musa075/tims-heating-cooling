"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, Star, Map } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { ServiceBookingForm, FreeEstimateForm } from "../forms/LeadForms";

export default function ContactSection() {
  const [activeFormTab, setActiveFormTab] = useState<"book" | "estimate">("book");

  return (
    <section id="contact" className="bg-light-brand py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left panel: Info + Map */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 bg-cooling/10 text-cooling px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <span>Direct Contact</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-brand tracking-tight">
                Connect With Us Today
              </h2>
              <p className="text-slate-500 font-medium">
                Need immediate HVAC repair, a system replacement estimate, or have general questions? Contact Tim's Heating and Cooling using any method below.
              </p>
            </div>

            {/* Direct contact info card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-md space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-indigo-tint text-cooling rounded-xl shrink-0 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-muted-brand uppercase tracking-wider">Call or Text</h4>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-xl font-extrabold text-primary-brand hover:text-cooling mt-1 block">
                    {BUSINESS_INFO.phone}
                  </a>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">Direct dispatch lines open 24/7 for emergencies.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-indigo-tint text-cooling rounded-xl shrink-0 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-muted-brand uppercase tracking-wider">Office Address</h4>
                  <span className="text-sm font-bold text-primary-brand mt-1 block">
                    {BUSINESS_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-indigo-tint text-cooling rounded-xl shrink-0 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-muted-brand uppercase tracking-wider">Business Hours</h4>
                  <div className="space-y-1 mt-1 text-xs text-slate-500 font-semibold">
                    {BUSINESS_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between space-x-4">
                        <span>{h.days}:</span>
                        <span className="text-primary-brand font-bold">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Iframe */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-slate-100/80 aspect-[16/9] w-full relative">
              <iframe
                title="Tim's Heating & Cooling Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3237.8671027247997!2d-86.914377!3d35.7540711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88637f5027e729db%3A0x36e65cb3d883db09!2sTim&#39;s%20Heating%20and%20Cooling!5e0!3m2!1sen!2s!4v1780390383485!5m2!1sen!2s"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right panel: Tabbed Form Selection */}
          <div className="lg:col-span-6 w-full">
            {/* Tabs selector */}
            <div className="flex bg-slate-200/60 p-1.5 rounded-2xl mb-6 max-w-sm">
              <button
                onClick={() => setActiveFormTab("book")}
                className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
                  activeFormTab === "book"
                    ? "bg-white text-primary-brand shadow-sm"
                    : "text-slate-500 hover:text-primary-brand"
                }`}
              >
                Book Service
              </button>
              <button
                onClick={() => setActiveFormTab("estimate")}
                className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
                  activeFormTab === "estimate"
                    ? "bg-white text-primary-brand shadow-sm"
                    : "text-slate-500 hover:text-primary-brand"
                }`}
              >
                Free Estimate
              </button>
            </div>

            <div className="relative">
              {activeFormTab === "book" ? (
                <ServiceBookingForm />
              ) : (
                <FreeEstimateForm />
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
