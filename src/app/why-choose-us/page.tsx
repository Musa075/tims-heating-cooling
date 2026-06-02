import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Why Choose Us | Tim's Heating & Cooling Spring Hill TN",
  description: "Learn why homeowners in Spring Hill, Columbia, and Middle Tennessee trust Tim's Heating and Cooling. Licensed experts, upfront pricing, 100% satisfaction guarantee.",
};

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        title="Why Spring Hill Chooses Tim's"
        description="We combine family-owned values, years of local expertise, and upfront flat-rate pricing to deliver unmatched heating and air services."
        currentPage="Why Choose Us"
        backgroundImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
      />
      <TrustBar />
      <WhyChooseUs />
    </>
  );
}
