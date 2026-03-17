"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Listing } from "@/types";

interface ListingSelectorProps {
  listings: Listing[];
  selected: string[];
  onSelectionChange: (ids: string[]) => void;
  maxSelections: number;
  applicationsRemaining: number;
}

export default function ListingSelector({
  listings,
  selected,
  onSelectionChange,
  maxSelections,
  applicationsRemaining,
}: ListingSelectorProps) {
  const [search, setSearch] = useState("");

  const filtered = listings.filter(
    (l) =>
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.district.toLowerCase().includes(search.toLowerCase()) ||
      l.city.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onSelectionChange(selected.filter((s) => s !== id));
    } else if (selected.length < maxSelections && selected.length < applicationsRemaining) {
      onSelectionChange([...selected, id]);
    }
  };

  const atLimit = selected.length >= maxSelections || selected.length >= applicationsRemaining;

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search listings by title, district, or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Selection counter */}
      <div className="flex items-center justify-between text-sm">
        <p className="text-gray-500">
          <span className="font-semibold text-primary-900">{selected.length}</span> of{" "}
          <span className="font-semibold text-primary-900">{Math.min(maxSelections, applicationsRemaining)}</span> selected
        </p>
        {selected.length > 0 && (
          <button
            onClick={() => onSelectionChange([])}
            className="text-xs text-accent-500 hover:text-accent-500/80 font-medium transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Listing grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
        {filtered.map((listing) => {
          const isSelected = selected.includes(listing.id);
          const isDisabled = !isSelected && atLimit;

          return (
            <button
              key={listing.id}
              onClick={() => !isDisabled && toggle(listing.id)}
              disabled={isDisabled}
              className={cn(
                "relative text-left p-4 rounded-card border-2 transition-all duration-150",
                isSelected
                  ? "border-accent-500 bg-accent-500/5 shadow-sm"
                  : isDisabled
                    ? "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed"
                    : "border-gray-200 hover:border-primary-300 hover:shadow-card"
              )}
            >
              {/* Checkbox indicator */}
              <div
                className={cn(
                  "absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                  isSelected ? "bg-accent-500 border-accent-500" : "border-gray-300"
                )}
              >
                {isSelected && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>

              {/* Listing info */}
              <p className="text-sm font-semibold text-primary-900 pr-6">{listing.title}</p>
              <p className="text-xs text-gray-500 mt-1">
                {listing.district}, {listing.city.charAt(0).toUpperCase() + listing.city.slice(1)}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-sm font-bold text-primary-900">€{listing.rent_warm}</span>
                <span className="text-xs text-gray-400">{listing.sqm} m² · {listing.rooms} room{listing.rooms !== 1 ? "s" : ""}</span>
              </div>
              {listing.scam_score > 0.3 && (
                <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-warning/10 text-warning">
                  {(listing.scam_score * 100).toFixed(0)}% risk
                </span>
              )}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm">
          No listings match your search
        </div>
      )}
    </div>
  );
}
