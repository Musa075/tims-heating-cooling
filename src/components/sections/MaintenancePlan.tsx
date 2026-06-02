"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, ChevronRight } from "lucide-react";
import { MAINTENANCE_PLAN_BENEFITS } from "@/lib/constants";
import { MaintenanceSignUpForm } from "../forms/LeadForms";

export default function MaintenancePlan() {
  return (
    <section id="maintenance" className="bg-white py-20 sm:py-28 relative overflow-hidden">
      {/* Visual background gradient grid lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Panel: Plan description and benefits list */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 bg-cooling/10 text-cooling px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-cooling" />
                <span>HVAC Maintenance Plan</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-brand tracking-tight">
                Join Our Comfort Club & Save
              </h2>
              <p className="text-slate-500 font-medium">
                Prevent costly system failures, keep warranties valid, and lock in absolute priority dispatch with Tim's Heating and Cooling annual maintenance plan.
              </p>
            </div>

            {/* Benefits detail list */}
            <div className="space-y-4">
              {MAINTENANCE_PLAN_BENEFITS.map((benefit, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-cooling shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-primary-brand uppercase tracking-wider">{benefit.title}</h3>
                    <p className="text-xs text-slate-500 font-semibold mt-1 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-primary-brand uppercase tracking-wider">
              <span>Plans start at just</span>
              <span className="text-lg font-black text-cooling">$14.99 / Month</span>
            </div>
          </div>

          {/* Right Panel: Lead capture sign-up form */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Outer accent borders */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cooling to-heating opacity-30 blur-sm -z-10" />
              <MaintenanceSignUpForm />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
