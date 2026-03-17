"use client";

import { useMemo } from "react";
import Card from "@/components/ui/Card";
import { mockSubscriptionOverview } from "@/mocks/admin";

const tierConfig: Record<string, { bg: string; bar: string; label: string; trend: string; trendPositive: boolean }> = {
  free: { bg: "bg-gray-50 border-gray-200", bar: "bg-gray-400", label: "Free", trend: "↓ 5%", trendPositive: false },
  standard: { bg: "bg-blue-50 border-blue-200", bar: "bg-blue-500", label: "Standard", trend: "↑ 12%", trendPositive: true },
  premium: { bg: "bg-purple-50 border-purple-200", bar: "bg-purple-500", label: "Premium", trend: "↑ 18%", trendPositive: true },
};

export default function AdminSubscriptionsPage() {
  const totalSubscribers = useMemo(
    () => mockSubscriptionOverview.reduce((sum, s) => sum + s.count, 0),
    []
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Subscription Overview</h1>
        <p className="text-sm text-gray-500 mt-1">
          {totalSubscribers.toLocaleString()} total subscribers
        </p>
      </div>

      {/* Tier cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {mockSubscriptionOverview.map((sub) => {
          const cfg = tierConfig[sub.tier];
          return (
            <Card key={sub.tier} padding="md" className={`border ${cfg.bg}`}>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {cfg.label} Tier
              </p>
              <p className="text-2xl font-bold text-primary-900 mt-2">
                {sub.count.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500 mt-1">subscribers</p>
              <p className={`text-xs font-semibold mt-1 ${cfg.trendPositive ? "text-emerald-600" : "text-red-600"}`}>
                {cfg.trend}
              </p>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Revenue</p>
                <p className="text-lg font-bold text-primary-900 mt-1 font-mono">
                  &euro;{sub.revenue.toLocaleString()}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Distribution bar */}
      <Card padding="md">
        <p className="text-sm font-medium text-primary-900 mb-4">Tier Distribution</p>
        <div className="flex rounded-full overflow-hidden h-6">
          {mockSubscriptionOverview.map((sub) => {
            const pct = (sub.count / totalSubscribers) * 100;
            const cfg = tierConfig[sub.tier];
            return (
              <div
                key={sub.tier}
                className={`${cfg.bar} flex items-center justify-center text-xs font-medium text-white`}
                style={{ width: `${pct}%` }}
                title={`${cfg.label}: ${sub.count} (${pct.toFixed(1)}%)`}
              >
                {pct > 10 ? `${cfg.label} ${pct.toFixed(0)}%` : ""}
              </div>
            );
          })}
        </div>
        <div className="flex gap-6 mt-3">
          {mockSubscriptionOverview.map((sub) => {
            const cfg = tierConfig[sub.tier];
            const pct = ((sub.count / totalSubscribers) * 100).toFixed(1);
            return (
              <div key={sub.tier} className="flex items-center gap-2 text-xs text-gray-600">
                <span className={`h-2.5 w-2.5 rounded-full ${cfg.bar}`} />
                {cfg.label}: {sub.count} ({pct}%)
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
