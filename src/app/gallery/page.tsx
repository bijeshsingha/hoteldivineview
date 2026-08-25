import { Metadata } from "next";
import PhotoGallery from "@/components/PhotoGallery";

export const metadata: Metadata = {
  title: "Property & Room Photo Gallery | Hotel Divine View Guwahati",
  description: "Browse high-resolution photographs of Hotel Divine View, including Deluxe, Executive, and Family rooms, modern en-suite bathrooms, reception lobby, and corridors.",
};

export default function GalleryPage() {
  return (
    <div className="space-y-10 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 text-center mx-auto">
          <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
            Verified Photography
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
            Property & Room Gallery
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Real, unedited photographs of our accommodation, reception, corridors, and en-suite washrooms in Paltan Bazar, Guwahati.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PhotoGallery />
      </div>
    </div>
  );
}
