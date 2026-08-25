"use client";

import {
  Wind,
  Flame,
  Bath,
  Wifi,
  Tv,
  UtensilsCrossed,
  PhoneCall,
  Sparkles,
  Bed,
  Refrigerator,
  Briefcase,
  Newspaper,
  Users,
  BedDouble,
  Shirt,
  Check,
} from "lucide-react";

const ICON_MAP: Record<string, any> = {
  Wind,
  Flame,
  Bath,
  Wifi,
  Tv,
  UtensilsCrossed,
  PhoneCall,
  Sparkles,
  Bed,
  Refrigerator,
  Briefcase,
  Newspaper,
  Users,
  BedDouble,
  Shirt,
  Check,
};

interface AmenityPillsProps {
  amenities: { name: string; iconName: string }[];
  limit?: number;
  compact?: boolean;
}

export default function AmenityPills({ amenities, limit, compact = false }: AmenityPillsProps) {
  const displayList = limit ? amenities.slice(0, limit) : amenities;

  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "text-xs" : "text-xs sm:text-sm"}`}>
      {displayList.map((a, i) => {
        const IconComponent = ICON_MAP[a.iconName] || Check;
        return (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 bg-ivory border border-sand px-2.5 py-1 rounded-md text-ink-muted font-medium"
          >
            <IconComponent className="w-3.5 h-3.5 text-oxblood shrink-0" />
            <span>{a.name}</span>
          </span>
        );
      })}
    </div>
  );
}
