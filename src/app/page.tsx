import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  Zap,
  Phone,
  Clock,
  ArrowRight,
  Utensils,
  Train,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import PropertyVisualShowcase from "@/components/PropertyVisualShowcase";
import ParallaxTransitSection from "@/components/ParallaxTransitSection";
import RoomCard from "@/components/RoomCard";
import HotelAmenitiesSection from "@/components/HotelAmenitiesSection";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import { HOTEL_INFO, ROOM_CATEGORIES, GALLERY_PHOTOS } from "@/lib/hotel-data";

export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* 1. FULL-PAGE LUXURY HERO SECTION WITH INTEGRATED SEARCH BAR */}
      <HeroSection />

      {/* 2. THREE CORE ASSURANCES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="bg-white rounded-2xl border border-sand p-6 sm:p-8 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-sand">
            <div className="flex items-start gap-4 pt-4 md:pt-0">
              <div className="p-3 rounded-xl bg-oxblood/10 text-oxblood shrink-0">
                <Train className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-ink">5-Min Walk from Station</h4>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  Located right across Guwahati Railway Station Paltan Bazar exit. Walk in minutes with zero traffic hassle.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="p-3 rounded-xl bg-brass/15 text-brass-dark shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-ink">Pay at Hotel Available</h4>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  Hold your reservation with ₹0 upfront payment. Settle by Cash, UPI, or Card upon check-in at reception.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="p-3 rounded-xl bg-sand text-ink shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-ink">24/7 Reception & Power Backup</h4>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  Heavy-duty generator backup ensures uninterrupted AC, lights, and hot geyser water around the clock.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL PROPERTY VISUAL SHOWCASE (High Real Estate Mosaic) */}
      <PropertyVisualShowcase />

      {/* 4. ROOMS & SUITES WITH MULTI-IMAGE CAROUSELS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sand pb-4">
          <div>
            <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
              Curated Accommodations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mt-1">
              Rooms & Suites Catalog
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-1 max-w-xl">
              Swipe through authentic photographs of our 3 room categories. Transparent direct tariffs with no surge pricing.
            </p>
          </div>
          <Link
            href="/rooms"
            className="text-xs sm:text-sm font-semibold text-oxblood hover:text-oxblood-dark inline-flex items-center gap-1 shrink-0"
          >
            <span>Compare Specifications Table</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOM_CATEGORIES.map((room) => (
            <RoomCard key={room.id} room={room} featured={room.id === 1} />
          ))}
        </div>
      </section>

      {/* 5. FULL-WIDTH IMMERSIVE PARALLAX TRANSIT BREAK */}
      <ParallaxTransitSection />

      {/* 6. OFFICIAL 13 FRICTIONLESS AMENITIES */}
      <HotelAmenitiesSection />

      {/* 7. IN-HOUSE RESTAURANT & ROOM SERVICE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sand-light rounded-3xl border border-sand p-6 sm:p-10 lg:p-12 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
                In-House Restaurant & 24/7 Room Service
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
                Fresh, Comforting Multi-Cuisine Dining
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Enjoy hot, freshly prepared meals served in your room or dining lounge. Our kitchen features over 80 items covering traditional Assamese Thalis, North Indian chicken curries & paneer dishes, breakfast parathas, and Chinese noodles.
              </p>
              <div className="pt-2">
                <Link
                  href="/dining"
                  className="bg-oxblood hover:bg-oxblood-dark text-white px-6 py-3 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-all shadow-subtle"
                >
                  <Utensils className="w-4 h-4" />
                  <span>View All 80+ Menu Items & Rates</span>
                </Link>
              </div>
            </div>

            {/* Popular Dish Highlights */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-white p-4 rounded-xl border border-sand/80 shadow-subtle space-y-1">
                <span className="text-[10px] font-bold text-oxblood uppercase tracking-wider">Main Course</span>
                <h4 className="font-serif font-bold text-base text-ink">Chicken Curry / Masala</h4>
                <p className="text-[11px] text-ink-muted">Rich aromatic gravy with 4 chicken pieces</p>
                <div className="text-xs font-bold text-oxblood pt-1">₹250</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-sand/80 shadow-subtle space-y-1">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Traditional</span>
                <h4 className="font-serif font-bold text-base text-ink">Veg & Paneer Thali</h4>
                <p className="text-[11px] text-ink-muted">Rice, dal, seasonal bhaji, pickle & curry</p>
                <div className="text-xs font-bold text-oxblood pt-1">From ₹120</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-sand/80 shadow-subtle space-y-1">
                <span className="text-[10px] font-bold text-brass-dark uppercase tracking-wider">Breakfast</span>
                <h4 className="font-serif font-bold text-base text-ink">Aloo Paratha with Curd</h4>
                <p className="text-[11px] text-ink-muted">Tawa hot stuffed paratha with pickle & curd</p>
                <div className="text-xs font-bold text-oxblood pt-1">₹60</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-sand/80 shadow-subtle space-y-1">
                <span className="text-[10px] font-bold text-ink-muted uppercase tracking-wider">Chinese</span>
                <h4 className="font-serif font-bold text-base text-ink">Chicken Fried Rice</h4>
                <p className="text-[11px] text-ink-muted">Wok-tossed rice with shredded chicken & eggs</p>
                <div className="text-xs font-bold text-oxblood pt-1">₹170</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. VERIFIED GOOGLE REVIEWS SECTION */}
      <GoogleReviewsSection />

      {/* 9. REAL PHOTO GALLERY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-end border-b border-sand pb-4">
          <div>
            <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
              Verified Photography
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">
              Look Inside Hotel Divine View
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-xs sm:text-sm font-semibold text-oxblood hover:underline hidden sm:block"
          >
            View all 21 photographs →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.slice(0, 4).map((p, i) => (
            <Link
              key={i}
              href="/gallery"
              className="relative aspect-[4/3] rounded-xl overflow-hidden bg-sand border border-sand shadow-subtle hover:shadow-card transition-all group"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 text-xs text-white font-semibold">
                {p.caption}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. CALL TO ACTION / DIRECT BOOKING BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-oxblood text-white rounded-3xl p-8 sm:p-12 lg:p-14 flex flex-col md:flex-row justify-between items-center gap-8 shadow-elevated">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-brass-light block">
              Official Direct Booking
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white">
              Ready to Book Your Stay in Guwahati?
            </h3>
            <p className="text-sand-light text-xs sm:text-sm max-w-xl leading-relaxed">
              Lock in your room at direct hotel tariffs with zero booking fee, Pay at Arrival option, and instant confirmed voucher.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/book"
              className="bg-white hover:bg-ivory text-oxblood font-semibold px-7 py-3.5 rounded-xl text-sm transition-all text-center shadow-subtle"
            >
              Check Rates & Reserve
            </Link>
            <Link
              href="/contact"
              className="bg-oxblood-dark hover:bg-black text-white font-medium px-6 py-3.5 rounded-xl text-sm transition-colors text-center border border-white/20"
            >
              Contact Reception
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
