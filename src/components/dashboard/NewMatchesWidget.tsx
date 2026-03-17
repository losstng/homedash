"use client";

import Link from "next/link";
import Card from "@/components/ui/Card";
import MatchIndicator from "@/components/listings/MatchIndicator";
import { mockDashboardMatches } from "@/mocks/dashboard";

const mockMatches = mockDashboardMatches;

export default function NewMatchesWidget() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-primary-900">New Matches</h2>
        <span className="text-xs font-medium bg-accent-500 text-white px-2 py-0.5 rounded-full">
          {mockMatches.length} new
        </span>
      </div>

      {mockMatches.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <p>No matches yet</p>
          <p className="text-sm mt-1">Complete your profile to start matching</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockMatches.map((match) => (
            <div
              key={match.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-primary-200 transition-colors"
            >
              <MatchIndicator score={match.relevance_score} size={44} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-primary-900 truncate">
                  {match.listing_title}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {match.listing_district}, {match.listing_city} &middot; €{match.listing_rent_warm}/mo
                </p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {match.match_reasons.map((reason) => (
                    <span
                      key={reason}
                      className="text-[10px] font-medium bg-primary-100 text-primary-700 px-1.5 py-0.5 rounded"
                    >
                      {reason}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href={`/listings/${match.id}`}
                className="text-xs text-primary-500 hover:text-primary-700 font-medium flex-shrink-0"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
