import { Star, ExternalLink, ShieldCheck, MessageSquareQuote } from "lucide-react";
import { HOTEL_INFO, GOOGLE_GUEST_REVIEWS } from "@/lib/hotel-data";

export default function GoogleReviewsSection({ className = "" }: { className?: string }) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${className}`}>
      {/* Header with Google Rating Badge */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-sand">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-oxblood uppercase tracking-widest">
              Verified Traveler Ratings
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
            What Guests Say on Google
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted max-w-xl">
            Real experiences from travelers, transit passengers, and families staying at Hotel Divine View in Paltan Bazar, Guwahati.
          </p>
        </div>

        {/* Google Score Card */}
        <div className="bg-white border border-sand rounded-xl p-4 shadow-card flex items-center gap-4 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-serif text-3xl font-bold text-ink leading-none">
                {HOTEL_INFO.googleRating}
              </span>
              <div className="flex text-brass">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${s <= 4 ? "fill-brass text-brass" : "fill-sand text-sand-border"}`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-ink-muted">
              <span className="font-bold text-ink">Google Rating</span>
              <span>• {HOTEL_INFO.googleReviewCount} Reviews</span>
            </div>
          </div>

          <a
            href={HOTEL_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-oxblood hover:bg-oxblood-dark text-white px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-subtle cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>View on Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {GOOGLE_GUEST_REVIEWS.map((rev) => (
          <div
            key={rev.id}
            className="bg-white rounded-xl border border-sand p-5 flex flex-col justify-between shadow-subtle hover:shadow-card transition-all"
          >
            <div className="space-y-3">
              {/* Stars & Category Badge */}
              <div className="flex items-center justify-between">
                <div className="flex text-brass">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-brass" />
                  ))}
                </div>
                <span className="text-[10px] font-semibold bg-ivory text-oxblood px-2 py-0.5 rounded border border-sand">
                  {rev.badge}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-xs text-ink leading-relaxed">
                &ldquo;{rev.text}&rdquo;
              </p>
            </div>

            {/* Author Info */}
            <div className="pt-4 mt-4 border-t border-sand/50 flex items-center justify-between text-[11px]">
              <span className="font-bold text-ink">{rev.author}</span>
              <span className="text-brass-dark flex items-center gap-1 font-semibold text-[10px]">
                <ShieldCheck className="w-3.5 h-3.5 text-brass" />
                Verified
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Link */}
      <div className="text-center pt-8">
        <a
          href={HOTEL_INFO.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-oxblood hover:text-oxblood-dark hover:underline"
        >
          <span>Read all traveler reviews and ratings on Google Travel</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
