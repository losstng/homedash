"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import type { Listing } from "@/types";

export interface GeneratedApplication {
  listingId: string;
  listing: Listing;
  textDe: string;
  textEn: string;
}

interface ApplicationReviewProps {
  applications: GeneratedApplication[];
  onUpdateText: (listingId: string, lang: "de" | "en", text: string) => void;
  onRegenerate: (listingId: string) => void;
  onSaveAll: () => void;
  onSendAll: () => void;
  saving: boolean;
}

function ReviewCard({
  app,
  onUpdateText,
  onRegenerate,
}: {
  app: GeneratedApplication;
  onUpdateText: (listingId: string, lang: "de" | "en", text: string) => void;
  onRegenerate: (listingId: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<"de" | "en">("de");
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    const text = activeTab === "de" ? app.textDe : app.textEn;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-card shadow-card border border-gray-100 overflow-hidden">
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50/50 transition-colors"
      >
        <div className="text-left">
          <p className="text-sm font-semibold text-primary-900">{app.listing.title}</p>
          <p className="text-xs text-gray-500 mt-0.5">
            {app.listing.district}, {app.listing.city.charAt(0).toUpperCase() + app.listing.city.slice(1)} · €{app.listing.rent_warm}/mo
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-success/10 text-success">
            Generated
          </span>
          <svg
            className={cn("w-4 h-4 text-gray-400 transition-transform", expanded && "rotate-180")}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Expandable body */}
      {expanded && (
        <div className="border-t border-gray-100 p-4 space-y-3">
          {/* Language tabs */}
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab("de")}
              className={cn(
                "flex-1 text-sm font-medium py-1.5 rounded-md transition-colors",
                activeTab === "de" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              Deutsch
            </button>
            <button
              onClick={() => setActiveTab("en")}
              className={cn(
                "flex-1 text-sm font-medium py-1.5 rounded-md transition-colors",
                activeTab === "en" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              English
            </button>
          </div>

          {/* Editable textarea */}
          <textarea
            value={activeTab === "de" ? app.textDe : app.textEn}
            onChange={(e) => onUpdateText(app.listingId, activeTab, e.target.value)}
            className="w-full h-48 p-3 text-sm text-gray-700 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-400">You can edit the text before saving or sending</p>

          {/* Per-card actions */}
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={handleCopy}>
              {copied ? "Copied!" : "Copy"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onRegenerate(app.listingId)}>
              Regenerate
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ApplicationReview({
  applications,
  onUpdateText,
  onRegenerate,
  onSaveAll,
  onSendAll,
  saving,
}: ApplicationReviewProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-2">
        <h3 className="text-lg font-semibold text-primary-900">Review Applications</h3>
        <p className="text-sm text-gray-500 mt-1">
          {applications.length} application{applications.length !== 1 ? "s" : ""} generated. Expand to review and edit.
        </p>
      </div>

      {/* Application cards */}
      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
        {applications.map((app) => (
          <ReviewCard
            key={app.listingId}
            app={app}
            onUpdateText={onUpdateText}
            onRegenerate={onRegenerate}
          />
        ))}
      </div>

      {/* Bulk actions */}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <Button variant="outline" className="flex-1" onClick={onSaveAll} isLoading={saving}>
          Save All as Drafts
        </Button>
        <Button className="flex-1" onClick={onSendAll}>
          Send All
        </Button>
      </div>
    </div>
  );
}
