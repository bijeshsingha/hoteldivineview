"use client";

import { useState } from "react";
import Image from "next/image";
import { GALLERY_PHOTOS, GalleryPhoto } from "@/lib/hotel-data";
import { X, ZoomIn } from "lucide-react";

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const categories = ["All", "Rooms", "Bathrooms", "Lobby", "Exterior"];

  const filteredPhotos =
    activeCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-oxblood text-white shadow-subtle"
                : "bg-white border border-sand text-ink hover:border-oxblood hover:text-oxblood"
            }`}
          >
            {cat} {cat === "All" ? `(${GALLERY_PHOTOS.length})` : `(${GALLERY_PHOTOS.filter((p) => p.category === cat).length})`}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, i) => (
          <div
            key={i}
            onClick={() => setSelectedPhoto(photo)}
            className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-sand-light border border-sand cursor-pointer shadow-subtle hover:shadow-card transition-all"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white">
              <div className="flex justify-end">
                <span className="p-1.5 rounded-full bg-white/20 backdrop-blur-md">
                  <ZoomIn className="w-4 h-4 text-white" />
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-brass block">
                  {photo.category}
                </span>
                <p className="text-sm font-medium">{photo.caption}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-xl overflow-hidden shadow-elevated flex flex-col"
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-sand-light">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="p-4 bg-white border-t border-sand flex justify-between items-center">
              <div>
                <span className="text-xs uppercase font-semibold text-brass">{selectedPhoto.category}</span>
                <h4 className="text-base font-serif font-bold text-ink">{selectedPhoto.caption}</h4>
              </div>
              <span className="text-xs text-ink-muted">Hotel Divine View, Guwahati</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
