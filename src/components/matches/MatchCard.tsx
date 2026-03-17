"use client";

import Link from "next/link";
import MatchIndicator from "@/components/listings/MatchIndicator";
import type { MatchAction } from "@/types";
import { daysAgo } from "@/lib/date";

interface MatchCardProps {
  id: string;
  listingId: string;
  listing_title: string;
  listing_rent_warm: number;
  listing_district: string;
  listing_city: string;
  listing_sqm: number;
  listing_rooms: number;
  listing_type: string;
  relevance_score: number;
  match_reason_tags: string[];
  user_action: MatchAction;
  created_at: Date;
  onAction: (matchId: string, action: MatchAction) => void;
}

const actionLabels: Record<string, { label: string; color: string }> = {
  saved: { label: "Saved", color: "bg-accent-300/20 text-accent-500" },
  dismissed: { label: "Dismissed", color: "bg-gray-100 text-gray-500" },
  applied: { label: "Applied", color: "bg-success/10 text-success" },
};

export default function MatchCard({
  id,
  listingId,
  listing_title,
  listing_rent_warm,
  listing_district,
  listing_city,
  listing_sqm,
  listing_rooms,
  listing_type,
  relevance_score,
  match_reason_tags,
  user_action,
  created_at,
  onAction,
}: MatchCardProps) {
  return (
    <div className="p-4 rounded-card bg-white shadow-card border border-gray-100 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start gap-4">
        {/* Match score */}
        <div className="flex-shrink-0">
          <MatchIndicator score={relevance_score} size={56} />
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                href={`/listings/${listingId}`}
                className="font-semibold text-primary-900 text-sm hover:text-primary-500 transition-colors line-clamp-1"
              >
                {listing_title}
              </Link>
              <p className="text-xs text-gray-500 mt-0.5">
                {listing_district}, {listing_city} &middot; €{listing_rent_warm}/mo &middot; {listing_sqm} m² &middot; {listing_rooms} rm
              </p>
            </div>
            {user_action && (
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${actionLabels[user_action].color}`}>
                {actionLabels[user_action].label}
              </span>
            )}
          </div>

          {/* Match reasons */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {match_reason_tags.map((reason) => (
              <span
                key={reason}
                className="text-[11px] font-medium bg-primary-100 text-primary-700 px-2 py-0.5 rounded"
              >
                {reason}
              </span>
            ))}
          </div>

          {/* Actions row */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
            <div className="flex items-center gap-2">
              {user_action !== "saved" && (
                <button
                  onClick={() => onAction(id, "saved")}
                  className="text-xs font-medium text-primary-500 hover:text-primary-700 flex items-center gap-1 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  Save
                </button>
              )}
              {user_action !== "dismissed" && user_action !== "applied" && (
                <button
                  onClick={() => onAction(id, "dismissed")}
                  className="text-xs font-medium text-gray-400 hover:text-gray-600 flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Dismiss
                </button>
              )}
              {user_action !== "applied" && (
                <Link
                  href={`/listings/${listingId}`}
                  className="text-xs font-medium text-success hover:text-success/80 flex items-center gap-1 px-2 py-1 rounded hover:bg-success/5 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Apply
                </Link>
              )}
            </div>
            <span className="text-xs text-gray-400">
              {daysAgo(created_at)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
