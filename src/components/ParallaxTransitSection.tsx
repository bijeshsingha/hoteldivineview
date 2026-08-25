import Image from "next/image";
import Link from "next/link";
import { Train, Plane, MapPin, Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function ParallaxTransitSection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-ink text-white">
      {/* Crisp background with subtle dark contrast */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hotel/Outdoor1-polished.png"
          alt="Hotel Divine View Guwahati Location"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.45]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 glass-dark px-4 py-1.5 rounded-full text-xs font-bold text-brass uppercase tracking-widest border border-sand/20 shadow-subtle">
            <Train className="w-3.5 h-3.5 text-brass" />
            <span>Guwahati Central Transit Hub</span>
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            5 minutes from Platform 1. Straight to your room.
          </h2>

          <p className="text-sm sm:text-base text-sand-light/90 leading-relaxed font-normal max-w-2xl mx-auto">
            No auto-rickshaw bargaining in the rain. No traffic delays in Paltan Bazar. Simply exit the station, walk down Md. Shah Road, and relax in clean air-conditioned comfort.
          </p>

          <div className="pt-3">
            <Link
              href="/location"
              className="bg-oxblood hover:bg-oxblood-dark text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-elevated inline-flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Location & Interactive Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 4 Harmonized Glassmorphic Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-12 sm:pt-16">
          <div className="glass-dark p-5 rounded-xl border border-sand/20 text-center space-y-1 shadow-card">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white">5 Mins</div>
            <div className="text-xs font-bold text-brass uppercase tracking-wider">Railway Station</div>
            <div className="text-[11px] text-sand-light/80">Paltan Bazar Exit (400m)</div>
          </div>

          <div className="glass-dark p-5 rounded-xl border border-sand/20 text-center space-y-1 shadow-card">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white">20 Mins</div>
            <div className="text-xs font-bold text-brass uppercase tracking-wider">Kamakhya Temple</div>
            <div className="text-[11px] text-sand-light/80">7.5 km via Hill Road</div>
          </div>

          <div className="glass-dark p-5 rounded-xl border border-sand/20 text-center space-y-1 shadow-card">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white">12 Mins</div>
            <div className="text-xs font-bold text-brass uppercase tracking-wider">Brahmaputra Ghat</div>
            <div className="text-[11px] text-sand-light/80">River Cruises & Promenade</div>
          </div>

          <div className="glass-dark p-5 rounded-xl border border-sand/20 text-center space-y-1 shadow-card">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white">35 Mins</div>
            <div className="text-xs font-bold text-brass uppercase tracking-wider">LGBI Airport</div>
            <div className="text-[11px] text-sand-light/80">21 km Direct Highway</div>
          </div>
        </div>
      </div>
    </section>
  );
}
