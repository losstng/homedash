"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import { mockPlatformAdapters } from "@/mocks/admin";
import { STATUS_DOT_COLORS } from "@/config/colors";

const statusIndicator: Record<string, { color: string; label: string }> = {
  healthy: { color: STATUS_DOT_COLORS.healthy, label: "Healthy" },
  degraded: { color: STATUS_DOT_COLORS.degraded, label: "Degraded" },
  offline: { color: STATUS_DOT_COLORS.offline, label: "Offline" },
};

function formatScrapeTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const lastErrors: Record<string, string | null> = {
  "adapter-1": null,
  "adapter-2": "Rate limit exceeded: 429 from ImmoScout24 API",
  "adapter-3": null,
};

export default function AdminPlatformsPage() {
  const [enabledState, setEnabledState] = useState<Record<string, boolean>>(
    Object.fromEntries(mockPlatformAdapters.map(a => [a.id, a.enabled]))
  );

  const handleToggle = (id: string, name: string) => {
    setEnabledState(prev => {
      const newEnabled = !prev[id];
      alert(`Adapter ${name} ${newEnabled ? "enabled" : "disabled"}`);
      return { ...prev, [id]: newEnabled };
    });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Platform Adapters</h1>
        <p className="text-sm text-gray-500 mt-1">
          {mockPlatformAdapters.length} configured scraping adapters
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockPlatformAdapters.map((adapter) => {
          const si = statusIndicator[adapter.status];
          const isEnabled = enabledState[adapter.id];
          const lastError = lastErrors[adapter.id];
          return (
            <Card key={adapter.id} padding="md">
              {/* Header with name and status */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-primary-900">{adapter.name}</h2>
                <span className="flex items-center gap-1.5 text-xs font-medium">
                  <span className={`h-2.5 w-2.5 rounded-full ${si.color}`} />
                  <span className="text-gray-600">{si.label}</span>
                </span>
              </div>

              {/* Metrics */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Listings</span>
                  <span className="font-mono text-primary-900">
                    {adapter.listings_count.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Last Scrape</span>
                  <span className="text-primary-900">{formatScrapeTime(adapter.last_scrape)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Platform ID</span>
                  <span className="font-mono text-gray-600">{adapter.platform_id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Last Error</span>
                  <span className={lastError ? "text-red-600 text-xs" : "text-emerald-600 text-xs"}>
                    {lastError || "No errors"}
                  </span>
                </div>
              </div>

              {/* Enabled toggle */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-500">Enabled</span>
                <button
                  type="button"
                  onClick={() => handleToggle(adapter.id, adapter.name)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    isEnabled ? "bg-primary-500" : "bg-gray-300"
                  }`}
                  aria-label={`Toggle ${adapter.name}`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
