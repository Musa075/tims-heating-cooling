"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Snowflake, 
  Wind, 
  Flame, 
  Thermometer, 
  RefreshCw, 
  ShieldCheck, 
  AlertTriangle, 
  Droplets,
  ArrowRight
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { Variants } from "framer-motion";

import Link from "next/link";

// Icon mapper helper
const getIcon = (iconName: string) => {
  switch (iconName) {
    case "snowflake":
      return <Snowflake className="w-8 h-8 text-cooling" />;
    case "wind":
      return <Wind className="w-8 h-8 text-cooling" />;
    case "flame":
      return <Flame className="w-8 h-8 text-heating" />;
    case "thermometer":
      return <Thermometer className="w-8 h-8 text-heating" />;
    case "refresh-cw":
      return <RefreshCw className="w-8 h-8 text-cooling animate-spin-slow" />;
    case "shield-check":
      return <ShieldCheck className="w-8 h-8 text-cooling" />;
    case "alert-triangle":
      return <AlertTriangle className="w-8 h-8 text-heating animate-pulse-slow" />;
    case "droplets":
      return <Droplets className="w-8 h-8 text-cooling" />;
    default:
      return <ShieldCheck className="w-8 h-8 text-cooling" />;
  }
};

export default function Services() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="services" className="bg-light-brand py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1 bg-cooling/10 text-cooling px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <span>Our Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-brand tracking-tight">
            Premium Heating & Cooling Services
          </h2>
          <p className="text-slate-500 font-medium">
            We provide homeowners in Spring Hill and surrounding Middle Tennessee communities with honest diagnostic reports and reliable repairs.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-100/80 hover:border-cooling/20 flex flex-col justify-between transition-all"
            >
              <div className="space-y-4">
                {/* Icon Circle */}
                <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2 shadow-inner">
                  {getIcon(service.icon)}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-primary-brand">{service.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Link
                  href={`/services/${service.id}`}
                  className="inline-flex items-center space-x-2 text-xs font-extrabold text-cooling hover:text-cooling-hover uppercase tracking-wider group"
                >
                  <span>Request Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
