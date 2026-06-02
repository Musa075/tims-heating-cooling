import React from "react";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ServiceAreas from "@/components/sections/ServiceAreas";
import MaintenancePlan from "@/components/sections/MaintenancePlan";
import Testimonials from "@/components/sections/Testimonials";
import FinancingSection from "@/components/sections/FinancingSection";
import EmergencyBanner from "@/components/sections/EmergencyBanner";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";

import { getLocalBusinessSchema, getFaqSchema, getServiceSchema } from "@/lib/seo";

export default function Home() {
  const businessSchema = getLocalBusinessSchema();
  const faqSchema = getFaqSchema();
  const serviceSchema = getServiceSchema();

  return (
    <>
      {/* JSON-LD Schemas for Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <main className="flex-1 w-full">
        {/* Hero Section */}
        <Hero />

        {/* Trust Bar */}
        <TrustBar />

        {/* Services Section */}
        <Services />

        {/* Emergency Banner (High converting strip) */}
        <EmergencyBanner />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Maintenance Plans */}
        <MaintenancePlan />

        {/* Service Areas Map */}
        <ServiceAreas />

        {/* Customer Testimonials */}
        <Testimonials />

        {/* Financing Section */}
        <FinancingSection />

        {/* FAQ Accordions */}
        <FaqSection />

        {/* Contact Details & Service Bookings */}
        <ContactSection />
      </main>
    </>
  );
}
