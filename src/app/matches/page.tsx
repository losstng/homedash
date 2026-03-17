"use client";

import { useState } from "react";
import MatchCard from "@/components/matches/MatchCard";
import { generateMockMatches } from "@/lib/match.service";
import type { MatchAction } from "@/types";
import PageHeader from "@/components/ui/PageHeader";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";

type FilterValue = "all" | "new" | "saved" | "dismissed" | "applied";
type SortValue = "score" | "newest" | "rent_low" | "rent_high";

const filterOptions: { label: string; value: FilterValue }[] = [
  { label: "All", value: "all" },
  { label: "New", value: "new" },
  { label: "Saved", value: "saved" },
  { label: "Applied", value: "applied" },
  { label: "Dismissed", value: "dismissed" },
];

const sortOptions: { label: string; value: SortValue }[] = [
  { label: "Best Match", value: "score" },
  { label: "Newest", value: "newest" },
  { label: "Rent: Low → High", value: "rent_low" },
  { label: "Rent: High → Low", value: "rent_high" },
];

export default function MatchesPage() {
  const [matches, setMatches] = useState(generateMockMatches());
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [sortBy, setSortBy] = useState<SortValue>("score");

  const handleAction = (matchId: string, action: MatchAction) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, user_action: action } : m))
    );
  };

  // Filter
  const filtered = matches.filter((m) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "new") return m.user_action === null;
    return m.user_action === activeFilter;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "score":
        return b.relevance_score - a.relevance_score;
      case "newest":
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      case "rent_low":
        return a.listing_rent_warm - b.listing_rent_warm;
      case "rent_high":
        return b.listing_rent_warm - a.listing_rent_warm;
      default:
        return 0;
    }
  });

  const counts = {
    all: matches.length,
    new: matches.filter((m) => m.user_action === null).length,
    saved: matches.filter((m) => m.user_action === "saved").length,
    applied: matches.filter((m) => m.user_action === "applied").length,
    dismissed: matches.filter((m) => m.user_action === "dismissed").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Your Matches"
        subtitle="Listings matched to your preferences, ranked by relevance"
        action={
          <div className="text-right">
            <p className="text-2xl font-bold text-primary-900">{counts.new}</p>
            <p className="text-xs text-gray-500">New matches</p>
          </div>
        }
      />

      {/* Summary cards */}
      <div data-demo="match-summary" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Matches", count: counts.all, color: "text-primary-900" },
          { label: "Saved", count: counts.saved, color: "text-accent-500" },
          { label: "Applied", count: counts.applied, color: "text-success" },
          { label: "Dismissed", count: counts.dismissed, color: "text-gray-500" },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-card shadow-card p-3 text-center hover:shadow-card-hover transition-shadow duration-200">
            <p className={`text-xl font-bold ${item.color}`}>{item.count}</p>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Controls row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-1 bg-white rounded-lg p-1 shadow-card flex-1">
          {filterOptions.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFilter === filter.value
                  ? "bg-primary-100 text-primary-900"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              {filter.label}
              <span className="ml-1.5 text-xs opacity-60">{counts[filter.value]}</span>
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortValue)}
          className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 shadow-card focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Match list */}
      {sorted.length === 0 ? (
        <div className="bg-white rounded-card shadow-card p-12 text-center">
          <p className="text-lg text-gray-400">
            {activeFilter === "all"
              ? "No matches yet"
              : activeFilter === "new"
              ? "No new matches"
              : activeFilter === "saved"
              ? "No saved matches yet"
              : activeFilter === "dismissed"
              ? "No dismissed matches"
              : activeFilter === "applied"
              ? "No applied matches"
              : `No ${activeFilter} matches`}
          </p>
          <p className="text-sm text-gray-400 mt-1">
            {activeFilter === "all"
              ? "Complete your profile to improve match quality"
              : "Try a different filter"}
          </p>
        </div>
      ) : (
        <AnimatedList data-demo="match-cards">
          {sorted.map((match) => (
            <AnimatedItem key={match.id}>
              <MatchCard
                id={match.id}
                listingId={match.listingId}
                listing_title={match.listing_title}
                listing_rent_warm={match.listing_rent_warm}
                listing_district={match.listing_district}
                listing_city={match.listing_city}
                listing_sqm={match.listing_sqm}
                listing_rooms={match.listing_rooms}
                listing_type={match.listing_type}
                relevance_score={match.relevance_score}
                match_reason_tags={match.match_reason_tags}
                user_action={match.user_action}
                created_at={match.created_at}
                onAction={handleAction}
              />
            </AnimatedItem>
          ))}
        </AnimatedList>
      )}
    </div>
  );
}
