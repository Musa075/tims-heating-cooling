import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Phone, CheckCircle, Clock } from "lucide-react";
import { SERVICES, BUSINESS_INFO } from "@/lib/constants";
import PageHero from "@/components/sections/PageHero";
import TrustBar from "@/components/sections/TrustBar";
import { ServiceBookingForm } from "@/components/forms/LeadForms";
import EmergencyBanner from "@/components/sections/EmergencyBanner";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Dynamic metadata generator matching Next.js 15
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) {
    return {
      title: "Service Not Found | Tim's Heating & Cooling"
    };
  }

  return {
    title: `${service.title} | Tim's Heating & Cooling Spring Hill TN`,
    description: service.description,
    keywords: [
      `${service.title} Spring Hill TN`,
      `${service.title} Columbia TN`,
      `${service.title} HVAC TN`,
      `Tim's Heating and Cooling ${service.title}`
    ]
  };
}

// Generate static params for static site generation
export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.id
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  // Background image mapping for all 8 services
  const bgImages: Record<string, string> = {
    "ac-repair": "/images/ac-repair-hero.png",
    "ac-installation": "/images/ac-installation-hero.png",
    "heating-repair": "/images/heating-repair-hero.png",
    "furnace-installation": "/images/furnace-installation-hero.png",
    "heat-pumps": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    "hvac-maintenance": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    "emergency-hvac": "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=1200&q=80",
    "indoor-air-quality": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
  };

  const bgImage = bgImages[service.id];

  return (
    <>
      <PageHero
        title={service.title}
        description={service.description}
        currentPage={`Services / ${service.title}`}
        backgroundImage={bgImage}
      />
      
      <TrustBar />

      <section className="bg-white py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Details about the service */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-extrabold text-primary-brand tracking-tight">
                  Professional {service.title} in Spring Hill & Surrounding Areas
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  When you need expert {service.title} services in Middle Tennessee, turn to Tim's Heating and Cooling. Our experienced and certified technicians are committed to providing the honest advice and quality repairs you deserve.
                </p>
              </div>

              {/* Service inclusions */}
              <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100 space-y-6">
                <h3 className="text-lg font-bold text-primary-brand uppercase tracking-wider">What's Included In Our Service</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Complete HVAC System Diagnostics",
                    "Certified Cleanings & Inspections",
                    "Warranted Component Replacements",
                    "Safety Controls Verification",
                    "Post-Service Functionality Checks",
                    "Upfront Flat-Rate Estimates"
                  ].map((inc, i) => (
                    <div key={i} className="flex items-center space-x-2 text-slate-600 font-semibold text-sm">
                      <CheckCircle className="w-5 h-5 text-cooling shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guarantee banner */}
              <div className="flex items-start space-x-4 bg-indigo-tint/30 border border-cooling/15 p-6 rounded-3xl">
                <ShieldCheck className="w-8 h-8 text-cooling shrink-0" />
                <div>
                  <h4 className="font-extrabold text-primary-brand uppercase tracking-wider">100% Comfort Guarantee</h4>
                  <p className="text-xs text-slate-500 font-semibold mt-1 leading-relaxed">
                    We stand behind all repair workmanship and replacement parts. If your system experiences issues within 1 year of service, we will return to make it right at no extra charge.
                  </p>
                </div>
              </div>

              {/* Call out badge */}
              <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-slate-800 text-heating rounded-xl">
                    <Clock className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold uppercase tracking-wider">2-Hour Arrival Window</h5>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">We respect your time. Same-day diagnostics available.</p>
                  </div>
                </div>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="bg-heating hover:bg-heating-hover text-primary-brand font-black px-6 py-3 rounded-xl transition-all"
                >
                  Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>

            {/* Right Column: Dynamic Lead booking Form */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cooling to-heating opacity-25 blur-sm -z-10" />
              <ServiceBookingForm />
            </div>

          </div>
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
