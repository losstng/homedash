"use client";

import { useState } from "react";
import Link from "next/link";
import ApplicationCard from "@/components/applications/ApplicationCard";
import { generateMockApplications } from "@/mocks/applications";
import { APPLICATION_STATUS_FILTERS, APPLICATION_SUMMARY_CARDS } from "@/config/status";
import type { ApplicationStatus } from "@/types";
import PageHeader from "@/components/ui/PageHeader";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";

const statusFilters = APPLICATION_STATUS_FILTERS;

type SortValue = "newest" | "oldest" | "status";

export default function ApplicationsPage() {
  const [activeFilter, setActiveFilter] = useState<ApplicationStatus | "all">("all");
  const [sortBy, setSortBy] = useState<SortValue>("newest");

  // Mock data — will be replaced with real Firestore queries
  const applications = generateMockApplications();

  const filtered =
    activeFilter === "all" ? applications : applications.filter((a) => a.status === activeFilter);

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      case "oldest":
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      case "status":
        return a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  const counts = {
    all: applications.length,
    draft: applications.filter((a) => a.status === "draft").length,
    sent: applications.filter((a) => a.status === "sent").length,
    viewed: applications.filter((a) => a.status === "viewed").length,
    responded: applications.filter((a) => a.status === "responded").length,
    accepted: applications.filter((a) => a.status === "accepted").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Applications"
        subtitle="Track and manage your rental applications"
        action={
          <Link
            href="/applications/generate"
            className="inline-flex items-center gap-2 bg-primary-500 text-white hover:bg-primary-700 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
            Generate New
          </Link>
        }
      />

      {/* Status summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {APPLICATION_SUMMARY_CARDS.map(({ status, label, color }) => ({ label, count: counts[status], color })).map((item) => (
          <div key={item.label} className="bg-white rounded-card shadow-card p-3 text-center hover:shadow-card-hover transition-shadow duration-200">
            <p className={`text-xl font-bold ${item.color}`}>{item.count}</p>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Controls row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Filter tabs */}
        <div className="flex gap-1 bg-white rounded-lg p-1 shadow-card overflow-x-auto flex-1">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFilter === filter.value
                  ? "bg-primary-100 text-primary-900"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              {filter.label}
              <span className="ml-1.5 text-xs opacity-60">
                {counts[filter.value]}
              </span>
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortValue)}
          className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 shadow-card focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="status">By Status</option>
        </select>
      </div>

      {/* Application list */}
      {sorted.length === 0 ? (
        <div className="bg-white rounded-card shadow-card p-12 text-center">
          <p className="text-lg text-gray-400">
            {activeFilter === "all" ? "No applications yet" : `No ${activeFilter} applications`}
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Browse listings and generate applications to get started
          </p>
        </div>
      ) : (
        <AnimatedList>
          {sorted.map((app) => (
            <AnimatedItem key={app.id}>
              <ApplicationCard
                id={app.id}
                listing_title={app.listing_title}
                listing_rent_warm={app.listing_rent_warm}
                listing_district={app.listing_district}
                listing_city={app.listing_city}
                status={app.status}
                sent_at={app.sent_at}
                created_at={app.created_at}
                landlord_response={app.landlord_response}
              />
            </AnimatedItem>
          ))}
        </AnimatedList>
      )}
    </div>
  );
}
