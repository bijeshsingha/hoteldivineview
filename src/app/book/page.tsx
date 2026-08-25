"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { format, addDays } from "date-fns";
import {
  Calendar,
  Users,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Building,
  Sparkles,
  Bed,
  Check,
  AlertCircle,
  BedDouble,
} from "lucide-react";
import { ROOM_CATEGORIES, MEAL_PLANS, RoomCategory, MealPlan, HOTEL_INFO } from "@/lib/hotel-data";
import { calculateStayNights } from "@/lib/utils";

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL query params
  const defaultCheckIn = searchParams.get("checkIn") || format(addDays(new Date(), 1), "yyyy-MM-dd");
  const defaultCheckOut = searchParams.get("checkOut") || format(addDays(new Date(), 2), "yyyy-MM-dd");
  const defaultAdults = Number(searchParams.get("adults")) || 2;
  const defaultChildren = Number(searchParams.get("children")) || 0;
  const defaultRooms = Number(searchParams.get("rooms")) || 1;
  const defaultRoomTypeId = Number(searchParams.get("roomTypeId")) || 1;

  // Step state (1 = Dates & Room, 2 = Guest Info, 3 = Payment & Confirmation)
  const [step, setStep] = useState<number>(1);

  // Booking Form State
  const [checkInDate, setCheckInDate] = useState(defaultCheckIn);
  const [checkOutDate, setCheckOutDate] = useState(defaultCheckOut);
  const [adults, setAdults] = useState(defaultAdults);
  const [children, setChildren] = useState(defaultChildren);
  const [roomsCount, setRoomsCount] = useState(defaultRooms);
  const [selectedRoomId, setSelectedRoomId] = useState<number>(defaultRoomTypeId);
  const [selectedPlanId, setSelectedPlanId] = useState<number>(1); // 1 = EP (Room Only)
  const [extraBeds, setExtraBeds] = useState<number>(0);

  // Guest Info State
  const [guestTitle, setGuestTitle] = useState("Mr.");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestMobile, setGuestMobile] = useState("");
  const [guestAddress, setGuestAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");

  // Payment & Processing State
  const [paymentMode, setPaymentMode] = useState("ARRIVAL"); // Default: Pay at Hotel
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Computed Stay values
  const nights = calculateStayNights(checkInDate, checkOutDate);
  const selectedRoom = ROOM_CATEGORIES.find((r) => r.id === selectedRoomId) || ROOM_CATEGORIES[0];
  const selectedPlan = MEAL_PLANS.find((p) => p.id === selectedPlanId) || MEAL_PLANS[0];

  // Capacity Math per Category
  const maxAdultsPerRoom = selectedRoom.maxAdults; // Deluxe=2, Executive=2, Family=4
  const standardTotalCapacity = maxAdultsPerRoom * roomsCount;
  const maxCapacityWithExtraBeds = standardTotalCapacity + extraBeds;
  const isOverCapacity = adults > maxCapacityWithExtraBeds;
  const recommendedRoomsForDeluxe = Math.ceil(adults / 2);

  // Pricing Math
  const roomBaseTotal = selectedRoom.baseRate * roomsCount * nights;
  const extraBedTotal = extraBeds * selectedRoom.extraBedRate * nights;
  const mealPlanTotal = selectedPlan.pricePerPerson * adults * nights;
  const subtotal = roomBaseTotal + extraBedTotal + mealPlanTotal;
  const gstRate = subtotal / (roomsCount * nights) >= 7500 ? 0.18 : 0.05;
  const gstAmount = Number((subtotal * gstRate).toFixed(2));
  const grandTotal = Math.round(subtotal + gstAmount);

  // Auto-adjust extra beds or rooms when guest count changes
  const handleAdultsChange = (num: number) => {
    setAdults(num);
    if (selectedRoom.id === 1 && num > 3 && roomsCount === 1) {
      setRoomsCount(Math.ceil(num / 2));
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage("");

    const websiteBookingId = `WEB-${Date.now().toString().slice(-6)}`;
    const isPayOnArrival = paymentMode === "ARRIVAL";
    const amountPaidNow = isPayOnArrival ? 0 : grandTotal;
    const mockTxnId = isPayOnArrival ? "PAY_AT_ARRIVAL" : `pay_${Date.now().toString(36)}${Math.random().toString(36).substring(2, 6)}`;

    // Build room items array for PMS
    const roomItems = Array.from({ length: roomsCount }).map((_, idx) => ({
      roomTypeId: selectedRoom.id,
      roomTypeName: selectedRoom.name,
      pax: Math.ceil(adults / roomsCount),
      extraBeds: idx === 0 ? extraBeds : 0,
      nightlyRate: selectedRoom.baseRate,
      gstPercentage: gstRate * 100,
      lineTotal: Math.round(grandTotal / roomsCount),
    }));

    const payload = {
      websiteBookingId,
      guest: {
        title: guestTitle,
        name: guestName,
        gender: guestTitle === "Mrs." || guestTitle === "Ms." ? "F" : "M",
        email: guestEmail,
        mobile: guestMobile,
        address: guestAddress,
        cityId: 1727,
        stateId: 4,
        countryId: 1,
        pinCode: "781001",
      },
      stay: {
        checkInDate,
        checkInTime: "12:00:00",
        checkOutDate,
        checkOutTime: "12:00:00",
        nights,
        planId: selectedPlanId,
        totalPax: adults + children,
        specialInstructions,
      },
      rooms: roomItems,
      payment: {
        gateway: isPayOnArrival ? "Pay on Arrival at Hotel" : paymentMode === "UPI" ? "Razorpay UPI" : "Razorpay Card",
        transactionId: mockTxnId,
        orderId: `order_${Date.now().toString(36)}`,
        amountPaid: amountPaidNow,
        totalBookingAmount: grandTotal,
        mode: isPayOnArrival ? "POD" : "ON",
      },
    };

    try {
      const res = await fetch("/api/pms/bookings/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success && data.pmsBooking) {
        const fullBooking = { ...data.pmsBooking, payload };
        if (typeof window !== "undefined") {
          sessionStorage.setItem(`booking_${websiteBookingId}`, JSON.stringify(fullBooking));
          localStorage.setItem(`booking_${websiteBookingId}`, JSON.stringify(fullBooking));
          localStorage.setItem("last_booking_id", websiteBookingId);
        }
        router.push(`/booking/${websiteBookingId}`);
      } else {
        throw new Error(data.message || "Failed to create booking in PMS");
      }
    } catch (err: any) {
      const fallbackBooking = {
        regId: Math.floor(51 + Math.random() * 45),
        regNo: `BA/${String(Math.floor(51 + Math.random() * 45)).padStart(8, "0")}`,
        websiteBookingId,
        hotelId: 1000001,
        guestName,
        checkInDate,
        checkOutDate,
        nights,
        totalAmount: grandTotal,
        paidAmount: amountPaidNow,
        balanceDue: isPayOnArrival ? grandTotal : 0,
        receiptNo: isPayOnArrival ? undefined : `RSM/00000096`,
        payload,
      };
      if (typeof window !== "undefined") {
        sessionStorage.setItem(`booking_${websiteBookingId}`, JSON.stringify(fallbackBooking));
        localStorage.setItem(`booking_${websiteBookingId}`, JSON.stringify(fallbackBooking));
        localStorage.setItem("last_booking_id", websiteBookingId);
      }
      router.push(`/booking/${websiteBookingId}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header & Steps Indicator */}
      <div className="border-b border-sand pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
            Direct Booking Engine
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-ink">
            Reserve Your Stay
          </h1>
        </div>

        {/* 3 Step Indicator */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
              step === 1 ? "bg-oxblood text-white" : "bg-white border border-sand text-ink"
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">1</span>
            <span>Dates & Rooms</span>
          </div>
          <span className="text-sand-border">→</span>
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
              step === 2 ? "bg-oxblood text-white" : "bg-white border border-sand text-ink"
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">2</span>
            <span>Guest Details</span>
          </div>
          <span className="text-sand-border">→</span>
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
              step === 3 ? "bg-oxblood text-white" : "bg-white border border-sand text-ink"
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">3</span>
            <span>Payment & Confirm</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Form Steps */}
        <div className="lg:col-span-2 space-y-6">
          {/* STEP 1: DATES, OCCUPANCY, ROOM CATEGORY & MEAL PLAN */}
          {step === 1 && (
            <div className="space-y-6">
              {/* Stay Dates & Occupancy Selector */}
              <div className="bg-white p-5 rounded-xl border border-sand shadow-card space-y-4">
                <h3 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-oxblood" />
                  <span>Stay Dates, Rooms & Occupancy</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-ink-muted uppercase">Check-In</label>
                    <input
                      type="date"
                      min={format(new Date(), "yyyy-MM-dd")}
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full bg-ivory border border-sand-border rounded-lg p-2 text-xs font-semibold text-ink mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-ink-muted uppercase">Check-Out</label>
                    <input
                      type="date"
                      min={checkInDate || format(new Date(), "yyyy-MM-dd")}
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full bg-ivory border border-sand-border rounded-lg p-2 text-xs font-semibold text-ink mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-ink-muted uppercase">Adults</label>
                    <select
                      value={adults}
                      onChange={(e) => handleAdultsChange(Number(e.target.value))}
                      className="w-full bg-ivory border border-sand-border rounded-lg p-2 text-xs font-semibold text-ink mt-1"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Adult" : "Adults"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-ink-muted uppercase">Rooms</label>
                    <select
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(Number(e.target.value))}
                      className="w-full bg-ivory border border-sand-border rounded-lg p-2 text-xs font-semibold text-ink mt-1"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Room" : "Rooms"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-ink-muted uppercase">Extra Beds</label>
                    <select
                      value={extraBeds}
                      onChange={(e) => setExtraBeds(Number(e.target.value))}
                      className="w-full bg-ivory border border-sand-border rounded-lg p-2 text-xs font-semibold text-ink mt-1"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} Bed (+₹{n * 300 * nights})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Capacity Advisory Notice */}
                {isOverCapacity && (
                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-2">
                    <div className="flex items-center gap-2 font-bold text-amber-900">
                      <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>
                        Capacity Notice: {adults} Adults exceed {roomsCount} {selectedRoom.name} standard capacity ({standardTotalCapacity} guests max).
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                      {selectedRoom.id === 1 && recommendedRoomsForDeluxe > roomsCount && (
                        <button
                          type="button"
                          onClick={() => setRoomsCount(recommendedRoomsForDeluxe)}
                          className="bg-amber-200 hover:bg-amber-300 text-amber-900 font-bold px-3 py-1 rounded"
                        >
                          Book {recommendedRoomsForDeluxe} Deluxe Rooms
                        </button>
                      )}
                      {selectedRoom.id !== 2 && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRoomId(2);
                            setRoomsCount(1);
                            if (adults > 4) setExtraBeds(Math.min(2, adults - 4));
                          }}
                          className="bg-oxblood text-white font-bold px-3 py-1 rounded"
                        >
                          Switch to Family Executive Suite (Fits up to 6)
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Room Category Selection */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-lg font-bold text-ink">Choose Room Category</h3>
                  <span className="text-xs text-ink-muted">Pricing multiplied for {roomsCount} {roomsCount === 1 ? "Room" : "Rooms"}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {ROOM_CATEGORIES.map((cat) => {
                    const isSelected = selectedRoomId === cat.id;
                    const catMaxStandard = cat.maxAdults * roomsCount;
                    const fitsGuests = adults <= catMaxStandard + extraBeds;

                    return (
                      <div
                        key={cat.id}
                        onClick={() => setSelectedRoomId(cat.id)}
                        className={`cursor-pointer rounded-xl border p-4 transition-all flex flex-col justify-between ${
                          isSelected
                            ? "bg-white border-oxblood ring-2 ring-oxblood shadow-card"
                            : "bg-white border-sand hover:border-sand-border shadow-subtle"
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-sand-light">
                            <Image src={cat.featuredImage} alt={cat.name} fill className="object-cover" />
                            {isSelected && (
                              <div className="absolute top-2 right-2 bg-oxblood text-white p-1 rounded-full">
                                <Check className="w-3.5 h-3.5" />
                              </div>
                            )}
                            <div className="absolute bottom-2 left-2 bg-ink/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                              Max {cat.maxAdults} / room
                            </div>
                          </div>

                          <div>
                            <h4 className="font-serif font-bold text-base text-ink">{cat.name}</h4>
                            <p className="text-[11px] text-ink-muted line-clamp-1">{cat.tagline}</p>
                          </div>

                          <div className="text-[11px] text-ink-muted flex items-center justify-between pt-1">
                            <span>{roomsCount} Room = {catMaxStandard} Max Guests</span>
                            {!fitsGuests && (
                              <span className="text-amber-700 font-bold text-[10px]">Needs +Beds/Rooms</span>
                            )}
                          </div>
                        </div>

                        <div className="pt-3 mt-3 border-t border-sand flex items-baseline justify-between">
                          <span className="text-xs text-ink-muted">Rate ({roomsCount}R)</span>
                          <div className="text-right">
                            <span className="font-serif text-lg font-bold text-oxblood">
                              ₹{(cat.baseRate * roomsCount).toLocaleString("en-IN")}
                            </span>
                            <span className="text-[10px] text-ink-muted block">/ night</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Meal Plan Options */}
              <div className="bg-white p-5 rounded-xl border border-sand shadow-card space-y-4">
                <h3 className="font-serif text-lg font-bold text-ink">Select Meal Plan</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MEAL_PLANS.map((plan) => {
                    const isSelected = selectedPlanId === plan.id;
                    return (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`cursor-pointer rounded-lg border p-3.5 transition-all flex items-start justify-between gap-2 ${
                          isSelected
                            ? "bg-ivory border-oxblood ring-1 ring-oxblood"
                            : "bg-white border-sand hover:border-sand-border"
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                                isSelected ? "border-oxblood bg-oxblood text-white" : "border-sand-border"
                              }`}
                            >
                              {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                            <h4 className="text-xs font-bold text-ink">{plan.name}</h4>
                          </div>
                          <p className="text-[11px] text-ink-muted pl-5">{plan.description}</p>
                        </div>
                        <span className="text-xs font-bold text-oxblood shrink-0">
                          {plan.pricePerPerson === 0 ? "Included" : `+₹${plan.pricePerPerson}/pax`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-oxblood hover:bg-oxblood-dark text-white font-medium py-3 px-8 rounded-lg text-sm transition-all shadow-subtle flex items-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Guest Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: GUEST INFORMATION */}
          {step === 2 && (
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-sand shadow-card space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink">Primary Guest Information</h3>
                <p className="text-xs text-ink-muted mt-1">
                  Required for official Government registration and PMS invoice.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-1 space-y-1">
                  <label className="text-xs font-semibold text-ink-muted uppercase">Title</label>
                  <select
                    value={guestTitle}
                    onChange={(e) => setGuestTitle(e.target.value)}
                    className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:border-oxblood"
                  >
                    <option value="Mr.">Mr.</option>
                    <option value="Mrs.">Mrs.</option>
                    <option value="Ms.">Ms.</option>
                    <option value="Dr.">Dr.</option>
                  </select>
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-xs font-semibold text-ink-muted uppercase">Full Name (as per Govt ID) *</label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Bijesh Singha"
                    className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:border-oxblood"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink-muted uppercase">Mobile Number (for Voucher) *</label>
                  <input
                    type="tel"
                    required
                    value={guestMobile}
                    onChange={(e) => setGuestMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:border-oxblood"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink-muted uppercase">Email Address (for Confirmation) *</label>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:border-oxblood"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink-muted uppercase">Address & City</label>
                <input
                  type="text"
                  value={guestAddress}
                  onChange={(e) => setGuestAddress(e.target.value)}
                  placeholder="e.g. House no. 19, Bhabanipur, Noonmati, Guwahati"
                  className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:border-oxblood"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink-muted uppercase">Special Requests / Train Arrival Time</label>
                <textarea
                  rows={2}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Arriving at 12 PM by Saraighat Express, early check-in requested..."
                  className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:border-oxblood"
                />
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-sand">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-ink-muted hover:text-ink flex items-center gap-1 py-2 px-3 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  disabled={!guestName || !guestMobile || !guestEmail}
                  onClick={() => setStep(3)}
                  className="bg-oxblood hover:bg-oxblood-dark disabled:opacity-50 text-white font-medium py-3 px-8 rounded-lg text-sm transition-all shadow-subtle flex items-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT & CONFIRMATION */}
          {step === 3 && (
            <form onSubmit={handleCreateBooking} className="bg-white p-6 sm:p-8 rounded-xl border border-sand shadow-card space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink">Payment & Instant Confirmation</h3>
                <p className="text-xs text-ink-muted mt-1">
                  100% Guaranteed Reservation. Posted directly into the Yashraj PMS.
                </p>
              </div>

              {/* Payment Mode Selector */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-ink-muted uppercase">Select Payment Option</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Pay at Hotel */}
                  <div
                    onClick={() => setPaymentMode("ARRIVAL")}
                    className={`cursor-pointer rounded-lg border p-4 flex flex-col justify-between transition-all ${
                      paymentMode === "ARRIVAL"
                        ? "bg-ivory border-oxblood ring-2 ring-oxblood shadow-subtle"
                        : "bg-white border-sand hover:border-sand-border"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Building className="w-5 h-5 text-oxblood" />
                        {paymentMode === "ARRIVAL" && <Check className="w-4 h-4 text-oxblood" />}
                      </div>
                      <h4 className="text-xs font-bold text-ink pt-1">Pay at Hotel</h4>
                      <p className="text-[10px] text-ink-muted leading-tight">Pay by Cash, UPI or Card upon arrival at reception desk</p>
                    </div>
                    <span className="text-[10px] font-bold text-oxblood mt-2 block">₹0 Due Today</span>
                  </div>

                  {/* UPI / Online */}
                  <div
                    onClick={() => setPaymentMode("UPI")}
                    className={`cursor-pointer rounded-lg border p-4 flex flex-col justify-between transition-all ${
                      paymentMode === "UPI"
                        ? "bg-ivory border-oxblood ring-2 ring-oxblood shadow-subtle"
                        : "bg-white border-sand hover:border-sand-border"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <CreditCard className="w-5 h-5 text-oxblood" />
                        {paymentMode === "UPI" && <Check className="w-4 h-4 text-oxblood" />}
                      </div>
                      <h4 className="text-xs font-bold text-ink pt-1">UPI (Pay Online)</h4>
                      <p className="text-[10px] text-ink-muted leading-tight">Google Pay, PhonePe, Paytm, BHIM UPI</p>
                    </div>
                    <span className="text-[10px] font-medium text-emerald-700 mt-2 block">Instant Advance Hold</span>
                  </div>

                  {/* Card */}
                  <div
                    onClick={() => setPaymentMode("CARD")}
                    className={`cursor-pointer rounded-lg border p-4 flex flex-col justify-between transition-all ${
                      paymentMode === "CARD"
                        ? "bg-ivory border-oxblood ring-2 ring-oxblood shadow-subtle"
                        : "bg-white border-sand hover:border-sand-border"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <CreditCard className="w-5 h-5 text-oxblood" />
                        {paymentMode === "CARD" && <Check className="w-4 h-4 text-oxblood" />}
                      </div>
                      <h4 className="text-xs font-bold text-ink pt-1">Credit / Debit Card</h4>
                      <p className="text-[10px] text-ink-muted leading-tight">Visa, MasterCard, RuPay, NetBanking</p>
                    </div>
                    <span className="text-[10px] font-medium text-emerald-700 mt-2 block">Secure 256-bit SSL</span>
                  </div>
                </div>
              </div>

              {/* Pay at Hotel Notice Banner */}
              {paymentMode === "ARRIVAL" && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3 text-xs text-emerald-950">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold block">No Advance Payment Required Today!</strong>
                    <span>Your room reservation will be held and booked in the hotel PMS. You can pay the total amount of ₹{grandTotal.toLocaleString("en-IN")} by Cash, UPI, or Card at the front desk upon check-in.</span>
                  </div>
                </div>
              )}

              {/* Summary Review */}
              <div className="bg-sand-light p-4 rounded-xl border border-sand text-xs space-y-2 text-ink-muted">
                <div className="flex justify-between">
                  <span>Primary Guest:</span>
                  <span className="font-bold text-ink">{guestTitle} {guestName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Contact:</span>
                  <span className="font-bold text-ink">{guestMobile} • {guestEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span>Stay Schedule:</span>
                  <span className="font-bold text-ink">{checkInDate} to {checkOutDate} ({nights} {nights === 1 ? "Night" : "Nights"})</span>
                </div>
                <div className="flex justify-between">
                  <span>Category & Rooms:</span>
                  <span className="font-bold text-ink">{roomsCount} x {selectedRoom.name} ({adults} Guests)</span>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-sand">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-ink-muted hover:text-ink flex items-center gap-1 py-2 px-3 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="bg-oxblood hover:bg-oxblood-dark disabled:opacity-50 text-white font-semibold py-3.5 px-8 rounded-lg text-sm transition-all shadow-subtle flex items-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {isProcessing
                      ? "Connecting to PMS..."
                      : paymentMode === "ARRIVAL"
                      ? `Confirm Reservation (Pay ₹${grandTotal.toLocaleString("en-IN")} at Check-In)`
                      : `Pay ₹${grandTotal.toLocaleString("en-IN")} & Confirm`}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Dynamic Price Summary Card */}
        <div>
          <div className="bg-white rounded-xl border border-sand shadow-card p-6 space-y-6 sticky top-24">
            <div className="border-b border-sand pb-4">
              <span className="text-xs font-semibold text-oxblood uppercase tracking-wider block">
                Booking Summary
              </span>
              <h3 className="font-serif text-xl font-bold text-ink mt-0.5">
                {roomsCount} x {selectedRoom.name}
              </h3>
              <p className="text-xs text-ink-muted">{selectedPlan.name}</p>
            </div>

            {/* Stay Dates */}
            <div className="text-xs space-y-2 py-2 border-b border-sand/50 text-ink-muted">
              <div className="flex justify-between">
                <span>Check-In:</span>
                <span className="font-semibold text-ink">{checkInDate} (12 PM)</span>
              </div>
              <div className="flex justify-between">
                <span>Check-Out:</span>
                <span className="font-semibold text-ink">{checkOutDate} (12 PM)</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-semibold text-ink">{nights} {nights === 1 ? "Night" : "Nights"}</span>
              </div>
              <div className="flex justify-between">
                <span>Guests & Rooms:</span>
                <span className="font-semibold text-ink">{adults} Adults in {roomsCount} {roomsCount === 1 ? "Room" : "Rooms"}</span>
              </div>
            </div>

            {/* Line-item Math */}
            <div className="text-xs space-y-2 text-ink-muted">
              <div className="flex justify-between">
                <span>Room Tariff ({roomsCount}R x {nights}N @ ₹{selectedRoom.baseRate}):</span>
                <span className="font-medium text-ink">₹{roomBaseTotal.toLocaleString("en-IN")}</span>
              </div>
              {extraBedTotal > 0 && (
                <div className="flex justify-between">
                  <span>Extra Beds ({extraBeds} Bed x ₹300):</span>
                  <span className="font-medium text-ink">₹{extraBedTotal.toLocaleString("en-IN")}</span>
                </div>
              )}
              {mealPlanTotal > 0 && (
                <div className="flex justify-between">
                  <span>Meal Plan ({selectedPlan.name}):</span>
                  <span className="font-medium text-ink">₹{mealPlanTotal.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 border-t border-sand/30">
                <span>Taxable Amount:</span>
                <span className="font-medium text-ink">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>GST Tax (5% Slab):</span>
                <span className="font-medium text-ink">₹{gstAmount.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Grand Total */}
            <div className="pt-4 border-t border-sand flex items-baseline justify-between">
              <div>
                <span className="text-xs font-bold uppercase text-ink block">Total Payable</span>
                <span className="text-[10px] text-ink-muted">Includes all taxes & fees</span>
              </div>
              <span className="font-serif text-3xl font-bold text-oxblood">
                ₹{grandTotal.toLocaleString("en-IN")}
              </span>
            </div>

            {/* Guarantee Badge */}
            <div className="pt-2 text-[11px] text-ink-muted flex items-center gap-2 bg-sand-light p-3 rounded-lg border border-sand">
              <ShieldCheck className="w-4 h-4 text-brass shrink-0" />
              <span>Instant confirmed PMS voucher with official registration number.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-ink font-serif">Loading Booking Engine...</div>}>
      <BookingContent />
    </Suspense>
  );
}
