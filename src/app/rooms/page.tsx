import { Metadata } from "next";
import Link from "next/link";
import { ROOM_CATEGORIES } from "@/lib/hotel-data";
import RoomCard from "@/components/RoomCard";
import SearchWidget from "@/components/SearchWidget";
import HotelAmenitiesSection from "@/components/HotelAmenitiesSection";
import { ShieldCheck, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Rooms & Suites | Hotel Divine View Guwahati",
  description: "Explore Deluxe, Executive, and Family Executive rooms at Hotel Divine View in Paltan Bazar, Guwahati. Compare tariffs, occupancy, and amenities.",
};

export default function RoomsPage() {
  return (
    <div className="space-y-16 py-8 sm:py-12">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
            Accommodation Catalog
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
            Rooms & Suites
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            79 fully air-conditioned rooms tailored for solo travellers, couples, business professionals, and families visiting Guwahati. Compare room features and book directly with instant confirmation.
          </p>
        </div>
      </div>

      {/* Date Search Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SearchWidget compact />
      </div>

      {/* Room Category Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOM_CATEGORIES.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-sand pb-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
            Category Comparison
          </h2>
          <p className="text-xs text-ink-muted mt-1">Detailed room specifications, capacities, and pricing breakdown.</p>
        </div>

        <div className="bg-white rounded-xl border border-sand shadow-card overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-sand-light border-b border-sand text-ink uppercase text-[11px] tracking-wider font-semibold">
              <tr>
                <th className="py-3.5 px-4 sm:px-6">Specification</th>
                <th className="py-3.5 px-4 sm:px-6">Deluxe Room</th>
                <th className="py-3.5 px-4 sm:px-6">Executive Room</th>
                <th className="py-3.5 px-4 sm:px-6">Family Executive</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand text-ink">
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Base Tariff (Per Night)</td>
                <td className="py-3.5 px-4 sm:px-6 font-bold text-oxblood text-base">₹ 2,000</td>
                <td className="py-3.5 px-4 sm:px-6 font-bold text-oxblood text-base">₹ 2,500</td>
                <td className="py-3.5 px-4 sm:px-6 font-bold text-oxblood text-base">₹ 3,000</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Max Occupancy</td>
                <td className="py-3.5 px-4 sm:px-6">2 Adults + 1 Child</td>
                <td className="py-3.5 px-4 sm:px-6">2 Adults + 1 Child</td>
                <td className="py-3.5 px-4 sm:px-6 font-semibold text-oxblood">4 Adults + 2 Children</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Bed Configuration</td>
                <td className="py-3.5 px-4 sm:px-6">1 Queen Bed / Twin Doubles</td>
                <td className="py-3.5 px-4 sm:px-6">1 King Bed / Large Twin</td>
                <td className="py-3.5 px-4 sm:px-6">2 Large Queen Beds</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Room Size</td>
                <td className="py-3.5 px-4 sm:px-6">220 sq.ft.</td>
                <td className="py-3.5 px-4 sm:px-6">280 sq.ft.</td>
                <td className="py-3.5 px-4 sm:px-6">360 sq.ft.</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Air Conditioning</td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Attached Bathroom & Geyser</td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">MiniBar / Mini Refrigerator</td>
                <td className="py-3.5 px-4 sm:px-6 text-ink-light">—</td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
                <td className="py-3.5 px-4 sm:px-6"><Check className="w-4 h-4 text-oxblood" /></td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Extra Bed / Mattress</td>
                <td className="py-3.5 px-4 sm:px-6">₹ 300 / night</td>
                <td className="py-3.5 px-4 sm:px-6">₹ 300 / night</td>
                <td className="py-3.5 px-4 sm:px-6">₹ 300 / night</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 sm:px-6 font-semibold bg-ivory/50">Action</td>
                <td className="py-3.5 px-4 sm:px-6">
                  <Link href="/book?roomTypeId=1" className="text-xs font-semibold bg-oxblood text-white px-3 py-1.5 rounded inline-block">
                    Book Deluxe
                  </Link>
                </td>
                <td className="py-3.5 px-4 sm:px-6">
                  <Link href="/book?roomTypeId=3" className="text-xs font-semibold bg-oxblood text-white px-3 py-1.5 rounded inline-block">
                    Book Executive
                  </Link>
                </td>
                <td className="py-3.5 px-4 sm:px-6">
                  <Link href="/book?roomTypeId=2" className="text-xs font-semibold bg-oxblood text-white px-3 py-1.5 rounded inline-block">
                    Book Family
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Official 13 Hotel Facilities & Amenities */}
      <HotelAmenitiesSection />
    </div>
  );
}
