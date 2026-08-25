"use client";

import Link from "next/link";
import { Phone, Calendar, MessageSquare } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function MobileActionBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-sand shadow-2xl p-2.5 px-3 flex items-center gap-2 print:hidden pb-[max(0.625rem,env(safe-area-inset-bottom))] select-none">
      {/* Call Reception Action */}
      <a
        href={`tel:${HOTEL_INFO.phonePrimary}`}
        className="flex-1 border border-sand bg-ivory text-ink py-2.5 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.97] transition-all shadow-subtle"
        aria-label="Call Front Desk"
      >
        <Phone className="w-3.5 h-3.5 text-oxblood shrink-0" />
        <span>Call Desk</span>
      </a>

      {/* WhatsApp Quick Chat */}
      <a
        href={`https://wa.me/${HOTEL_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 flex items-center justify-center shrink-0 active:scale-[0.97] transition-all shadow-subtle"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 text-emerald-700" />
      </a>

      {/* Primary Booking CTA */}
      <Link
        href="/book"
        className="flex-[1.5] bg-oxblood text-white py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-subtle hover:bg-oxblood-dark active:scale-[0.97] transition-all text-center"
      >
        <Calendar className="w-3.5 h-3.5 shrink-0" />
        <span>Book Direct (₹0 Due)</span>
      </Link>
    </div>
  );
}
