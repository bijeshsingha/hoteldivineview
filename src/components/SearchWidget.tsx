"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, ArrowRight, BedDouble, AlertCircle } from "lucide-react";
import { format, addDays } from "date-fns";

interface SearchWidgetProps {
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  initialRooms?: number;
  compact?: boolean;
  className?: string;
}

export default function SearchWidget({
  initialCheckIn,
  initialCheckOut,
  initialAdults = 2,
  initialChildren = 0,
  initialRooms = 1,
  compact = false,
  className = "",
}: SearchWidgetProps) {
  const router = useRouter();

  const defaultCheckIn = initialCheckIn || format(addDays(new Date(), 1), "yyyy-MM-dd");
  const defaultCheckOut = initialCheckOut || format(addDays(new Date(), 3), "yyyy-MM-dd");

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [rooms, setRooms] = useState(initialRooms);

  // Auto-adjust recommended rooms if adults exceed single room standard capacity
  const handleAdultsChange = (val: number) => {
    setAdults(val);
    if (val > 4 && rooms < 2) {
      setRooms(Math.ceil(val / 2));
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({
      checkIn,
      checkOut,
      adults: adults.toString(),
      children: children.toString(),
      rooms: rooms.toString(),
    });
    router.push(`/book?${query.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className={`bg-white rounded-2xl border border-sand shadow-elevated p-4 sm:p-6 w-full ${className}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 items-end">
        {/* 1. Check-In Date (3 Cols on Desktop) */}
        <div className="sm:col-span-1 lg:col-span-3 space-y-1.5">
          <label className="text-[11px] font-bold text-ink uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-oxblood" />
            <span>Check-In</span>
          </label>
          <input
            type="date"
            value={checkIn}
            min={format(new Date(), "yyyy-MM-dd")}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full h-12 px-3.5 bg-ivory border border-sand rounded-xl text-xs sm:text-sm font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-oxblood focus:border-oxblood transition-all cursor-pointer"
            required
          />
        </div>

        {/* 2. Check-Out Date (3 Cols on Desktop) */}
        <div className="sm:col-span-1 lg:col-span-3 space-y-1.5">
          <label className="text-[11px] font-bold text-ink uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-oxblood" />
            <span>Check-Out</span>
          </label>
          <input
            type="date"
            value={checkOut}
            min={checkIn || format(new Date(), "yyyy-MM-dd")}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full h-12 px-3.5 bg-ivory border border-sand rounded-xl text-xs sm:text-sm font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-oxblood focus:border-oxblood transition-all cursor-pointer"
            required
          />
        </div>

        {/* 3. Adults Selector (2 Cols on Desktop) */}
        <div className="sm:col-span-1 lg:col-span-2 space-y-1.5">
          <label className="text-[11px] font-bold text-ink uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-oxblood" />
            <span>Adults (12+)</span>
          </label>
          <select
            value={adults}
            onChange={(e) => handleAdultsChange(Number(e.target.value))}
            className="w-full h-12 px-3 bg-ivory border border-sand rounded-xl text-xs sm:text-sm font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-oxblood focus:border-oxblood transition-all cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23261F1F%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:14px_14px] bg-[right_10px_center] bg-no-repeat pr-8"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Adult" : "Adults"}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Rooms Selector (2 Cols on Desktop) */}
        <div className="sm:col-span-1 lg:col-span-2 space-y-1.5">
          <label className="text-[11px] font-bold text-ink uppercase tracking-wider flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-oxblood" />
            <span>Rooms</span>
          </label>
          <select
            value={rooms}
            onChange={(e) => setRooms(Number(e.target.value))}
            className="w-full h-12 px-3 bg-ivory border border-sand rounded-xl text-xs sm:text-sm font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-oxblood focus:border-oxblood transition-all cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23261F1F%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:14px_14px] bg-[right_10px_center] bg-no-repeat pr-8"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Room" : "Rooms"}
              </option>
            ))}
          </select>
        </div>

        {/* 5. Search Rates CTA (2 Cols on Desktop) */}
        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className="w-full h-12 bg-oxblood hover:bg-oxblood-dark text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl transition-all shadow-subtle flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Search Rates</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Multi-Room Guidance Alert if 4+ Guests */}
      {adults >= 4 && (
        <div className="mt-3.5 pt-3.5 border-t border-sand flex items-center gap-2 text-[11px] text-ink-muted">
          <AlertCircle className="w-4 h-4 text-oxblood shrink-0" />
          <span>
            For {adults} adults, we recommend reserving <strong>{Math.ceil(adults / 2)} rooms</strong> or our <strong>Family Executive Suite</strong> for optimal comfort.
          </span>
        </div>
      )}
    </form>
  );
}
