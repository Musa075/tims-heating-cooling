import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  title: string;
  description: string;
  currentPage: string;
  backgroundImage?: string;
  bgGradient?: string; // fallback CSS class gradient
}

export default function PageHero({ 
  title, 
  description, 
  currentPage, 
  backgroundImage, 
  bgGradient 
}: PageHeroProps) {
  return (
    <div 
      className={`relative overflow-hidden text-white pt-32 pb-20 border-b border-slate-800 min-h-[450px] flex items-center ${
        backgroundImage ? "" : (bgGradient || "bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950")
      }`}
      style={
        backgroundImage 
          ? { 
              backgroundImage: `url(${backgroundImage})`, 
              backgroundSize: "cover", 
              backgroundPosition: "center" 
            } 
          : undefined
      }
    >
      {/* Dark overlay for readability */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[1px] z-0 pointer-events-none" />
      )}

      {/* Fallback graphic accents when no bg image */}
      {!backgroundImage && (
        <>
          <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-cooling/10 rounded-full filter blur-3xl opacity-40 pointer-events-none" />
          <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-heating/5 rounded-full filter blur-3xl opacity-30 pointer-events-none" />
        </>
      )}

      {/* Grid overlay pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] z-0 opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6">
          <Link href="/" className="hover:text-white flex items-center gap-1 transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-cooling font-extrabold">{currentPage}</span>
        </nav>

        {/* Content */}
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none text-white drop-shadow-md">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-semibold leading-relaxed max-w-2xl drop-shadow">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
