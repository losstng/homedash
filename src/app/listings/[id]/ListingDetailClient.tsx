"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getListingById, generateSeedListings } from "@/lib/listing.service";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import BackButton from "@/components/ui/BackButton";
import NotFoundState from "@/components/ui/NotFoundState";
import ScamBadge from "@/components/listings/ScamBadge";
import FadeIn from "@/components/motion/FadeIn";
import { useSubscription } from "@/hooks/useSubscription";
import type { Listing } from "@/types";

export default function ListingDetailClient() {
  const params = useParams();
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const { canCreateApplication, applicationsRemaining, isFreeTier } = useSubscription();

  useEffect(() => {
    async function load() {
      const id = params.id as string;

      // Try seed data first, then Firestore
      const seed = generateSeedListings().find((l) => l.id === id);
      if (seed) {
        setListing(seed);
        setLoading(false);
        return;
      }

      const doc = await getListingById(id);
      setListing(doc);
      setLoading(false);
    }
    load();
  }, [params.id]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="bg-gray-200 rounded-card h-64" />
        <div className="bg-gray-200 rounded h-8 w-1/2" />
        <div className="bg-gray-200 rounded h-4 w-1/3" />
      </div>
    );
  }

  if (!listing) {
    return (
      <NotFoundState
        title="Listing not found"
        message="The listing you're looking for doesn't exist or has been removed."
        backHref="/listings"
        backLabel="Back to listings"
      />
    );
  }

  return (
    <div data-demo="listing-detail" className="max-w-4xl mx-auto space-y-6">
      {/* Back button */}
      <BackButton href="/listings" label="Back to listings" />

      {/* Image gallery */}
      <FadeIn>
      {listing.images.length > 0 ? (
        <div className="grid grid-cols-4 gap-2 h-72 rounded-card overflow-hidden">
          <div className="col-span-3 row-span-1">
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-1 flex flex-col gap-2">
            {listing.images.slice(1, 3).map((img, i) => (
              <div key={i} className="flex-1 min-h-0">
                <img
                  src={img}
                  alt={`${listing.title} ${i + 2}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {listing.images.length > 3 && (
              <div className="flex-1 min-h-0 relative">
                <img
                  src={listing.images[3]}
                  alt={`${listing.title} 4`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">+{listing.images.length - 3}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-primary-100 to-primary-100/30 rounded-card h-64 flex flex-col items-center justify-center border border-primary-100">
          <svg className="w-12 h-12 text-primary-300/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a2.25 2.25 0 002.25-2.25V5.25a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
          </svg>
          <span className="text-primary-300/50 text-sm mt-2">No images available</span>
        </div>
      )}
      </FadeIn>

      {/* Header */}
      <FadeIn delay={0.1}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-900">{listing.title}</h1>
          <p className="text-gray-500 mt-1">
            {listing.address}
          </p>
        </div>
        <ScamBadge score={listing.scam_score} size="md" />
      </div>
      </FadeIn>

      {/* Key details grid */}
      <FadeIn delay={0.2}>
      <div data-demo="listing-stats" className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card padding="sm">
          <p className="text-xs text-gray-500">Rent (warm)</p>
          <p className="text-xl font-bold text-primary-900">€{listing.rent_warm}</p>
          <p className="text-xs text-gray-400">€{listing.rent_cold} cold</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-gray-500">Size</p>
          <p className="text-xl font-bold text-primary-900">{listing.sqm} m²</p>
          <p className="text-xs text-gray-400">€{Math.round(listing.rent_warm / listing.sqm)}/m²</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-gray-500">Rooms</p>
          <p className="text-xl font-bold text-primary-900">{listing.rooms}</p>
          <p className="text-xs text-gray-400 capitalize">{listing.listing_type.replace("_", " ")}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-gray-500">Deposit</p>
          <p className="text-xl font-bold text-primary-900">€{listing.deposit}</p>
          <p className="text-xs text-gray-400">{(listing.deposit / listing.rent_cold).toFixed(1)}x cold rent</p>
        </Card>
      </div>
      </FadeIn>

      {/* Description */}
      <FadeIn delay={0.3}>
      <Card>
        <h2 className="text-lg font-semibold text-primary-900 mb-3">Description</h2>
        <p className="text-gray-600 text-sm leading-relaxed">{listing.description_raw}</p>
        {listing.description_summary && (
          <div className="mt-4 p-3 bg-primary-100 rounded-lg">
            <p className="text-xs font-medium text-primary-500 mb-1">AI Summary</p>
            <p className="text-sm text-primary-900">{listing.description_summary}</p>
          </div>
        )}
      </Card>
      </FadeIn>

      {/* Details table */}
      <FadeIn delay={0.4}>
      <Card>
        <h2 className="text-lg font-semibold text-primary-900 mb-3">Details</h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <div>
            <dt className="text-xs text-gray-500">District</dt>
            <dd className="text-sm font-medium text-primary-900">{listing.district}</dd>
          </div>
          <div>
            <dt className="text-xs text-gray-500">City</dt>
            <dd className="text-sm font-medium text-primary-900 capitalize">{listing.city}</dd>
          </div>
          <div>
            <dt className="text-xs text-gray-500">Available From</dt>
            <dd className="text-sm font-medium text-primary-900">{listing.available_from}</dd>
          </div>
          <div>
            <dt className="text-xs text-gray-500">Source</dt>
            <dd className="text-sm font-medium text-primary-900 capitalize">
              {listing.source_platform.replace("_", " ")}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-gray-500">First Seen</dt>
            <dd className="text-sm font-medium text-primary-900">
              {new Date(listing.first_seen_at).toLocaleDateString()}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-gray-500">Scam Score</dt>
            <dd className="text-sm font-medium text-primary-900">
              {(listing.scam_score * 100).toFixed(0)}% risk
            </dd>
          </div>
        </dl>
      </Card>
      </FadeIn>

      {/* Free tier limit notice */}
      {isFreeTier && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-yellow-900">Free Tier Limit</p>
            <p className="text-sm text-yellow-800 mt-0.5">
              <span className="font-medium">{applicationsRemaining}</span> free application{applicationsRemaining !== 1 ? "s" : ""} remaining this month
            </p>
          </div>
          <button
            onClick={() => router.push("/pricing")}
            className="text-sm font-medium text-yellow-900 bg-yellow-200 hover:bg-yellow-300 px-4 py-2 rounded-lg transition-colors"
          >
            Upgrade
          </button>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center gap-3 sticky bottom-4">
        <Button
          size="lg"
          className="flex-1"
          onClick={() => canCreateApplication
            ? router.push(`/applications/generate?listing=${listing.id}`)
            : router.push("/pricing")
          }
        >
          {canCreateApplication ? "Generate Application" : "Upgrade to Apply"}
        </Button>
        <Button variant="outline" size="lg" onClick={() => setSaved(!saved)}>
          {saved ? "Saved" : "Save"}
        </Button>
        <Button
          variant="ghost"
          size="lg"
          onClick={() => window.open(listing.source_url, "_blank")}
        >
          View Original
        </Button>
      </div>
    </div>
  );
}
