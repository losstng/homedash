"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { CITIES_WITH_ALL, LISTING_TYPES_WITH_ALL } from "@/config/geography";
import type { City, ListingType } from "@/types";
import type { ListingFilters as Filters } from "@/lib/listing.service";

interface ListingFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const CITIES = CITIES_WITH_ALL;
const LISTING_TYPES = LISTING_TYPES_WITH_ALL;

export default function ListingFilters({ filters, onChange }: ListingFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const update = (partial: Partial<Filters>) => {
    onChange({ ...filters, ...partial });
  };

  const activeCount = [
    filters.city,
    filters.district,
    filters.rentMin,
    filters.rentMax,
    filters.roomsMin,
    filters.sqmMin,
    filters.listingType,
    filters.maxScamScore !== undefined ? true : undefined,
  ].filter(Boolean).length;

  return (
    <div className="bg-white rounded-card shadow-card p-4">
      {/* Primary row */}
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-0 min-w-[120px]">
          <label className="block text-xs font-medium text-gray-500 mb-1">City</label>
          <select
            value={filters.city || ""}
            onChange={(e) => update({ city: (e.target.value || undefined) as City | undefined, district: undefined })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {CITIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-w-0 min-w-[120px]">
          <label className="block text-xs font-medium text-gray-500 mb-1">Type</label>
          <select
            value={filters.listingType || ""}
            onChange={(e) => update({ listingType: (e.target.value || undefined) as ListingType | undefined })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {LISTING_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-w-0 min-w-[120px]">
          <label className="block text-xs font-medium text-gray-500 mb-1">Trust Filter</label>
          <select
            value={filters.maxScamScore !== undefined ? filters.maxScamScore.toString() : ""}
            onChange={(e) => update({ maxScamScore: e.target.value ? parseFloat(e.target.value) : undefined })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All listings</option>
            <option value="0.2">Safe only</option>
            <option value="0.5">Safe + Caution</option>
          </select>
        </div>

        <div className="flex-1 min-w-0 min-w-[100px]">
          <Input
            label="Max Rent (€)"
            id="rentMax"
            type="number"
            placeholder="1200"
            value={filters.rentMax?.toString() || ""}
            onChange={(e) => update({ rentMax: parseInt(e.target.value) || undefined })}
          />
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="text-primary-500"
        >
          {expanded ? "Less filters" : "More filters"}
          {activeCount > 0 && (
            <span className="ml-1 bg-primary-500 text-white rounded-full w-5 h-5 inline-flex items-center justify-center text-xs">
              {activeCount}
            </span>
          )}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange({})}
          className="text-gray-400"
        >
          Clear
        </Button>
      </div>

      {/* Expanded row */}
      {expanded && (
        <div className="flex flex-wrap items-end gap-3 mt-3 pt-3 border-t border-gray-100">
          <div className="flex-1 min-w-0 min-w-[100px]">
            <Input
              label="Min Rent (€)"
              id="rentMin"
              type="number"
              placeholder="400"
              value={filters.rentMin?.toString() || ""}
              onChange={(e) => update({ rentMin: parseInt(e.target.value) || undefined })}
            />
          </div>
          <div className="flex-1 min-w-0 min-w-[100px]">
            <Input
              label="Min Rooms"
              id="roomsMin"
              type="number"
              placeholder="2"
              value={filters.roomsMin?.toString() || ""}
              onChange={(e) => update({ roomsMin: parseFloat(e.target.value) || undefined })}
            />
          </div>
          <div className="flex-1 min-w-0 min-w-[100px]">
            <Input
              label="Min m²"
              id="sqmMin"
              type="number"
              placeholder="30"
              value={filters.sqmMin?.toString() || ""}
              onChange={(e) => update({ sqmMin: parseFloat(e.target.value) || undefined })}
            />
          </div>
          {filters.city && (
            <div className="flex-1 min-w-0 min-w-[120px]">
              <label className="block text-xs font-medium text-gray-500 mb-1">District</label>
              <input
                type="text"
                placeholder="e.g. Kreuzberg"
                value={filters.district || ""}
                onChange={(e) => update({ district: e.target.value || undefined })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
