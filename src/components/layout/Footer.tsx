import React from "react";
import Link from "next/link";
import { Snowflake, Flame, Phone, Mail, MapPin, Clock, Star } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-primary-brand text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-cooling to-heating p-0.5 shadow-md">
                <div className="flex items-center justify-center w-full h-full bg-primary-brand rounded-[6px]">
                  <span className="relative flex items-center">
                    <Snowflake className="w-4 h-4 text-cooling absolute -left-2" />
                    <Flame className="w-4 h-4 text-heating absolute -right-2" />
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-white">
                  TIM'S
                </span>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-cooling">
                  Heating & Cooling
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400">
              Honest, reliable heating & cooling solutions for homeowners in Spring Hill, Columbia, Franklin, and surrounding Middle Tennessee areas. Family-oriented and locally owned.
            </p>
            <div className="flex items-center space-x-2 text-white bg-slate-900/60 p-3 rounded-lg border border-slate-800/80 w-fit">
              <div className="flex text-heating mr-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold">
                {BUSINESS_INFO.rating} Stars ({BUSINESS_INFO.reviewCount} Reviews)
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Quick Navigation</h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { name: "Services", href: "/#services" },
                { name: "Why Choose Us", href: "/why-choose-us" },
                { name: "Maintenance", href: "/maintenance" },
                { name: "Testimonials", href: "/testimonials" },
                { name: "Financing", href: "/financing" },
                { name: "FAQ", href: "/faq" },
                { name: "Contact", href: "/contact" }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Our HVAC Services</h3>
            <ul className="space-y-3.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link href={`/services/${service.id}`} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-cooling shrink-0 mt-0.5" />
                <a 
                  href="https://www.google.com/maps/place/Tim's+Heating+and+Cooling/@35.7540711,-86.914377,17z/data=!3m1!4b1!4m6!3m5!1s0x88637f5027e729db:0x36e65cb3d883db09!8m2!3d35.7540711!4d-86.914377!16s%2Fg%2F11b6y8k27r"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.address}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-heating shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-white hover:text-heating font-semibold">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-cooling shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="pt-2 border-t border-slate-800/80">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs">
                    {BUSINESS_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between space-x-4">
                        <span className="text-slate-500">{h.days}:</span>
                        <span className="text-slate-300 text-right">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs">
          <p>
            &copy; {new Date().getFullYear()} Tim's Heating and Cooling. All rights reserved. Licensed & Insured.
          </p>
          <div className="flex space-x-6">
            <span className="text-slate-500">License #TN-73192B</span>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
