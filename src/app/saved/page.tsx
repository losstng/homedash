"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ScamBadge from "@/components/listings/ScamBadge";
import MatchIndicator from "@/components/listings/MatchIndicator";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { generateMockMatches } from "@/lib/match.service";
import { formatShortDate } from "@/lib/date";
import PageHeader from "@/components/ui/PageHeader";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";

interface SavedListing {
  id: string;
  listingId: string;
  listing_title: string;
  listing_rent_warm: number;
  listing_district: string;
  listing_city: string;
  listing_sqm: number;
  listing_rooms: number;
  relevance_score: number;
  scam_score: number;
  saved_at: Date;
  notes: string;
}

// Derive saved listings from matches with user_action === "saved"
function generateSavedListings(): SavedListing[] {
  const savedMatches = generateMockMatches().filter((m) => m.user_action === "saved");

  const additional: SavedListing[] = [
    {
      id: "saved-1",
      listingId: "seed-6",
      listing_title: "Bright Corner Flat near U-Bahn",
      listing_rent_warm: 780,
      listing_district: "Wedding",
      listing_city: "Berlin",
      listing_sqm: 42,
      listing_rooms: 1.5,
      relevance_score: 0.68,
      scam_score: 0.12,
      saved_at: new Date("2026-02-13"),
      notes: "Good location, check transport links",
    },
    {
      id: "saved-2",
      listingId: "seed-9",
      listing_title: "Loft-style in Ottensen",
      listing_rent_warm: 1050,
      listing_district: "Ottensen",
      listing_city: "Hamburg",
      listing_sqm: 58,
      listing_rooms: 2,
      relevance_score: 0.71,
      scam_score: 0.08,
      saved_at: new Date("2026-02-12"),
      notes: "",
    },
    {
      id: "saved-3",
      listingId: "seed-11",
      listing_title: "Cozy Studio near Englischer Garten",
      listing_rent_warm: 920,
      listing_district: "Schwabing-West",
      listing_city: "Munich",
      listing_sqm: 30,
      listing_rooms: 1,
      relevance_score: 0.59,
      scam_score: 0.05,
      saved_at: new Date("2026-02-11"),
      notes: "Backup option — smaller than ideal",
    },
  ];

  return [
    ...savedMatches.map((m) => ({
      id: `saved-match-${m.id}`,
      listingId: m.listingId,
      listing_title: m.listing_title,
      listing_rent_warm: m.listing_rent_warm,
      listing_district: m.listing_district,
      listing_city: m.listing_city,
      listing_sqm: m.listing_sqm,
      listing_rooms: m.listing_rooms,
      relevance_score: m.relevance_score,
      scam_score: 0.1,
      saved_at: m.created_at,
      notes: "",
    })),
    ...additional,
  ];
}

export default function SavedPage() {
  const [listings, setListings] = useState(generateSavedListings());
  const [sortBy, setSortBy] = useState<"newest" | "score" | "rent">("newest");
  const [showRemoveDialog, setShowRemoveDialog] = useState(false);
  const [listingToRemove, setListingToRemove] = useState<string | null>(null);

  const sorted = [...listings].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.saved_at).getTime() - new Date(a.saved_at).getTime();
      case "score":
        return b.relevance_score - a.relevance_score;
      case "rent":
        return a.listing_rent_warm - b.listing_rent_warm;
      default:
        return 0;
    }
  });

  const handleRemove = (id: string) => {
    setListingToRemove(id);
    setShowRemoveDialog(true);
  };

  const confirmRemove = () => {
    if (listingToRemove) {
      setListings((prev) => prev.filter((l) => l.id !== listingToRemove));
      setShowRemoveDialog(false);
      setListingToRemove(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Saved Listings"
        subtitle="Your bookmarked listings for quick access"
        action={
          <div className="text-right">
            <p className="text-2xl font-bold text-primary-900">{listings.length}</p>
            <p className="text-xs text-gray-500">Saved</p>
          </div>
        }
      />

      {/* Sort controls */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">Sort by:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "newest" | "score" | "rent")}
          className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 shadow-card focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="newest">Recently Saved</option>
          <option value="score">Best Match</option>
          <option value="rent">Lowest Rent</option>
        </select>
      </div>

      {/* Saved list */}
      {sorted.length === 0 ? (
        <Card className="p-12">
          <EmptyState
            icon="bookmark"
            title="No saved listings"
            description="Save listings from search or matches to see them here"
            action={{ label: "Browse Listings", href: "/listings" }}
          />
        </Card>
      ) : (
        <AnimatedList>
          {sorted.map((listing) => (
            <AnimatedItem key={listing.id}>
              <Card className="hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                {/* Match score */}
                <div className="flex-shrink-0">
                  <MatchIndicator score={listing.relevance_score} size={48} />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={`/listings/${listing.listingId}`}
                        className="font-semibold text-primary-900 text-sm hover:text-primary-500 transition-colors"
                      >
                        {listing.listing_title}
                      </Link>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {listing.listing_district}, {listing.listing_city} &middot; {listing.listing_sqm} m² &middot; {listing.listing_rooms} rm
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <ScamBadge score={listing.scam_score} />
                      <span className="text-lg font-bold text-primary-900">€{listing.listing_rent_warm}</span>
                    </div>
                  </div>

                  {listing.notes && (
                    <p className="text-xs text-gray-400 italic mt-1.5">{listing.notes}</p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/listings/${listing.listingId}`}
                        className="text-xs font-medium text-primary-500 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
                      >
                        View Listing
                      </Link>
                      <Link
                        href={`/applications/generate?listing=${listing.listingId}`}
                        className="text-xs font-medium text-success hover:text-success/80 px-2 py-1 rounded hover:bg-success/5 transition-colors"
                      >
                        Generate Application
                      </Link>
                      <button
                        onClick={() => handleRemove(listing.id)}
                        className="text-xs font-medium text-gray-400 hover:text-danger px-2 py-1 rounded hover:bg-danger/5 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                    <span className="text-xs text-gray-400">
                      Saved {formatShortDate(listing.saved_at)}
                    </span>
                  </div>
                </div>
              </div>
              </Card>
            </AnimatedItem>
          ))}
        </AnimatedList>
      )}

      {/* Remove Listing Confirmation */}
      <ConfirmDialog
        isOpen={showRemoveDialog}
        onClose={() => {
          setShowRemoveDialog(false);
          setListingToRemove(null);
        }}
        onConfirm={confirmRemove}
        title="Remove saved listing?"
        message="This listing will be removed from your saved list."
        confirmLabel="Remove"
        cancelLabel="Cancel"
        variant="warning"
      />
    </div>
  );
}
