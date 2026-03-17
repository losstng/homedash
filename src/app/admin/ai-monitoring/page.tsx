"use client";

import Card from "@/components/ui/Card";
import { mockAIStats } from "@/mocks/admin";
import { formatDateTime } from "@/lib/date";
import { STATUS_DOT_COLORS } from "@/config/colors";

const recentErrors = [
  {
    timestamp: new Date("2026-02-15T09:42:18"),
    type: "Rate Limit Exceeded",
    message: "429 Too Many Requests — claude-sonnet-4-5 endpoint. Retry after 12s.",
    severity: "ERROR" as const,
  },
  {
    timestamp: new Date("2026-02-15T08:15:03"),
    type: "Context Too Long",
    message: "Input exceeded 200k token limit for application generation. Listing ID: l-2847.",
    severity: "ERROR" as const,
  },
  {
    timestamp: new Date("2026-02-14T22:31:47"),
    type: "API Timeout",
    message: "Request to claude-sonnet-4-5 timed out after 30s. Scam detection batch job affected.",
    severity: "WARNING" as const,
  },
];

const modelUsage = [
  { model: "claude-sonnet-4-5", role: "Primary — application generation, scam detection", percentage: 78 },
  { model: "claude-haiku-4-5", role: "Lightweight — summaries, match reasoning", percentage: 22 },
];

export default function AIMonitoringPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">AI Monitoring</h1>
        <p className="text-sm text-gray-500 mt-1">LLM usage, performance, and error tracking</p>
      </div>

      {/* AI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockAIStats.map((stat) => (
          <Card key={stat.label} padding="md">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-primary-900 mt-2">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.subtitle}</p>
          </Card>
        ))}
      </div>

      {/* Recent Errors */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-primary-900 mb-4">Recent Errors</h2>
        <Card padding="md">
          <div className="space-y-4">
            {recentErrors.map((error, i) => {
              const dotColor = error.severity === "ERROR" ? "bg-red-500" : "bg-yellow-500";
              return (
                <div
                  key={i}
                  className={`${i < recentErrors.length - 1 ? "border-b border-gray-100 pb-4" : ""}`}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`inline-block h-2 w-2 rounded-full ${dotColor} shrink-0`} />
                    <span className="text-sm font-semibold text-primary-900">{error.type}</span>
                    <span className="text-xs text-gray-500 ml-auto">{formatDateTime(error.timestamp)}</span>
                  </div>
                  <p className="text-sm text-gray-500 ml-5">{error.message}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Usage by Model */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-primary-900 mb-4">Usage by Model</h2>
        <Card padding="md">
          <div className="space-y-4">
            {modelUsage.map((item) => (
              <div key={item.model}>
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="text-sm font-semibold text-primary-900 font-mono">
                      {item.model}
                    </span>
                    <p className="text-xs text-gray-500 mt-0.5">{item.role}</p>
                  </div>
                  <span className="text-sm font-bold text-primary-900">{item.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
