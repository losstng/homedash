"use client";

import Card from "@/components/ui/Card";
import { formatDateTime } from "@/lib/date";

const applicationStats = [
  { label: "Total Applications", value: 892, subtitle: "All time" },
  { label: "Approval Rate", value: "64%", subtitle: "Responses received" },
  { label: "Avg. Response Time", value: "3.2 days", subtitle: "From submission" },
  { label: "Active This Week", value: 127, subtitle: "New applications" },
];

const statusBreakdown = [
  { label: "Sent", count: 340, color: "bg-primary-500" },
  { label: "Viewed", count: 210, color: "bg-accent-500" },
  { label: "Replied", count: 142, color: "bg-emerald-500" },
  { label: "Rejected", count: 200, color: "bg-danger" },
];

const total = statusBreakdown.reduce((sum, s) => sum + s.count, 0);

const funnelSteps = [
  { label: "Listings Viewed", value: 4280 },
  { label: "Applications Sent", value: 892 },
  { label: "Responses Received", value: 352 },
  { label: "Apartments Secured", value: 84 },
];

const funnelMax = funnelSteps[0].value;

export default function ApplicationAnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Application Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Track application performance and conversion rates</p>
        <p className="text-xs text-gray-400 mt-2">Data as of {formatDateTime(new Date())}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {applicationStats.map((stat) => (
          <Card key={stat.label} padding="md">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-primary-900 mt-2">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.subtitle}</p>
          </Card>
        ))}
      </div>

      {/* Status Breakdown */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-primary-900 mb-4">Status Breakdown</h2>
        <Card padding="md">
          <div className="space-y-4">
            {statusBreakdown.map((status) => {
              const pct = Math.round((status.count / total) * 100);
              return (
                <div key={status.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-primary-900">{status.label}</span>
                    <span className="text-sm text-gray-500">
                      {status.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${status.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Conversion Funnel */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-primary-900 mb-4">Conversion Funnel</h2>
        <Card padding="md">
          <div className="space-y-5">
            {funnelSteps.map((step, i) => {
              const pct = Math.round((step.value / funnelMax) * 100);
              const prevStep = i > 0 ? funnelSteps[i - 1] : null;
              const conversionRate = prevStep ? Math.round((step.value / prevStep.value) * 100) : null;
              return (
                <div key={step.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-primary-900">
                      {i + 1}. {step.label}
                    </span>
                    <span className="text-sm font-bold text-primary-900">
                      {step.value.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {conversionRate !== null && (
                    <p className="text-xs text-gray-500 mt-1">
                      ↓ {conversionRate}% conversion
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
