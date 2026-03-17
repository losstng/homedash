"use client";

import Link from "next/link";
import Card from "@/components/ui/Card";
import { APPLICATION_STATUS } from "@/config/status";
import { mockDashboardApplications } from "@/mocks/dashboard";

const statusConfig = APPLICATION_STATUS;
const mockApplications = mockDashboardApplications;

export default function ActiveApplicationsWidget() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-primary-900">Active Applications</h2>
        <Link href="/applications" className="text-sm text-primary-500 hover:text-primary-700 font-medium">
          View all &rarr;
        </Link>
      </div>

      {mockApplications.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <p>No applications yet</p>
          <p className="text-sm mt-1">Browse listings to start applying</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockApplications.map((app) => {
            const config = statusConfig[app.status];
            return (
              <div
                key={app.id}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-primary-200 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-primary-900 truncate">
                    {app.listing_title}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {app.listing_district}, {app.listing_city} &middot; €{app.listing_rent_warm}/mo
                  </p>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  {app.sent_at && (
                    <span className="text-xs text-gray-400 hidden sm:inline">
                      {new Date(app.sent_at).toLocaleDateString("en-GB", { month: "short", day: "numeric" })}
                    </span>
                  )}
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.color}`}>
                    {config.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
