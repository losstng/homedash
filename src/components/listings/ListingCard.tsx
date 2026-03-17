"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import ScamBadge from "./ScamBadge";
import MatchIndicator from "./MatchIndicator";
import type { Listing } from "@/types";

interface ListingCardProps {
  listing: Listing;
  matchScore?: number;
  isSaved?: boolean;
}

export default function ListingCard({ listing, matchScore, isSaved = false }: ListingCardProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const hasMultiple = listing.images.length > 1;

  const daysAgo = Math.floor(
    (Date.now() - new Date(listing.first_seen_at).getTime()) / (1000 * 60 * 60 * 24)
  );

  function navigate(e: React.MouseEvent, direction: "prev" | "next") {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((curr) => {
      const len = listing.images.length;
      return direction === "next" ? (curr + 1) % len : (curr - 1 + len) % len;
    });
  }

  return (
    <Link href={`/listings/${listing.id}`}>
      <Card className="hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer" padding="sm">
        {/* Listing image with carousel */}
        <div className="group/img rounded-lg h-40 mb-3 relative overflow-hidden">
          {listing.images.length > 0 ? (
            <img
              src={listing.images[imgIdx]}
              alt={listing.title}
              className="w-full h-full object-cover transition-opacity duration-300"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-100/50 flex flex-col items-center justify-center">
              <svg className="w-8 h-8 text-primary-300/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a2.25 2.25 0 002.25-2.25V5.25a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
              </svg>
              <span className="text-primary-300/60 text-xs mt-1">No image</span>
            </div>
          )}

          {isSaved && (
            <div className="absolute top-2 right-2 z-10">
              <svg className="w-5 h-5 text-red-500 fill-red-500 drop-shadow" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
          )}

          {/* Carousel arrows — visible on hover */}
          {hasMultiple && (
            <>
              <button
                onClick={(e) => navigate(e, "prev")}
                className="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 z-10"
                aria-label="Previous image"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                onClick={(e) => navigate(e, "next")}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 z-10"
                aria-label="Next image"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>

              {/* Dot indicators */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
                {listing.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setImgIdx(i); }}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                      i === imgIdx ? "bg-white w-3" : "bg-white/50 hover:bg-white/75"
                    }`}
                    aria-label={`Image ${i + 1}`}
                  />
                ))}
              </div>

              {/* Image counter badge */}
              <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-1.5 py-0.5 rounded-full z-10">
                {imgIdx + 1}/{listing.images.length}
              </div>
            </>
          )}
        </div>

        {/* Header row: title + match */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-primary-900 text-sm line-clamp-2 flex-1" title={listing.title}>
            {listing.title}
          </h3>
          {matchScore !== undefined && <MatchIndicator score={matchScore} size={36} />}
        </div>

        {/* Location */}
        <p className="text-xs text-gray-500 mt-1">
          {listing.district}, {listing.city.charAt(0).toUpperCase() + listing.city.slice(1)}
        </p>

        {/* Key stats */}
        <div className="flex items-center gap-3 mt-3 text-sm">
          <span className="font-bold text-primary-900">€{listing.rent_warm}</span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">{listing.sqm} m²</span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">{listing.rooms} rm{listing.rooms !== 1 ? "s" : ""}</span>
        </div>

        {/* Footer: scam badge + days ago */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
          <ScamBadge score={listing.scam_score} />
          <span className="text-xs text-gray-400">
            {daysAgo === 0 ? "Today" : daysAgo === 1 ? "Yesterday" : `${daysAgo}d ago`}
          </span>
        </div>
      </Card>
    </Link>
  );
}
