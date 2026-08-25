import { Metadata } from "next";
import { Clock, ShieldAlert, CreditCard, Ban, FileCheck, Phone } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hotel Policies & Cancellation Rules | Hotel Divine View Guwahati",
  description: "Check-in/out timings, cancellation policy, government ID requirements, and house rules for Hotel Divine View in Paltan Bazar, Guwahati.",
};

export default function PoliciesPage() {
  return (
    <div className="space-y-12 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
          Transparency & House Rules
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
          Hotel Policies & Terms
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          Please review the following operational and cancellation policies to ensure a seamless check-in and pleasant stay at Hotel Divine View.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Check-In / Check-Out */}
        <section className="bg-white p-6 sm:p-8 rounded-xl border border-sand shadow-card space-y-4">
          <div className="flex items-center gap-3 text-oxblood">
            <Clock className="w-6 h-6" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">Check-In & Check-Out Schedule</h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-muted list-disc pl-5 leading-relaxed">
            <li><strong>Standard Check-In Time:</strong> 12:00 PM (Noon). Early check-in is subject to room availability upon arrival.</li>
            <li><strong>Standard Check-Out Time:</strong> 12:00 PM (Noon).</li>
            <li><strong>Grace Period:</strong> Up to 12 hours grace period is permitted based on prior approval by hotel management.</li>
            <li><strong>Late Check-Out:</strong> Check-out between 2:00 PM and 6:00 PM may incur a half-day tariff; check-out past 6:00 PM incurs a full-day charge.</li>
            <li><strong>24/7 Front Desk:</strong> Late-night check-ins are supported without penalty if prior intimation is provided.</li>
          </ul>
        </section>

        {/* Mandatory Photo ID Requirements */}
        <section className="bg-white p-6 sm:p-8 rounded-xl border border-sand shadow-card space-y-4">
          <div className="flex items-center gap-3 text-oxblood">
            <FileCheck className="w-6 h-6" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">Mandatory Guest Identification (Govt. Law)</h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-muted list-disc pl-5 leading-relaxed">
            <li>As per local administration regulations, <strong>all adult guests</strong> must present a valid Government-issued original Photo ID at the time of check-in.</li>
            <li><strong>Accepted Indian IDs:</strong> Aadhaar Card, Passport, Voter ID Card, or Driving License. (PAN Cards are not accepted as address proof).</li>
            <li><strong>Foreign Nationals:</strong> Must present a valid Passport, original Visa, and complete the standard C-Form registration.</li>
          </ul>
        </section>

        {/* Cancellation & Refund Policy */}
        <section className="bg-white p-6 sm:p-8 rounded-xl border border-sand shadow-card space-y-4">
          <div className="flex items-center gap-3 text-oxblood">
            <CreditCard className="w-6 h-6" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">Cancellation & Refund Rules</h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-muted list-disc pl-5 leading-relaxed">
            <li><strong>Free Cancellation:</strong> Reservations cancelled more than 24 hours prior to standard check-in (12:00 PM of check-in date) are eligible for a 100% refund of advance deposit.</li>
            <li><strong>Late Cancellation / No-Show:</strong> Cancellations made within 24 hours of check-in date or failure to check-in will be charged 1 night room tariff as retention.</li>
            <li><strong>Refund Processing:</strong> Approved refunds are credited back to the original payment source (UPI/Card) within 5–7 business days.</li>
          </ul>
        </section>

        {/* General House Rules */}
        <section className="bg-white p-6 sm:p-8 rounded-xl border border-sand shadow-card space-y-4">
          <div className="flex items-center gap-3 text-oxblood">
            <Ban className="w-6 h-6" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">House Rules & Guest Etiquette</h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-muted list-disc pl-5 leading-relaxed">
            <li><strong>Child Policy:</strong> Children up to 6 years stay free when sharing existing bedding with parents. Extra bed for adults or older children is ₹300/night.</li>
            <li><strong>Visitors Policy:</strong> Non-resident visitors are permitted in the reception lobby only and cannot access guest room corridors past 9:00 PM.</li>
            <li><strong>Smoking:</strong> Smoking is strictly prohibited in all air-conditioned rooms and corridors. Dedicated outdoor areas are available.</li>
            <li><strong>Pets:</strong> Pets are not allowed on property premises.</li>
          </ul>
        </section>

        {/* Contact Assistance */}
        <div className="bg-sand-light p-6 rounded-xl border border-sand flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm">
          <div className="space-y-1">
            <h4 className="font-bold text-ink">Need Clarification on Any Policy?</h4>
            <p className="text-ink-muted">Speak directly with our duty manager at the front desk.</p>
          </div>
          <a
            href={`tel:${HOTEL_INFO.phonePrimary}`}
            className="bg-oxblood text-white px-4 py-2 rounded-lg font-semibold shrink-0"
          >
            Call {HOTEL_INFO.phonePrimary}
          </a>
        </div>
      </div>
    </div>
  );
}
