import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Bed, Bath, Compass, CheckCircle2 } from "lucide-react";

export default function PropertyVisualShowcase() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sand pb-4">
        <div>
          <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
            Inside Hotel Divine View
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mt-1">
            Polished Spaces & Real Comfort
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted mt-1 max-w-2xl">
            Explore our real guest rooms, well-maintained corridors, and modern western bathrooms designed for peaceful stays in Paltan Bazar.
          </p>
        </div>
        <Link
          href="/gallery"
          className="text-xs sm:text-sm font-semibold text-oxblood hover:text-oxblood-dark inline-flex items-center gap-1 shrink-0"
        >
          <span>Explore All 21 Photographs</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Asymmetric High-Impact Image Grid (Takes Up High Real Estate) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 h-auto lg:h-[600px]">
        {/* Large Feature Card: Executive Room (7 Cols) */}
        <div className="md:col-span-7 relative rounded-2xl overflow-hidden shadow-card border border-sand group min-h-[320px] lg:min-h-full">
          <Image
            src="/images/hotel/Hotel-Divine-View-Executive-Room-5-polished.png"
            alt="Hotel Divine View Executive Room"
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 space-y-2 text-white">
            <span className="inline-block bg-brass text-ink font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded">
              Executive Suite Experience
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              Spacious AC Suites with King Bedding
            </h3>
            <p className="text-xs text-sand-light/90 max-w-lg leading-relaxed">
              Equipped with split air conditioning, warm wood aesthetics, flat-screen HD TV, and dedicated work table for business & leisure travelers.
            </p>
            <div className="pt-2">
              <Link
                href="/rooms/executive"
                className="text-xs font-semibold text-brass hover:text-white inline-flex items-center gap-1 underline underline-offset-4"
              >
                <span>View Executive Suite Details & Rates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Stack: 2 High-Res Tiles (5 Cols) */}
        <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-5">
          {/* Top Right: Corridor & Hygiene */}
          <div className="relative rounded-2xl overflow-hidden shadow-card border border-sand group min-h-[240px] lg:h-[285px]">
            <Image
              src="/images/hotel/Corridor-polished.png"
              alt="Hotel Divine View Polished Guest Corridor"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1 text-white">
              <div className="flex items-center gap-1.5 text-brass text-xs font-bold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Well-Maintained Corridors</span>
              </div>
              <h4 className="font-serif text-lg font-bold text-white">
                Clean Floors with 24/7 Security
              </h4>
              <p className="text-[11px] text-sand-light/80 line-clamp-1">
                Granite flooring, CCTV monitoring, and quiet guest wings.
              </p>
            </div>
          </div>

          {/* Bottom Right: Attached Western Bathroom */}
          <div className="relative rounded-2xl overflow-hidden shadow-card border border-sand group min-h-[240px] lg:h-[290px]">
            <Image
              src="/images/hotel/Bathroom1-polished.png"
              alt="Attached Modern Western Bathroom with Geyser"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1 text-white">
              <div className="flex items-center gap-1.5 text-brass text-xs font-bold uppercase">
                <Bath className="w-3.5 h-3.5" />
                <span>Modern Western Bathrooms</span>
              </div>
              <h4 className="font-serif text-lg font-bold text-white">
                24/7 Instant Hot Geyser Water
              </h4>
              <p className="text-[11px] text-sand-light/80 line-clamp-1">
                Clean ceramic tiles, western commode, and fresh towels on arrival.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
