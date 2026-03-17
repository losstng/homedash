"use client";

import { cn } from "@/lib/utils";
import type { Listing } from "@/types";

export interface GenerationItem {
  listingId: string;
  listing: Listing;
  status: "pending" | "generating" | "done";
  stage?: "analyzing" | "generating" | "formatting";
}

interface GenerationProgressProps {
  items: GenerationItem[];
  currentIndex: number;
}

export default function GenerationProgress({ items, currentIndex }: GenerationProgressProps) {
  const completed = items.filter((i) => i.status === "done").length;
  const total = items.length;
  const progressPct = total > 0 ? (completed / total) * 100 : 0;

  const currentItem = items[currentIndex];
  const stageText = currentItem?.stage === "analyzing"
    ? "Analyzing listing..."
    : currentItem?.stage === "generating"
    ? "Generating application..."
    : currentItem?.stage === "formatting"
    ? "Formatting letter..."
    : "";

  // Calculate sub-stage progress for current item (0-100% within the 4-second window)
  const stageProgress = currentItem?.stage === "analyzing"
    ? 33
    : currentItem?.stage === "generating"
    ? 66
    : currentItem?.stage === "formatting"
    ? 100
    : 0;

  return (
    <div className="space-y-6">
      {/* Overall progress */}
      <div className="text-center">
        <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-primary-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-primary-900">
          Generating Applications
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {completed < total
            ? `Generating ${currentIndex + 1} of ${total}...`
            : "All applications generated!"}
        </p>
        {stageText && (
          <p className="text-xs text-primary-500 font-medium mt-2">
            {stageText}
          </p>
        )}
      </div>

      {/* Progress bar */}
      <div className="space-y-2">
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-accent-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        {currentItem?.status === "generating" && (
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div
              className="bg-primary-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${stageProgress}%` }}
            />
          </div>
        )}
      </div>

      {/* Item list */}
      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
        {items.map((item, idx) => (
          <div
            key={item.listingId}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border transition-all duration-200",
              item.status === "done"
                ? "border-success/30 bg-success/5"
                : item.status === "generating"
                  ? "border-accent-500/30 bg-accent-500/5"
                  : "border-gray-100 bg-gray-50"
            )}
          >
            {/* Status icon */}
            <div className="flex-shrink-0">
              {item.status === "done" ? (
                <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ) : item.status === "generating" ? (
                <div className="w-6 h-6 rounded-full border-2 border-accent-500 border-t-transparent animate-spin" />
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-gray-200" />
              )}
            </div>

            {/* Listing info */}
            <div className="flex-1 min-w-0">
              <p className={cn(
                "text-sm font-medium truncate",
                item.status === "done" ? "text-primary-900" : item.status === "generating" ? "text-primary-900" : "text-gray-400"
              )}>
                {item.listing.title}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {item.listing.district}, {item.listing.city.charAt(0).toUpperCase() + item.listing.city.slice(1)} · €{item.listing.rent_warm}
              </p>
            </div>

            {/* Step number */}
            <span className="text-xs text-gray-400 flex-shrink-0">{idx + 1}/{total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
