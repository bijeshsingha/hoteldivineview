import Image from "next/image";

interface BrandLogoProps {
  variant?: "header" | "footer" | "voucher" | "emblem";
  className?: string;
}

export default function BrandLogo({ variant = "header", className = "" }: BrandLogoProps) {
  if (variant === "emblem") {
    return (
      <div className={`relative h-10 sm:h-11 aspect-[1024/689] shrink-0 ${className}`}>
        <Image
          src="/images/hdv-emblem.png"
          alt="Hotel Divine View Emblem"
          fill
          className="object-contain"
          priority
        />
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        {/* Original HDV Emblem Badge */}
        <div className="relative h-12 w-16 shrink-0 rounded overflow-hidden shadow-sm">
          <Image
            src="/images/hdv-emblem-blue.png"
            alt="Hotel Divine View Emblem"
            fill
            className="object-contain"
          />
        </div>
        <div className="h-10 w-px bg-sand/30 shrink-0" />
        <div className="flex flex-col justify-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-sand-light leading-tight">
            HOTEL
          </span>
          <span className="font-serif text-2xl font-bold tracking-tight text-white leading-tight mt-0.5">
            DIVINE VIEW
          </span>
          <span className="font-serif italic text-xs text-brass tracking-normal leading-tight mt-0.5">
            Your Stay in North east
          </span>
        </div>
      </div>
    );
  }

  if (variant === "voucher") {
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        <div className="relative h-12 w-16 shrink-0">
          <Image
            src="/images/hdv-emblem.png"
            alt="Hotel Divine View Official Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="h-10 w-px bg-oxblood/30 shrink-0" />
        <div className="flex flex-col justify-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-oxblood leading-none">
            HOTEL
          </span>
          <span className="font-serif text-2xl font-bold tracking-tight text-ink leading-tight">
            DIVINE VIEW
          </span>
          <span className="font-serif italic text-xs text-brass-dark leading-none">
            Your Stay in North east
          </span>
        </div>
      </div>
    );
  }

  // Default "header" variant for Navbar
  return (
    <div className={`flex items-center gap-2.5 sm:gap-4 ${className}`}>
      {/* Pristine Original HDV Emblem from Hotel */}
      <div className="relative h-12 sm:h-14 w-16 sm:w-18 shrink-0 rounded overflow-hidden shadow-subtle">
        <Image
          src="/images/hdv-emblem-blue.png"
          alt="Hotel Divine View Official Logo"
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Vertical divider matching original banner style */}
      <div className="h-9 sm:h-11 w-px bg-sand-border shrink-0" />

      {/* Brand Typography */}
      <div className="flex flex-col justify-center select-none">
        <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-oxblood leading-none">
          HOTEL
        </span>
        <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-ink leading-tight mt-0.5">
          DIVINE VIEW
        </span>
        <span className="font-serif italic text-[10px] sm:text-xs text-brass-dark tracking-normal leading-none">
          Your Stay in North east
        </span>
      </div>
    </div>
  );
}
