"use client";

import { useState } from "react";
import { RESTAURANT_MENU, MenuItem, HOTEL_INFO } from "@/lib/hotel-data";
import { Utensils, Clock, Phone, Sparkles, Coffee, ShieldCheck } from "lucide-react";

export default function DiningPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [filterVegOnly, setFilterVegOnly] = useState<boolean>(false);

  const categories = [
    "All",
    "Biryani & Rice",
    "Complete Thalis",
    "Chicken & Mutton",
    "Seafood & Eggs",
    "Vegetarian Specialties",
    "Breakfast & Snacks",
    "Breads & Beverages",
  ];

  const filteredItems = RESTAURANT_MENU.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesVeg = filterVegOnly ? item.isVeg : true;
    return matchesCategory && matchesVeg;
  });

  return (
    <div className="space-y-12 py-8 sm:py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
            Dining & Room Service
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
            Restaurant & In-Room Menu
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            Freshly prepared Indian, Assamese, Chinese, and Tandoori specialties made to order in our hygienic hotel kitchen and delivered promptly to your room.
          </p>
        </div>

        {/* Info badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
          <div className="bg-white p-4 rounded-xl border border-sand flex items-center gap-3">
            <Clock className="w-5 h-5 text-oxblood" />
            <div>
              <h4 className="text-xs font-bold text-ink">Room Service Hours</h4>
              <p className="text-xs text-ink-muted">7:00 AM – 11:00 PM Daily</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-sand flex items-center gap-3">
            <Coffee className="w-5 h-5 text-oxblood" />
            <div>
              <h4 className="text-xs font-bold text-ink">Breakfast Timings</h4>
              <p className="text-xs text-ink-muted">7:30 AM – 10:30 AM</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-sand flex items-center gap-3">
            <Phone className="w-5 h-5 text-oxblood" />
            <div>
              <h4 className="text-xs font-bold text-ink">Direct Kitchen Order</h4>
              <p className="text-xs text-ink-muted">Dial Extension 9 / Reception</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl border border-sand shadow-subtle">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-oxblood text-white shadow-subtle"
                    : "bg-ivory border border-sand text-ink hover:border-oxblood hover:text-oxblood"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Veg Only Toggle */}
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-ink shrink-0">
            <input
              type="checkbox"
              checked={filterVegOnly}
              onChange={(e) => setFilterVegOnly(e.target.checked)}
              className="rounded border-sand text-oxblood focus:ring-oxblood w-4 h-4"
            />
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
              Pure Veg Items Only
            </span>
          </label>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-xl border border-sand shadow-card flex flex-col justify-between space-y-3 hover:border-sand-border transition-all"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* Veg / Non-Veg Indicator Icon */}
                    <span
                      className={`w-4 h-4 border flex items-center justify-center rounded-sm shrink-0 ${
                        item.isVeg ? "border-emerald-600" : "border-rose-600"
                      }`}
                      title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.isVeg ? "bg-emerald-600" : "bg-rose-600"
                        }`}
                      />
                    </span>
                    <h3 className="font-serif text-base font-bold text-ink">{item.name}</h3>
                  </div>

                  {item.isPopular && (
                    <span className="inline-flex items-center gap-1 bg-brass/15 text-brass-dark text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shrink-0">
                      <Sparkles className="w-3 h-3" />
                      Popular
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="text-xs text-ink-muted leading-relaxed pl-6">{item.description}</p>
                )}
              </div>

              <div className="pt-3 border-t border-sand/50 flex items-center justify-between pl-6">
                <span className="text-[11px] uppercase font-medium text-ink-light">{item.category}</span>
                <span className="font-serif text-lg font-bold text-oxblood">₹{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
