import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck, CreditCard } from "lucide-react";
import { HOTEL_INFO, ROOM_CATEGORIES } from "@/lib/hotel-data";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="bg-ink text-sand-light pt-16 pb-24 md:pb-12 border-t border-ink/40 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-sand/15">
          {/* Brand & Address */}
          <div className="space-y-4">
            <BrandLogo variant="footer" />
            <p className="text-sm text-sand/80 leading-relaxed">
              Comfortable, reliable accommodation directly adjacent to Guwahati Railway Station. 79 fully air-conditioned rooms, in-house dining, and instant confirmed reservations.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-sand/90 pt-1">
              <MapPin className="w-4 h-4 text-brass shrink-0 mt-0.5" />
              <span>{HOTEL_INFO.fullAddress}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-medium text-sm tracking-wider uppercase border-b border-sand/15 pb-2">
              Accommodation
            </h4>
            <ul className="space-y-2 text-sm">
              {ROOM_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/rooms/${cat.slug}`} className="hover:text-brass transition-colors flex justify-between">
                    <span>{cat.name}</span>
                    <span className="text-brass">from ₹{cat.baseRate}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/rooms" className="text-brass hover:underline text-xs block pt-1">
                  View All Categories & Rates →
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/dining" className="hover:text-brass transition-colors">
                  In-House Restaurant Menu
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brass transition-colors">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-medium text-sm tracking-wider uppercase border-b border-sand/15 pb-2">
              Front Desk & Help
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brass" />
                <a href={`tel:${HOTEL_INFO.phonePrimary}`} className="hover:text-brass transition-colors">
                  {HOTEL_INFO.phonePrimary}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brass" />
                <a href={`tel:${HOTEL_INFO.phoneSecondary}`} className="hover:text-brass transition-colors">
                  {HOTEL_INFO.phoneSecondary}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brass" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-brass transition-colors text-xs">
                  {HOTEL_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs text-sand/70 pt-1">
                <Clock className="w-4 h-4 text-brass" />
                <span>Check-in / Check-out: 12:00 PM (24/7 Desk)</span>
              </li>
              <li className="pt-1">
                <Link href="/manage-booking" className="inline-block text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded transition-colors">
                  Lookup Booking Voucher
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Official Policy */}
          <div className="space-y-3">
            <h4 className="text-white font-medium text-sm tracking-wider uppercase border-b border-sand/15 pb-2">
              Direct Booking Guarantee
            </h4>
            <p className="text-xs text-sand/80 leading-relaxed">
              When you book directly on this official website, your reservation and advance payment are posted immediately into the hotel PMS with official tax invoice receipt.
            </p>
            <div className="space-y-1.5 text-xs text-sand/70 pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brass" />
                <span>GSTIN: {HOTEL_INFO.gstin}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-brass" />
                <span>UPI • Cards • NetBanking Accepted</span>
              </div>
            </div>
            <div className="pt-2 text-xs space-x-3 text-sand/60">
              <Link href="/policies" className="hover:text-white underline">
                Cancellation & House Policies
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-sand/60 gap-4">
          <p>© {new Date().getFullYear()} Hotel Divine View. All rights reserved.</p>
          <p>Powered by Direct PMS Integration Engine</p>
        </div>
      </div>
    </footer>
  );
}
