import { Metadata } from "next";
import { MapPin, Train, Plane, Bus, Compass, Phone, Mail, Clock, ExternalLink, AlertTriangle } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Location & Directions | Hotel Divine View Guwahati",
  description: "Directions to Hotel Divine View in Paltan Bazar, Guwahati. Located 5 min walk from Guwahati Railway Station, and 21km from LGBI Airport.",
};

export default function LocationPage() {
  return (
    <div className="space-y-12 py-8 sm:py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
            Paltan Bazar Central Hub
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
            Location & Interactive Map
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            Situated on Md. Shah Road in Paltan Bazar, Hotel Divine View is just a 5-minute walk from Guwahati Railway Station, offering effortless connectivity for business and leisure travelers.
          </p>
        </div>
      </div>

      {/* Transit Distance Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Railway Station (5 min walk) */}
          <div className="bg-white p-6 rounded-xl border border-sand shadow-card space-y-3">
            <div className="p-3 bg-oxblood/10 text-oxblood rounded-lg w-fit">
              <Train className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink">Guwahati Railway Station</h3>
            <p className="text-xs text-oxblood font-bold uppercase tracking-wider">5 Minutes Walk (approx. 400m)</p>
            <p className="text-xs text-ink-muted leading-relaxed">
              Exit through the Paltan Bazar gate of Guwahati Railway Station, walk along Md. Shah Road towards the hotel. Easy flat walk without needing auto-rickshaw negotiation.
            </p>
          </div>

          {/* ASTC Notice */}
          <div className="bg-white p-6 rounded-xl border border-sand shadow-card space-y-3">
            <div className="p-3 bg-amber-100 text-amber-900 rounded-lg w-fit">
              <Bus className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink">Bus Transit Info</h3>
            <div className="flex items-center gap-1.5 text-xs text-amber-800 font-bold uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>ASTC Terminal Discontinued</span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">
              The old ASTC Paltan Bazar terminal is <strong>no longer functional</strong>. Long-distance and interstate buses to Shillong, Kaziranga & Upper Assam now operate from ISBT Betkuchi & Khanapara.
            </p>
          </div>

          {/* Airport */}
          <div className="bg-white p-6 rounded-xl border border-sand shadow-card space-y-3">
            <div className="p-3 bg-sand text-ink rounded-lg w-fit">
              <Plane className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink">LGBI Airport (GAU)</h3>
            <p className="text-xs text-brass-dark font-bold uppercase tracking-wider">21 km (35–45 Minutes Drive)</p>
            <p className="text-xs text-ink-muted leading-relaxed">
              Direct highway connectivity via GS Road / VIP Road. 24/7 app cabs (Uber/Ola) and prepaid airport taxis drop guests directly at our front entrance.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Google Map with Hotel Pre-Selected */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-sand shadow-card overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-sand flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-oxblood uppercase tracking-wider block">
                Google Maps GPS Navigation
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mt-0.5">
                Hotel Divine View on Map
              </h2>
              <p className="text-xs text-ink-muted mt-1">
                {HOTEL_INFO.fullAddress} • GPS: 26.1824° N, 91.7516° E
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={HOTEL_INFO.googleMapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-oxblood hover:bg-oxblood-dark text-white px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all shadow-subtle cursor-pointer"
              >
                <span>Get Driving Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map iframe with exact location marker */}
          <div className="relative w-full h-[450px] bg-sand-light">
            <iframe
              src="https://maps.google.com/maps?q=Hotel+Divine+View+Md+Shah+Road+Paltan+Bazar+Guwahati&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Divine View Google Map Location"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Nearby Attractions Guide */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Nearby Key Attractions */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-sand shadow-card space-y-6">
            <h3 className="font-serif text-2xl font-bold text-ink">Nearby Landmarks & Attractions</h3>
            <ul className="space-y-4 divide-y divide-sand">
              {HOTEL_INFO.nearbyLandmarks.map((lm, i) => (
                <li key={i} className="pt-3 first:pt-0 space-y-1">
                  <div className="flex justify-between items-center text-sm font-bold text-ink">
                    <span>{lm.name}</span>
                    <span className="text-xs font-semibold text-oxblood">{lm.distance}</span>
                  </div>
                  <p className="text-xs text-ink-muted">{lm.description}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Card */}
          <div className="bg-sand-light p-6 sm:p-8 rounded-xl border border-sand space-y-6">
            <h3 className="font-serif text-2xl font-bold text-ink">Front Desk & Arrival Assistance</h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              If you need assistance with directions while walking from Guwahati Railway Station or navigating from the airport, our reception is available 24 hours.
            </p>

            <div className="space-y-3 text-xs text-ink-muted pt-2 border-t border-sand">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-oxblood" />
                <span>Primary Desk: <strong className="text-ink">{HOTEL_INFO.phonePrimary}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-oxblood" />
                <span>Secondary Desk: <strong className="text-ink">{HOTEL_INFO.phoneSecondary}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-oxblood" />
                <span>Email: <strong className="text-ink">{HOTEL_INFO.email}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-oxblood" />
                <span>Open 24/7 for check-in and luggage storage</span>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/book"
                className="bg-oxblood hover:bg-oxblood-dark text-white font-medium py-3 px-6 rounded-lg text-xs transition-all shadow-subtle inline-flex items-center gap-2"
              >
                <span>Reserve Room Online</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
