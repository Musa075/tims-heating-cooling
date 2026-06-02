import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin, CheckCircle, Phone, Clock, ShieldCheck } from "lucide-react";
import { SERVICE_AREAS, BUSINESS_INFO } from "@/lib/constants";
import PageHero from "@/components/sections/PageHero";
import TrustBar from "@/components/sections/TrustBar";
import { ServiceBookingForm } from "@/components/forms/LeadForms";
import EmergencyBanner from "@/components/sections/EmergencyBanner";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Map area names to slugs
const getSlug = (name: string) => name.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-");

// Dynamic metadata generator matching Next.js 15
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = SERVICE_AREAS.find((a: { name: string; zip: string; description: string }) => getSlug(a.name) === slug);
  if (!area) {
    return {
      title: "Service Area Not Found | Tim's Heating & Cooling"
    };
  }

  return {
    title: `HVAC Contractor in ${area.name}, TN | Tim's Heating & Cooling`,
    description: `Reliable heating and air conditioning repair, system replacements, and routine preventative maintenance in ${area.name}, Tennessee. Call (931) 253-9280 today.`,
    keywords: [
      `HVAC ${area.name} TN`,
      `Heating and Cooling ${area.name} TN`,
      `AC Repair ${area.name} TN`,
      `HVAC Contractor ${area.name} TN`,
      `furnace repair ${area.name}`,
      `heat pump maintenance ${area.name}`
    ]
  };
}

// Generate static params for static site generation
export async function generateStaticParams() {
  return SERVICE_AREAS.map((area: { name: string; zip: string; description: string }) => ({
    slug: getSlug(area.name)
  }));
}

export default async function ServiceAreaPage({ params }: PageProps) {
  const { slug } = await params;
  const area = SERVICE_AREAS.find((a: { name: string; zip: string; description: string }) => getSlug(a.name) === slug);

  if (!area) {
    notFound();
  }

  // Choose a high-quality residential photo as the background image
  const backgroundImage = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80";

  return (
    <>
      <PageHero
        title={`HVAC Contractor in ${area.name}, TN`}
        description={`Fast, reliable heating and cooling diagnostics, repairs, and installations in ${area.name}, Tennessee. Backed by our 100% comfort guarantee.`}
        currentPage={`Service Areas / ${area.name}`}
        backgroundImage={backgroundImage}
      />
      
      <TrustBar />

      <section className="bg-white py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Local details */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-extrabold text-primary-brand tracking-tight">
                  Trusted Local HVAC Experts Serving {area.name}, TN
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Homeowners in {area.name} and Maury/Williamson County turn to Tim's Heating and Cooling for professional heating and air services. We are dedicated to providing clear diagnostics, honest advice, and upfront pricing.
                </p>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Whether your AC breaks down on a hot summer afternoon or your furnace stops heating in the middle of a winter storm, our technicians are ready to dispatch and restore comfort.
                </p>
              </div>

              {/* Service details */}
              <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100 space-y-6">
                <h3 className="text-lg font-bold text-primary-brand uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-cooling" />
                  <span>Serving {area.name} ZIP Code {area.zip}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "AC System Repairs & Recharges",
                    "Emergency Heating Assistance",
                    "Energy-Efficient Upgrades",
                    "Preventative Maintenance Club",
                    "Heat Pump Specialists",
                    "Ductwork Inspections"
                  ].map((serviceName, i) => (
                    <div key={i} className="flex items-center space-x-2 text-slate-600 font-semibold text-sm">
                      <CheckCircle className="w-5 h-5 text-cooling shrink-0" />
                      <span>{serviceName}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality verification details */}
              <div className="flex items-start space-x-4 bg-indigo-tint/30 border border-cooling/15 p-6 rounded-3xl">
                <ShieldCheck className="w-8 h-8 text-cooling shrink-0" />
                <div>
                  <h4 className="font-extrabold text-primary-brand uppercase tracking-wider">Licensed & Insured in Maury / Williamson</h4>
                  <p className="text-xs text-slate-500 font-semibold mt-1 leading-relaxed">
                    We maintain complete liability insurance, bonding, and mechanical contractor licensing in local Middle Tennessee municipalities. All diagnostic visits are carried out by certified HVAC advisors.
                  </p>
                </div>
              </div>

              {/* Direct dispatch button callout */}
              <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-slate-800 text-heating rounded-xl">
                    <Clock className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold uppercase tracking-wider">Dispatched Near You</h5>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">We dispatch local technicians directly to {area.name} neighborhoods daily.</p>
                  </div>
                </div>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="bg-heating hover:bg-heating-hover text-primary-brand font-black px-6 py-3 rounded-xl transition-all"
                >
                  Call Now
                </a>
              </div>
            </div>

            {/* Right Column: Direct booking form */}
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
