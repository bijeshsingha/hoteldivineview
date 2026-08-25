import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ROOM_CATEGORIES, RoomCategory, HOTEL_INFO } from "@/lib/hotel-data";
import AmenityPills from "@/components/AmenityPills";
import { Users, Bed, CheckCircle2, ShieldCheck, ArrowRight, Phone, Calendar, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ROOM_CATEGORIES.map((room) => ({
    slug: room.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = ROOM_CATEGORIES.find((r) => r.slug === slug);
  if (!room) return { title: "Room Not Found" };

  return {
    title: `${room.name} | Hotel Divine View Guwahati`,
    description: `${room.name} starting at ₹${room.baseRate}/night at Hotel Divine View in Paltan Bazar, Guwahati. ${room.tagline}`,
  };
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params;
  const room = ROOM_CATEGORIES.find((r) => r.slug === slug);

  if (!room) {
    notFound();
  }

  return (
    <div className="space-y-12 py-8 sm:py-12">
      {/* Breadcrumb & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/rooms"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-oxblood transition-colors mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all rooms & suites</span>
        </Link>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-sand pb-6">
          <div>
            <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
              {room.shortCode} • {room.roomSize}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink mt-1">
              {room.name}
            </h1>
            <p className="text-sm text-ink-muted mt-2 max-w-2xl">{room.tagline}</p>
          </div>
          <div className="flex items-baseline gap-2 bg-white px-5 py-3 rounded-xl border border-sand shadow-subtle">
            <span className="text-xs uppercase font-medium text-ink-muted">From</span>
            <span className="font-serif text-3xl font-bold text-oxblood">
              ₹{room.baseRate.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-ink-muted">/ night + 5% GST</span>
          </div>
        </div>
      </div>

      {/* High-Resolution Photo Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Main Large Photo */}
          <div className="md:col-span-2 relative aspect-[16/10] rounded-xl overflow-hidden bg-sand-light border border-sand shadow-card">
            <Image
              src={room.gallery[0]}
              alt={room.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          {/* 2 Supporting Photos */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
            {room.gallery.slice(1, 3).map((img, i) => (
              <div key={i} className="relative aspect-[16/10] rounded-xl overflow-hidden bg-sand-light border border-sand shadow-subtle">
                <Image
                  src={img}
                  alt={`${room.name} photo ${i + 2}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content & Sticky Booking Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Details, Highlights, Amenities, Policies */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-ink">Room Overview</h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {room.description}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-white p-3.5 rounded-lg border border-sand">
                  <span className="text-xs text-ink-muted block">Maximum Guests</span>
                  <span className="text-sm font-semibold text-ink flex items-center gap-1.5 mt-0.5">
                    <Users className="w-4 h-4 text-brass" />
                    Up to {room.maxAdults} Adults
                  </span>
                </div>
                <div className="bg-white p-3.5 rounded-lg border border-sand">
                  <span className="text-xs text-ink-muted block">Bed Configuration</span>
                  <span className="text-sm font-semibold text-ink flex items-center gap-1.5 mt-0.5">
                    <Bed className="w-4 h-4 text-brass" />
                    {room.bedConfig}
                  </span>
                </div>
                <div className="bg-white p-3.5 rounded-lg border border-sand">
                  <span className="text-xs text-ink-muted block">Floor Area</span>
                  <span className="text-sm font-semibold text-ink block mt-0.5">
                    {room.roomSize}
                  </span>
                </div>
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-ink">Included Amenities</h2>
              <AmenityPills amenities={room.amenities} />
            </div>

            {/* Category Highlights */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-ink">Stay Highlights</h2>
              <ul className="space-y-2.5">
                {room.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckCircle2 className="w-4 h-4 text-oxblood shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies */}
            <div className="space-y-4 bg-sand-light p-6 rounded-xl border border-sand">
              <h3 className="font-serif text-xl font-bold text-ink">Room Policies & Occupancy</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-ink-muted">
                {room.policies.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-oxblood font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2">
                  <span className="text-oxblood font-bold">•</span>
                  <span>Check-in / Check-out standard time is 12:00 PM. 24/7 Front desk available.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Sticky Booking Widget Card */}
          <div>
            <div className="sticky top-24 bg-white rounded-xl border border-sand shadow-card p-6 space-y-6">
              <div className="border-b border-sand pb-4">
                <span className="text-xs uppercase font-medium text-ink-muted">Direct Booking Tariff</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-serif text-3xl font-bold text-oxblood">
                    ₹{room.baseRate.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-ink-muted">/ night</span>
                </div>
                <span className="text-[11px] text-ink-light block mt-0.5">5% GST included at checkout</span>
              </div>

              <div className="space-y-3 text-xs text-ink-muted">
                <div className="flex justify-between py-1.5 border-b border-sand/50">
                  <span>Standard Occupancy</span>
                  <span className="font-semibold text-ink">{room.maxAdults} Adults</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-sand/50">
                  <span>Extra Bed</span>
                  <span className="font-semibold text-ink">₹{room.extraBedRate} / night</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-sand/50">
                  <span>Meal Plans Available</span>
                  <span className="font-semibold text-ink">CP (Breakfast) / MAP / AP</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span>Instant PMS Sync</span>
                  <span className="font-semibold text-oxblood">Guaranteed Room Hold</span>
                </div>
              </div>

              <Link
                href={`/book?roomTypeId=${room.id}`}
                className="w-full bg-oxblood hover:bg-oxblood-dark text-white font-semibold py-3 px-4 rounded-lg text-sm transition-all shadow-subtle flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve {room.name}</span>
              </Link>

              <a
                href={`tel:${HOTEL_INFO.phonePrimary}`}
                className="w-full border border-sand hover:border-oxblood text-ink hover:text-oxblood py-2.5 px-4 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Front Desk to Enquire</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
