"use client";

import { useState, useCallback } from "react";
import { DocumentSnapshot } from "firebase/firestore";
import { getListings, generateSeedListings, type ListingFilters } from "@/lib/listing.service";
import { USE_MOCK_DATA } from "@/config/app";
import type { Listing } from "@/types";

const USE_SEED_DATA = USE_MOCK_DATA;

export function useListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<ListingFilters>({});
  const [lastDoc, setLastDoc] = useState<DocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchListings = useCallback(async (newFilters?: ListingFilters, append = false) => {
    setLoading(true);
    const activeFilters = newFilters ?? filters;

    try {
      if (USE_SEED_DATA) {
        // Use seed data until scraping pipeline exists
        let seed = generateSeedListings();

        // Apply filters client-side
        if (activeFilters.city) seed = seed.filter((l) => l.city === activeFilters.city);
        if (activeFilters.district) seed = seed.filter((l) => l.district.toLowerCase().includes(activeFilters.district!.toLowerCase()));
        if (activeFilters.rentMin) seed = seed.filter((l) => l.rent_warm >= activeFilters.rentMin!);
        if (activeFilters.rentMax) seed = seed.filter((l) => l.rent_warm <= activeFilters.rentMax!);
        if (activeFilters.roomsMin) seed = seed.filter((l) => l.rooms >= activeFilters.roomsMin!);
        if (activeFilters.sqmMin) seed = seed.filter((l) => l.sqm >= activeFilters.sqmMin!);
        if (activeFilters.listingType) seed = seed.filter((l) => l.listing_type === activeFilters.listingType);
        if (activeFilters.maxScamScore !== undefined) seed = seed.filter((l) => l.scam_score <= activeFilters.maxScamScore!);
        if (activeFilters.searchQuery) {
          const q = activeFilters.searchQuery.toLowerCase();
          seed = seed.filter((l) =>
            l.title.toLowerCase().includes(q) ||
            l.description_raw.toLowerCase().includes(q) ||
            l.district.toLowerCase().includes(q)
          );
        }

        setListings(seed);
        setHasMore(false);
      } else {
        const result = await getListings(activeFilters, append ? lastDoc ?? undefined : undefined);
        setListings(append ? [...listings, ...result.listings] : result.listings);
        setLastDoc(result.lastDoc);
        setHasMore(result.hasMore);
      }
    } catch (err) {
      console.error("Failed to fetch listings:", err);
    } finally {
      setLoading(false);
    }
  }, [filters, lastDoc, listings]);

  const updateFilters = useCallback((newFilters: ListingFilters) => {
    setFilters(newFilters);
    setLastDoc(null);
    fetchListings(newFilters, false);
  }, [fetchListings]);

  const loadMore = useCallback(() => {
    if (hasMore && !loading) {
      fetchListings(filters, true);
    }
  }, [hasMore, loading, fetchListings, filters]);

  return { listings, loading, filters, hasMore, fetchListings, updateFilters, loadMore };
}
