"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Calendar,
  FileText,
  CheckCircle2,
  AlertCircle,
  Phone,
  ArrowRight,
  User,
  ShieldCheck,
  Building,
  CreditCard,
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function ManageBookingPage() {
  const [searchKey, setSearchKey] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  // Pre-fill with last booking ID if available in localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const lastId = localStorage.getItem("last_booking_id");
      if (lastId && !searchKey) {
        setSearchKey(lastId);
      }
    }
  }, []);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    const queryKey = searchKey.trim();
    const queryPhone = searchPhone.trim();

    try {
      // 1. Try server API lookup
      const params = new URLSearchParams();
      if (queryKey) params.set("query", queryKey);
      if (queryPhone) params.set("phone", queryPhone);

      const res = await fetch(`/api/pms/bookings/lookup?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.booking) {
          setResult(data.booking);
          setLoading(false);
          return;
        }
      }

      // 2. Try browser localStorage / sessionStorage lookup
      let localMatch = null;
      if (typeof window !== "undefined") {
        const allKeys = [
          ...Object.keys(localStorage),
          ...Object.keys(sessionStorage),
        ];

        for (const key of allKeys) {
          if (key.startsWith("booking_")) {
            try {
              const raw = localStorage.getItem(key) || sessionStorage.getItem(key);
              if (raw) {
                const data = JSON.parse(raw);
                const matchId =
                  data.websiteBookingId?.toLowerCase() === queryKey.toLowerCase() ||
                  data.regNo?.toLowerCase() === queryKey.toLowerCase();
                const matchPhone =
                  queryPhone && data.payload?.guest?.mobile?.includes(queryPhone);

                if (matchId || matchPhone) {
                  localMatch = data;
                  break;
                }
              }
            } catch (e) {
              // ignore json parse err
            }
          }
        }
      }

      if (localMatch) {
        setResult(localMatch);
      } else {
        setError(
          `No active booking found matching "${queryKey || queryPhone}". Please verify your Booking ID (e.g. WEB-xxxxxx) or Registered Mobile Number.`
        );
      }
    } catch (err: any) {
      setError("Unable to connect to booking server. Please verify your details or call reception.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      {/* Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
          Self-Service Portal
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
          Manage & Lookup Booking
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          Enter your Booking Reference ID (e.g. <span className="font-mono font-bold text-ink">WEB-xxxxxx</span> or PMS Reg No <span className="font-mono font-bold text-ink">BA/00000051</span>) or your registered mobile number to retrieve your stay details.
        </p>
      </div>

      {/* Lookup Form */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-sand shadow-card max-w-2xl mx-auto">
        <form onSubmit={handleLookup} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-ink uppercase tracking-wider">
              Booking Reference / PMS Reg No
            </label>
            <input
              type="text"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
              placeholder="e.g. WEB-123456 or BA/00000085"
              className="w-full bg-ivory border border-sand rounded-xl p-3.5 text-sm font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-oxblood focus:border-oxblood uppercase"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-ink uppercase tracking-wider">
              Or Registered Mobile Number
            </label>
            <input
              type="tel"
              value={searchPhone}
              onChange={(e) => setSearchPhone(e.target.value)}
              placeholder="e.g. 9876543210"
              className="w-full bg-ivory border border-sand rounded-xl p-3.5 text-sm font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-oxblood focus:border-oxblood"
            />
          </div>

          <button
            type="submit"
            disabled={loading || (!searchKey && !searchPhone)}
            className="w-full bg-oxblood hover:bg-oxblood-dark disabled:opacity-50 text-white font-bold py-3.5 rounded-xl text-sm transition-all shadow-subtle flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
          >
            <Search className="w-4 h-4" />
            <span>{loading ? "Searching PMS Records..." : "Search Reservation"}</span>
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
              <span>{error}</span>
            </div>
            <div className="pt-2 border-t border-red-200/60 flex items-center justify-between text-[11px]">
              <span>Need urgent front desk help?</span>
              <a href={`tel:${HOTEL_INFO.phonePrimary}`} className="font-bold underline text-red-900">
                Call {HOTEL_INFO.phonePrimary}
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Result Card */}
      {result && (
        <div className="bg-white rounded-2xl border border-sand shadow-elevated p-6 sm:p-8 max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-sand pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>CONFIRMED IN PMS</span>
              </span>
              <h3 className="font-serif text-2xl font-bold text-ink mt-2">
                {result.guestName || result.payload?.guest?.name || "Confirmed Guest"}
              </h3>
              <div className="text-xs text-ink-muted font-mono mt-0.5">
                Reg No: <strong className="text-ink">{result.regNo}</strong> • Web ID:{" "}
                <strong className="text-oxblood">{result.websiteBookingId}</strong>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-[11px] font-bold text-ink-muted uppercase">
                {result.paidAmount > 0 ? "Total Paid" : "Total Stay Cost"}
              </div>
              <div className="font-serif text-2xl font-bold text-oxblood">
                ₹{Number(result.totalAmount || 0).toLocaleString("en-IN")}
              </div>
              {result.balanceDue > 0 ? (
                <div className="text-[11px] font-bold text-amber-800">
                  ₹{Number(result.balanceDue).toLocaleString("en-IN")} Due at Check-in
                </div>
              ) : (
                <div className="text-[11px] font-bold text-emerald-700">Fully Paid Online</div>
              )}
            </div>
          </div>

          {/* Stay Dates & Room Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-ivory p-4 rounded-xl border border-sand">
            <div>
              <span className="text-[10px] font-bold text-ink-muted uppercase block">Check-In</span>
              <span className="text-xs font-bold text-ink flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-oxblood" />
                {result.checkInDate} (12:00 PM)
              </span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-ink-muted uppercase block">Check-Out</span>
              <span className="text-xs font-bold text-ink flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-oxblood" />
                {result.checkOutDate} (12:00 PM)
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href={`/booking/${result.websiteBookingId || result.regNo}`}
              className="flex-1 bg-oxblood hover:bg-oxblood-dark text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-subtle text-center transition-all hover:scale-[1.01]"
            >
              <FileText className="w-4 h-4" />
              <span>View & Print Official Voucher / Invoice</span>
            </Link>
            <a
              href={`tel:${HOTEL_INFO.phonePrimary}`}
              className="border border-sand bg-ivory hover:bg-sand/30 text-ink font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 text-center transition-all"
            >
              <Phone className="w-4 h-4 text-oxblood" />
              <span>Call Front Desk Support</span>
            </a>
          </div>
        </div>
      )}

      {/* Support Info Box */}
      <div className="max-w-2xl mx-auto p-5 rounded-xl border border-sand bg-ivory/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 text-ink-muted">
          <Building className="w-5 h-5 text-brass shrink-0" />
          <span>
            Reservations are synchronized directly with Hotel Divine View front desk reception software.
          </span>
        </div>
        <a
          href={`tel:${HOTEL_INFO.phonePrimary}`}
          className="text-oxblood font-bold hover:underline shrink-0"
        >
          {HOTEL_INFO.phonePrimary}
        </a>
      </div>
    </div>
  );
}
