import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import FaqSection from "@/components/sections/FaqSection";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Tim's Heating & Cooling Spring Hill TN",
  description: "Find answers to frequently asked questions about heating repairs, AC replacements, maintenance plans, scheduling, and service areas in Spring Hill, TN.",
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        description="Got questions about scheduling, emergency calls, pricing, or replacement warranties? Find clear, honest answers here."
        currentPage="FAQ"
        backgroundImage="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80"
      />
      <TrustBar />
      <FaqSection />
    </>
  );
}
