import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Testimonials from "@/components/sections/Testimonials";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials | Tim's Heating & Cooling",
  description: "Read verified customer reviews from homeowners in Spring Hill, Columbia, Franklin, and surrounding Middle Tennessee communities who trust Tim's.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="What Our Neighbors Are Saying"
        description="We are incredibly grateful to serve our Middle Tennessee community. Read honest feedback from real homeowners who trust us."
        currentPage="Testimonials"
        backgroundImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"
      />
      <TrustBar />
      <Testimonials />
    </>
  );
}
