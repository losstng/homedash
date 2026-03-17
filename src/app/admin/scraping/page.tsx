"use client";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockScrapingJobs } from "@/mocks/admin";
import type { ScrapingJob } from "@/types";
import { STATUS_COLORS } from "@/config/colors";
import { formatDateTime } from "@/lib/date";

const platformLabels: Record<string, string> = {
  immoscout: "ImmoScout24",
  wg_gesucht: "WG-Gesucht",
  idealista: "Idealista",
};

export default function ScrapingPipelinePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Scraping Pipeline</h1>
        <p className="text-sm text-gray-500 mt-1">
          Monitor and control platform scraping jobs
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {mockScrapingJobs.map((job) => (
          <Card key={job.id} padding="md">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-primary-900">
                {platformLabels[job.platform] ?? job.platform}
              </p>
              <Badge colorClass={STATUS_COLORS[job.status]}>
                {job.status}
              </Badge>
            </div>
            <p className="text-2xl font-bold text-primary-900">{job.listings_found}</p>
            <p className="text-xs text-gray-500 mt-1">listings found</p>
            <div className="mt-3 space-y-1 text-xs text-gray-500">
              <p>Last run: {formatDateTime(job.last_run)}</p>
              <p>Next run: {formatDateTime(job.next_run)}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card padding="md">
        <p className="text-sm font-semibold text-primary-900 mb-4">Pipeline Controls</p>
        <div className="flex items-center gap-3">
          <Button variant="primary" size="sm" onClick={() => alert("Ingestion triggered")}>
            Run All Now
          </Button>
          <Button variant="outline" size="sm" onClick={() => alert("Pipeline paused")}>
            Pause All
          </Button>
          <Button variant="ghost" size="sm" onClick={() => alert("Opening logs...")}>
            View Logs
          </Button>
        </div>
      </Card>
    </div>
  );
}
