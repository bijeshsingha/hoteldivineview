"use client";

import {
  Wind,
  Tv,
  Wifi,
  PhoneCall,
  HeartPulse,
  Newspaper,
  Car,
  Compass,
  Sparkles,
  UtensilsCrossed,
  Zap,
  Shirt,
  Droplets,
  Check,
} from "lucide-react";
import { MASTER_HOTEL_FACILITIES } from "@/lib/hotel-data";

const ICON_MAP: Record<string, any> = {
  Wind,
  Tv,
  Wifi,
  PhoneCall,
  HeartPulse,
  Newspaper,
  Car,
  Compass,
  Sparkles,
  UtensilsCrossed,
  Zap,
  Shirt,
  Droplets,
};

interface HotelAmenitiesSectionProps {
  className?: string;
  title?: string;
  subtitle?: string;
}

export default function HotelAmenitiesSection({
  className = "",
  title = "Frictionless Amenities",
  subtitle = "Stay connected and productive with high-speed internet, seamless service, and everything you need on demand.",
}: HotelAmenitiesSectionProps) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${className}`}>
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
          Designed for Comfort
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* 3-Column Amenities Grid matching brand palette */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {MASTER_HOTEL_FACILITIES.map((facility) => {
          const IconComp = ICON_MAP[facility.iconName] || Check;
          return (
            <div
              key={facility.id}
              className="bg-white hover:bg-ivory border border-sand rounded-xl p-4 sm:p-5 flex items-center gap-4 transition-all duration-200 shadow-subtle hover:shadow-card group"
            >
              {/* Icon Circle */}
              <div className="w-11 h-11 rounded-xl bg-ivory text-oxblood group-hover:bg-oxblood group-hover:text-white border border-sand/80 flex items-center justify-center shrink-0 transition-colors duration-200">
                <IconComp className="w-5 h-5" />
              </div>

              {/* Title & Micro Description */}
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-sm font-semibold text-ink group-hover:text-oxblood transition-colors">
                  {facility.name}
                </h3>
                <p className="text-[11px] text-ink-muted leading-tight">
                  {facility.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
