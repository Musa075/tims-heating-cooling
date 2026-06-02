import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tim's Heating & Cooling | HVAC Contractor in Spring Hill, TN",
  description: "Reliable heating and cooling solutions in Spring Hill, Columbia, Franklin, and surrounding Middle Tennessee areas. Call (931) 253-9280 for fast AC repair, furnace install, and emergency service.",
  keywords: [
    "HVAC Spring Hill TN",
    "Heating and Cooling Spring Hill TN",
    "AC Repair Spring Hill TN",
    "HVAC Contractor Spring Hill TN",
    "Furnace Repair Spring Hill",
    "HVAC Maintenance Spring Hill",
    "Air Conditioning Repair Spring Hill",
    "Emergency HVAC Spring Hill"
  ],
  openGraph: {
    title: "Tim's Heating & Cooling | Trusted Spring Hill HVAC Experts",
    description: "Reliable heating and cooling solutions in Spring Hill, TN. Fast response times, licensed & insured technicians, honest flat-rate pricing.",
    url: "https://timsheatingcooling.com",
    siteName: "Tim's Heating and Cooling",
    images: [
      {
        url: "https://timsheatingcooling.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tim's Heating and Cooling - Spring Hill, TN",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://timsheatingcooling.com"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-primary-brand">
        {/* Sticky Desktop Header */}
        <Header />
        
        {/* Main Content Area */}
        <div className="flex-1">
          {children}
        </div>

        {/* Global Footer */}
        <Footer />

        {/* Bottom Mobile Sticky CTA Bar */}
        <StickyMobileCTA />
      </body>
    </html>
  );
}
