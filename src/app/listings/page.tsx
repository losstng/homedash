"use client";

import { useEffect, useState } from "react";
import { useListings } from "@/hooks/useListings";
import ListingCard from "@/components/listings/ListingCard";
import ListingFilters from "@/components/listings/ListingFilters";
import SearchBar from "@/components/listings/SearchBar";
import MapView from "@/components/listings/MapView";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import FadeIn from "@/components/motion/FadeIn";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";

// Deterministic mock match score from listing ID (consistent across renders)
function mockMatchScore(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0;
  }
  return 0.45 + (Math.abs(hash) % 50) / 100; // Range: 0.45-0.95
}

export default function ListingsPage() {
  const { listings, loading, filters, hasMore, fetchListings, updateFilters, loadMore } = useListings();
  const [view, setView] = useState<"grid" | "map">("grid");

  useEffect(() => {
    fetchListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (query: string) => {
    updateFilters({ ...filters, searchQuery: query });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <PageHeader title="Listings" subtitle="Browse verified rental properties across Germany" />
        <div data-demo="map-toggle" className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setView("grid")}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              view === "grid" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500"
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setView("map")}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              view === "map" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500"
            }`}
          >
            Map
          </button>
        </div>
      </div>

      <FadeIn>
        <SearchBar onSearch={handleSearch} />
      </FadeIn>
      <FadeIn delay={0.1}>
        <div data-demo="listing-filters">
          <ListingFilters filters={filters} onChange={updateFilters} />
        </div>
      </FadeIn>

      {/* Results count */}
      <p className="text-sm text-gray-500">
        {loading ? "Searching..." : `${listings.length} listing${listings.length !== 1 ? "s" : ""} found`}
      </p>

      {view === "grid" ? (
        <>
          {loading && listings.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-card shadow-card p-4 animate-pulse">
                  <div className="bg-gray-200 rounded-lg h-40 mb-3" />
                  <div className="bg-gray-200 rounded h-4 w-3/4 mb-2" />
                  <div className="bg-gray-200 rounded h-3 w-1/2 mb-3" />
                  <div className="bg-gray-200 rounded h-4 w-1/3" />
                </div>
              ))}
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg">No listings match your filters</p>
              <p className="text-sm mt-1">Try adjusting your search criteria</p>
            </div>
          ) : (
            <AnimatedList>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {listings.map((listing) => (
                  <AnimatedItem key={listing.id}>
                    <ListingCard
                      listing={listing}
                      matchScore={mockMatchScore(listing.id)}
                    />
                  </AnimatedItem>
                ))}
              </div>
            </AnimatedList>
          )}

          {hasMore && (
            <div className="text-center pt-4">
              <Button variant="outline" onClick={loadMore} isLoading={loading}>
                Load more
              </Button>
            </div>
          )}
        </>
      ) : (
        <MapView listings={listings} />
      )}
    </div>
  );
}
