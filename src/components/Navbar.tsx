"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Phone,
  Calendar,
  MapPin,
  Utensils,
  Image as ImageIcon,
  CheckCircle2,
  Bed,
  MessageSquare,
  Search,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";
import BrandLogo from "./BrandLogo";

const NAV_LINKS = [
  { href: "/rooms", label: "Rooms & Suites", icon: Bed, tag: "From ₹2,000" },
  { href: "/dining", label: "Dining & Menu", icon: Utensils, tag: "80+ Items" },
  { href: "/gallery", label: "Photo Gallery", icon: ImageIcon, tag: "21 Photos" },
  { href: "/location", label: "Location & Access", icon: MapPin, tag: "5 Min Walk" },
  { href: "/contact", label: "Contact & Enquiries", icon: Phone, tag: "24/7 Desk" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Handle ESC key to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sand shadow-subtle print:hidden select-none">
        {/* Top Micro-Bar (Desktop Only) */}
        <div className="bg-ink text-ivory text-xs py-1.5 px-4 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-sand-light">
                <MapPin className="w-3.5 h-3.5 text-brass" />
                Paltan Bazar • 5-Min Walk from Guwahati Railway Station
              </span>
              <span className="flex items-center gap-1.5 text-sand-light">
                <CheckCircle2 className="w-3.5 h-3.5 text-brass" />
                Direct Booking: Best Rate & Instant PMS Confirmation
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`tel:${HOTEL_INFO.phonePrimary}`}
                className="hover:text-brass transition-colors flex items-center gap-1 font-medium"
              >
                <Phone className="w-3 h-3 text-brass" />
                <span>{HOTEL_INFO.phonePrimary}</span>
              </a>
              <span className="text-sand/40">|</span>
              <Link href="/manage-booking" className="hover:text-brass transition-colors">
                Manage Booking
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-22 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center hover:opacity-95 transition-opacity active:scale-[0.98]"
            aria-label="Hotel Divine View Home"
          >
            <BrandLogo variant="header" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-7 text-sm font-medium text-ink">
            <Link href="/rooms" className="hover:text-oxblood transition-colors py-2">
              Rooms & Suites
            </Link>
            <Link href="/dining" className="hover:text-oxblood transition-colors py-2 flex items-center gap-1">
              <Utensils className="w-3.5 h-3.5 text-brass" />
              <span>Dining & Menu</span>
            </Link>
            <Link href="/gallery" className="hover:text-oxblood transition-colors py-2 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-brass" />
              <span>Gallery</span>
            </Link>
            <Link href="/location" className="hover:text-oxblood transition-colors py-2">
              Location & Access
            </Link>
            <Link href="/contact" className="hover:text-oxblood transition-colors py-2">
              Contact
            </Link>
          </div>

          {/* Desktop Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${HOTEL_INFO.phonePrimary}`}
              className="p-2.5 rounded-xl border border-sand hover:border-oxblood text-ink hover:text-oxblood transition-colors shadow-subtle"
              title="Call Front Desk"
            >
              <Phone className="w-4 h-4" />
            </a>
            <Link
              href="/book"
              className="bg-oxblood hover:bg-oxblood-dark text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-subtle flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Direct</span>
            </Link>
          </div>

          {/* Mobile Header Right: Quick Book Button & Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2.5">
            <Link
              href="/book"
              className="bg-oxblood hover:bg-oxblood-dark text-white px-4 py-2 rounded-xl text-xs font-bold shadow-subtle active:scale-95 transition-transform"
            >
              Book
            </Link>

            {/* Reliable, Fast Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="w-11 h-11 rounded-xl bg-ivory border border-sand text-ink hover:text-oxblood active:scale-95 transition-transform flex items-center justify-center cursor-pointer shadow-subtle"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6 text-oxblood" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* ========================================================
          ROCK-SOLID SLIDE-OVER MOBILE DRAWER
         ======================================================== */}
      {/* Dimmed Blurred Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity duration-200 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[101] w-[82vw] max-w-sm bg-white shadow-2xl flex flex-col justify-between transition-transform duration-200 ease-out md:hidden border-l border-sand ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-sand flex items-center justify-between bg-ivory">
          <BrandLogo variant="header" />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl bg-white border border-sand text-ink hover:text-oxblood active:scale-95 transition-transform cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-widest text-ink-muted px-2 py-1">
            Menu Navigation
          </div>

          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-oxblood text-white shadow-subtle"
                    : "hover:bg-ivory text-ink active:scale-[0.99]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isActive ? "bg-white/20 text-white" : "bg-ivory text-oxblood border border-sand"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
                <span
                  className={`text-[10px] font-medium px-2 py-0.5 rounded ${
                    isActive ? "bg-white/20 text-white" : "bg-sand/40 text-ink-muted"
                  }`}
                >
                  {item.tag}
                </span>
              </Link>
            );
          })}

          <div className="pt-2 border-t border-sand/50">
            <Link
              href="/manage-booking"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-ivory text-ink-muted hover:text-ink text-xs font-semibold"
            >
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-brass" />
                <span>Look Up Existing Booking</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-sand-border" />
            </Link>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 bg-ivory border-t border-sand space-y-2.5">
          {/* Quick Book CTA */}
          <Link
            href="/book"
            onClick={() => setIsOpen(false)}
            className="w-full bg-oxblood hover:bg-oxblood-dark text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-subtle active:scale-[0.98] transition-transform text-center"
          >
            <Calendar className="w-4 h-4" />
            <span>Check Rates & Book (Pay at Hotel)</span>
          </Link>

          {/* Click to Call & WhatsApp Grid */}
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${HOTEL_INFO.phonePrimary}`}
              className="border border-sand bg-white hover:bg-sand-light text-ink py-2.5 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-subtle active:scale-95 transition-transform"
            >
              <Phone className="w-3.5 h-3.5 text-oxblood" />
              <span>Call Desk</span>
            </a>
            <a
              href={`https://wa.me/${HOTEL_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-emerald-300 bg-emerald-50 text-emerald-950 py-2.5 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-subtle active:scale-95 transition-transform"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="text-center text-[10px] text-ink-light pt-1">
            24/7 Front Desk • Paltan Bazar, Guwahati
          </div>
        </div>
      </aside>
    </>
  );
}
