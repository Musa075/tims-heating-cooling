import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import MaintenancePlan from "@/components/sections/MaintenancePlan";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "HVAC Maintenance Plan | Tim's Heating & Cooling Spring Hill TN",
  description: "Join Tim's Heating and Cooling annual maintenance plan. Prevent costly system breakdowns, lower energy bills, and lock in VIP dispatch priority.",
};

export default function MaintenancePage() {
  return (
    <>
      <PageHero
        title="Annual HVAC Maintenance Plan"
        description="Ensure your air conditioning and heating systems operate at peak efficiency year-round. Save money on utility bills and avoid untimely failures."
        currentPage="Maintenance"
        backgroundImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
      />
      <TrustBar />
      <MaintenancePlan />
    </>
  );
}
