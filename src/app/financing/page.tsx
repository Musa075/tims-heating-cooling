import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import FinancingSection from "@/components/sections/FinancingSection";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "HVAC Financing Options | Tim's Heating & Cooling Spring Hill TN",
  description: "Explore flexible payment plans and equipment replacement financing options for new heating and cooling systems in Spring Hill, Tennessee.",
};

export default function FinancingPage() {
  return (
    <>
      <PageHero
        title="Flexible HVAC Financing"
        description="Don't let budget hold you back from staying comfortable. We offer quick, secure, and affordable financing options for your HVAC systems."
        currentPage="Financing"
        backgroundImage="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80"
      />
      <TrustBar />
      <FinancingSection />
    </>
  );
}
