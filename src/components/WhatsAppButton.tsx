"use client";

import { MessageSquare } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hello Hotel Divine View Front Desk, I would like to enquire about room booking."
  )}`;

  return (
    <aside aria-label="WhatsApp Support" className="print:hidden">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-elevated items-center gap-2.5 transition-all hover:scale-105 active:scale-95 group cursor-pointer border border-emerald-400/30"
        title="Chat with Reception on WhatsApp (+91 69017 41211)"
      >
        <MessageSquare className="w-4 h-4 fill-white shrink-0" />
        <span className="text-xs font-bold tracking-wide">
          WhatsApp Reception ({HOTEL_INFO.whatsappDisplay || "+91 69017 41211"})
        </span>
      </a>
    </aside>
  );
}
