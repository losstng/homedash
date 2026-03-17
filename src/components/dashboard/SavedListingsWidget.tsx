"use client";

import Link from "next/link";
import Card from "@/components/ui/Card";
import ScamBadge from "@/components/listings/ScamBadge";
import { mockDashboardSaved } from "@/mocks/dashboard";

const mockSaved = mockDashboardSaved;

export default function SavedListingsWidget() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-primary-900">Saved Listings</h2>
        <Link href="/listings" className="text-sm text-primary-500 hover:text-primary-700 font-medium">
          Browse more &rarr;
        </Link>
      </div>

      {mockSaved.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <p>No saved listings</p>
          <p className="text-sm mt-1">Save listings to track them here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockSaved.map((listing) => (
            <Link
              key={listing.id}
              href={`/listings/${listing.id}`}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-primary-200 transition-colors block"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-primary-900 truncate">
                  {listing.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">
                    {listing.district}, {listing.city}
                  </span>
                  <span className="text-xs text-gray-300">&middot;</span>
                  <span className="text-xs font-medium text-primary-900">€{listing.rent_warm}</span>
                  <span className="text-xs text-gray-300">&middot;</span>
                  <span className="text-xs text-gray-500">{listing.sqm}m²</span>
                </div>
              </div>
              <div className="ml-4 flex-shrink-0">
                <ScamBadge score={listing.scam_score} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}
