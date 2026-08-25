"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Bed, Check, ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { RoomCategory } from "@/lib/hotel-data";
import AmenityPills from "./AmenityPills";

interface RoomCardProps {
  room: RoomCategory;
  featured?: boolean;
}

export default function RoomCard({ room, featured = false }: RoomCardProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const images = room.gallery && room.gallery.length > 0 ? room.gallery : [room.featuredImage];

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIdx(index);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 40) {
      // Swipe left -> next
      setCurrentIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    } else if (diff < -40) {
      // Swipe right -> prev
      setCurrentIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }
    setTouchStart(null);
  };

  return (
    <article className="bg-white rounded-xl border border-sand shadow-card overflow-hidden flex flex-col transition-all hover:shadow-elevated hover:border-sand-border group">
      {/* Real Hotel Photograph Carousel */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-sand-light select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          src={images[currentIdx]}
          alt={`${room.name} photo ${currentIdx + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-all duration-500"
          priority={featured && currentIdx === 0}
        />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 bg-ink/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider z-10 pointer-events-none">
          {room.shortCode} • {room.roomSize}
        </div>

        {/* AC & Photo Count Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10 pointer-events-none">
          {room.isAC && (
            <span className="bg-white/90 backdrop-blur-md text-oxblood text-[10px] font-bold px-2 py-0.5 rounded shadow-subtle">
              AC
            </span>
          )}
          <span className="bg-ink/75 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded">
            {currentIdx + 1}/{images.length}
          </span>
        </div>

        {/* Left / Right Carousel Controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 shadow-subtle z-20 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 shadow-subtle z-20 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-2.5 left-0 right-0 flex items-center justify-center gap-1.5 z-10">
              {images.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={(e) => handleDotClick(e, dotIdx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIdx === dotIdx ? "w-5 bg-white shadow-sm" : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                  aria-label={`View photo ${dotIdx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content Details */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink group-hover:text-oxblood transition-colors">
              {room.name}
            </h3>
            <p className="text-xs text-ink-muted mt-1 line-clamp-2">{room.tagline}</p>
          </div>

          {/* Quick Specifications */}
          <div className="flex flex-wrap items-center gap-4 py-2 border-y border-sand/60 text-xs text-ink-muted">
            <span className="flex items-center gap-1.5 font-medium">
              <Users className="w-3.5 h-3.5 text-brass" />
              Up to {room.maxAdults} Adults
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Bed className="w-3.5 h-3.5 text-brass" />
              {room.bedConfig}
            </span>
          </div>

          {/* Amenities Pills */}
          <div className="pt-1">
            <AmenityPills amenities={room.amenities} limit={4} compact />
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-6 mt-4 border-t border-sand flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-ink-muted font-medium block">
              Direct Tariff
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-oxblood">
                ₹{room.baseRate.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-ink-muted font-medium">/ night</span>
            </div>
            <span className="text-[10px] text-ink-light block">+ 5% GST applicable</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/rooms/${room.slug}`}
              className="text-xs font-semibold text-ink-muted hover:text-oxblood py-2 px-3 transition-colors hidden sm:block"
            >
              Details
            </Link>
            <Link
              href={`/book?roomTypeId=${room.id}`}
              className="bg-oxblood hover:bg-oxblood-dark text-white px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-subtle"
            >
              <span>Book</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
