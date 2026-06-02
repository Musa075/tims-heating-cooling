"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, ShieldCheck, CalendarRange } from "lucide-react";
import { SERVICES } from "@/lib/constants";

// 1. Free Estimate Form
export function FreeEstimateForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  if (status === "success") {
    return (
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-8 text-center space-y-4 shadow-xl">
        <div className="flex justify-center">
          <CheckCircle2 className="w-16 h-16 text-success-brand animate-bounce" />
        </div>
        <h3 className="text-xl font-bold">Estimate Request Received!</h3>
        <p className="text-sm text-slate-400">
          Thank you, <strong className="text-white">{formData.name}</strong>. One of our HVAC advisors will call you shortly at <span className="text-white font-medium">{formData.phone}</span> to discuss your project.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-100 space-y-5">
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-primary-brand">Get a Free Estimate</h3>
        <p className="text-xs text-muted-brand">Schedule a no-obligation quotes for replacements or installs.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Full Name</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Phone Number</label>
            <input
              type="tel"
              required
              placeholder="(931) 555-0199"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Required Service</label>
          <select
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
          >
            <option value="">Select Service...</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Project Details</label>
          <textarea
            rows={3}
            placeholder="Describe your heating or cooling system needs..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center space-x-2 bg-cooling hover:bg-cooling-hover text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50"
      >
        <span>{status === "submitting" ? "Sending Request..." : "Request Free Estimate"}</span>
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}

// 2. Service Booking Form (Schedule Service)
export function ServiceBookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    issueType: "",
    preferredTime: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  if (status === "success") {
    return (
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-8 text-center space-y-4 shadow-xl">
        <div className="flex justify-center">
          <CalendarRange className="w-16 h-16 text-heating animate-bounce" />
        </div>
        <h3 className="text-xl font-bold">Service Scheduled!</h3>
        <p className="text-sm text-slate-400">
          Booking confirmed for <strong className="text-white">{formData.name}</strong>. Our dispatcher will contact you at <span className="text-white font-medium">{formData.phone}</span> within 1 hour to finalize your time slot.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-5">
      <div className="space-y-1">
        <div className="inline-flex items-center space-x-1.5 bg-heating/10 text-heating px-2.5 py-1 rounded-full text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-heating animate-ping" />
          <span>Fast Spring Hill Response</span>
        </div>
        <h3 className="text-xl font-bold text-white">Book Repair / Maintenance</h3>
        <p className="text-xs text-slate-400">Fast, local dispatch directly to your home or business.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Your Name</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 focus:border-heating rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Phone Number</label>
            <input
              type="tel"
              required
              placeholder="(931) 555-0199"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-heating rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</label>
            <input
              type="email"
              required
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-heating rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Street Address in Middle TN</label>
          <input
            type="text"
            required
            placeholder="123 Main St, Spring Hill, TN"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 focus:border-heating rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Issue Type</label>
            <select
              required
              value={formData.issueType}
              onChange={(e) => setFormData({ ...formData, issueType: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-heating rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
            >
              <option value="">Select issue...</option>
              <option value="AC Repair">AC System Not Cooling</option>
              <option value="AC Installation">New AC Quote</option>
              <option value="Furnace Repair">Furnace/Heating Not Warm</option>
              <option value="Heat Pump">Heat Pump Issue</option>
              <option value="Maintenance">Routine Tune-Up</option>
              <option value="Other">Other (Describe below)</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Preferred Time</label>
            <select
              required
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-heating rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
            >
              <option value="">Select timeframe...</option>
              <option value="Emergency (ASAP)">Emergency (ASAP)</option>
              <option value="Morning (8AM - 12PM)">Morning (8AM - 12PM)</option>
              <option value="Afternoon (12PM - 4PM)">Afternoon (12PM - 4PM)</option>
              <option value="Evening (4PM - 7PM)">Evening (4PM - 7PM)</option>
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center space-x-2 bg-heating hover:bg-heating-hover text-primary-brand font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
      >
        <span>{status === "submitting" ? "Scheduling Call..." : "Submit Service Booking"}</span>
        <CalendarRange className="w-4 h-4" />
      </button>
    </form>
  );
}

// 3. Maintenance Membership Form
export function MaintenanceSignUpForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    systems: "1"
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  if (status === "success") {
    return (
      <div className="bg-indigo-tint border border-cooling/20 text-primary-brand rounded-2xl p-8 text-center space-y-4 shadow-xl">
        <div className="flex justify-center">
          <ShieldCheck className="w-16 h-16 text-cooling animate-bounce" />
        </div>
        <h3 className="text-xl font-bold">Welcome to the Club!</h3>
        <p className="text-sm text-slate-600">
          Registration successful for <strong className="text-primary-brand">{formData.name}</strong>. We've sent a welcome packet and verification email to <span className="text-primary-brand font-medium">{formData.email}</span>. A technician will contact you to schedule your initial tune-up.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-100 space-y-5">
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-primary-brand flex items-center gap-1.5">
          <ShieldCheck className="w-6 h-6 text-cooling" />
          <span>Join Maintenance Plan</span>
        </h3>
        <p className="text-xs text-muted-brand">Lock in VIP status, priority service, and 15% repair discounts.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Your Name</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Phone Number</label>
            <input
              type="tel"
              required
              placeholder="(931) 555-0199"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-primary-brand uppercase tracking-wider mb-1">Number of HVAC Systems</label>
          <select
            value={formData.systems}
            onChange={(e) => setFormData({ ...formData, systems: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 focus:border-cooling focus:bg-white rounded-lg px-4 py-2.5 text-sm text-primary-brand outline-none transition-colors"
          >
            <option value="1">1 System ($14.99/mo)</option>
            <option value="2">2 Systems ($24.99/mo)</option>
            <option value="3+">3+ Systems ($34.99/mo)</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center space-x-2 bg-primary-brand hover:bg-slate-900 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50"
      >
        <span>{status === "submitting" ? "Processing..." : "Enroll in Maintenance Plan"}</span>
        <ShieldCheck className="w-4 h-4 text-heating" />
      </button>
    </form>
  );
}
