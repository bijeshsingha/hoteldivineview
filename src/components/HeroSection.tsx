"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Phone,
  Star,
  ChevronRight,
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";
import SearchWidget from "./SearchWidget";

const HERO_VIEWS = [
  {
    id: "exterior",
    title: "Hotel Exterior",
    subtitle: "Opposite Guwahati Railway Station Exit",
    src: "/images/hotel/Outdoor1-polished.png",
    tag: "Prime Paltan Bazar Location",
  },
  {
    id: "executive",
    title: "Executive AC Suite",
    subtitle: "Plush king bed, mini-fridge & sofa seating",
    src: "/images/hotel/Hotel-Divine-View-Executive-Room-3-polished.png",
    tag: "Tariff: ₹2,500/night",
  },
  {
    id: "deluxe",
    title: "Deluxe AC Room",
    subtitle: "Comfortable double bed & 24/7 hot geyser",
    src: "/images/hotel/Double Deluxe1-polished.png",
    tag: "Tariff: ₹2,000/night",
  },
  {
    id: "reception",
    title: "Reception & Lounge",
    subtitle: "24-hour staffed front desk for late arrivals",
    src: "/images/hotel/Reception 3-polished.png",
    tag: "24/7 Check-in Support",
  },
];

export default function HeroSection() {
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const activeView = HERO_VIEWS[activeViewIdx];

  return (
    <section className="relative min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-5.5rem)] flex flex-col justify-between overflow-hidden bg-ink text-white">
      {/* ========================================================
          CRISP BACKGROUND WITH REAL HOTEL PHOTOGRAPHY
         ======================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_VIEWS.map((view, idx) => (
          <div
            key={view.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeViewIdx === idx ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
          >
            <Image
              src={view.src}
              alt={view.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-[0.70]"
            />
          </div>
        ))}

        {/* Sophisticated Dark Gradient Overlays for High-End Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
      </div>

      {/* ========================================================
          HERO EDITORIAL CONTENT
         ======================================================== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-6 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Value Props */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-5">
            {/* Trust Badges Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 glass-dark px-3.5 py-1.5 rounded-full text-xs font-semibold text-sand-light border border-sand/20 shadow-subtle">
                <MapPin className="w-3.5 h-3.5 text-brass" />
                <span>Paltan Bazar • 5-Min Walk from Guwahati Railway Station</span>
              </div>
              <a
                href={HOTEL_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 glass-dark px-3 py-1.5 rounded-full text-xs font-semibold text-sand-light border border-brass/30 hover:border-brass transition-colors"
              >
                <div className="flex text-brass">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3 h-3 fill-brass" />
                  ))}
                </div>
                <span>4.4 / 5.0 (280+ Google Reviews)</span>
              </a>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] text-shadow-lg">
              Comfortable, connected stays in the heart of Guwahati.
            </h1>

            {/* Sub-Headline */}
            <p className="text-xs sm:text-base text-sand-light/95 leading-relaxed max-w-2xl font-normal text-shadow-sm">
              79 fully air-conditioned rooms with attached western bathrooms, 24/7 hot geyser water, in-house dining, and guaranteed reservations right opposite Guwahati Railway Station.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/book"
                className="bg-oxblood hover:bg-oxblood-dark text-white px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-elevated hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Check Rates & Availability</span>
              </Link>
              <a
                href={`tel:${HOTEL_INFO.phonePrimary}`}
                className="glass-dark hover:bg-white/20 border border-sand/25 text-white px-5 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-brass" />
                <span>Call Front Desk ({HOTEL_INFO.phonePrimary})</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Real View Selector Card */}
          <div className="lg:col-span-4">
            <div className="glass-dark p-4 sm:p-5 rounded-2xl border border-sand/20 shadow-elevated space-y-3.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-brass">
                  Explore Property Views
                </span>
                <span className="text-[10px] text-sand-light/80 bg-white/10 px-2 py-0.5 rounded font-mono">
                  {activeViewIdx + 1} / {HERO_VIEWS.length}
                </span>
              </div>

              {/* View Selector Buttons */}
              <div className="space-y-2">
                {HERO_VIEWS.map((view, idx) => {
                  const isSelected = activeViewIdx === idx;
                  return (
                    <button
                      key={view.id}
                      onClick={() => setActiveViewIdx(idx)}
                      className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center gap-3 cursor-pointer ${
                        isSelected
                          ? "bg-white/20 border border-brass/50 shadow-subtle ring-1 ring-brass"
                          : "bg-white/5 hover:bg-white/10 border border-white/5"
                      }`}
                    >
                      <div className="relative w-12 h-10 rounded-lg overflow-hidden shrink-0 border border-white/20">
                        <Image src={view.src} alt={view.title} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-white truncate flex items-center justify-between">
                          <span>{view.title}</span>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-brass" />}
                        </div>
                        <div className="text-[10px] text-sand-light/80 truncate">{view.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active View Caption Pill */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-sand-light">
                <span className="font-semibold text-brass">{activeView.tag}</span>
                <Link href="/gallery" className="text-sand-light hover:text-white flex items-center gap-1 underline text-[10px]">
                  <span>Full Gallery</span>
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          LOWER HERO: INTEGRATED FULL-WIDTH SEARCH WIDGET
         ======================================================== */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 w-full">
        <SearchWidget />
      </div>
    </section>
  );
}
