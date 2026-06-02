import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ContactSection from "@/components/sections/ContactSection";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Contact Us & Book Service | Tim's Heating & Cooling Spring Hill TN",
  description: "Schedule heating or cooling repair, request a free system estimate, or enroll in maintenance. Call (931) 253-9280 for fast local dispatch.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Schedule Service or Request Quotes"
        description="We're here to help restore comfort in your home. Call directly for emergency service or fill out the booking form below for standard dispatch."
        currentPage="Contact"
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1200&q=80"
      />
      <TrustBar />
      <ContactSection />
    </>
  );
}
