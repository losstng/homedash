"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockScamReports } from "@/mocks/admin";
import type { ScamReport } from "@/types";
import { STATUS_COLORS } from "@/config/colors";
import { scoreColor } from "@/lib/scam";

type FilterTab = "all" | "pending" | "confirmed_scam" | "cleared";

const tabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "confirmed_scam", label: "Confirmed" },
  { key: "cleared", label: "Cleared" },
];

const statusBadge: Record<ScamReport["status"], { label: string; colorClass: string }> = {
  pending: { label: "Pending", colorClass: STATUS_COLORS.pending },
  confirmed_scam: { label: "Confirmed Scam", colorClass: STATUS_COLORS.confirmed_scam },
  cleared: { label: "Cleared", colorClass: STATUS_COLORS.cleared },
};

export default function ScamReviewPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filtered =
    activeTab === "all"
      ? mockScamReports
      : mockScamReports.filter((r) => r.status === activeTab);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Scam Review Queue</h1>
        <p className="text-sm text-gray-500 mt-1">
          Review flagged listings and take action
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-primary-500 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Report list */}
      <div className="space-y-4">
        {filtered.map((report) => {
          const badge = statusBadge[report.status];
          return (
            <Card key={report.id} padding="md">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-sm font-semibold text-primary-900 truncate">
                      {report.listing_title}
                    </p>
                    <Badge colorClass={badge.colorClass}>
                      {badge.label}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">
                    Listing ID: {report.listingId}
                  </p>
                  <p className="text-sm text-gray-600">{report.reason}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    Reported: {report.reported_at.toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-col items-center gap-3 shrink-0">
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${scoreColor(report.scam_score)}`}>
                      {report.scam_score.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500">scam score</p>
                  </div>

                  {report.status === "pending" && (
                    <div className="flex items-center gap-2">
                      <Button variant="danger" size="sm">
                        Confirm Scam
                      </Button>
                      <Button variant="outline" size="sm">
                        Clear
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}

        {filtered.length === 0 && (
          <Card padding="md">
            <p className="text-sm text-gray-500 text-center py-4">
              No reports match the selected filter.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
