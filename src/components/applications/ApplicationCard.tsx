"use client";

import Link from "next/link";
import { APPLICATION_STATUS } from "@/config/status";
import type { ApplicationStatus } from "@/types";
import { formatDate } from "@/lib/date";

const statusConfig = APPLICATION_STATUS;

interface ApplicationCardProps {
  id: string;
  listing_title: string;
  listing_rent_warm: number;
  listing_district: string;
  listing_city: string;
  status: ApplicationStatus;
  sent_at: Date | null;
  created_at: Date;
  landlord_response: string | null;
}

export default function ApplicationCard({
  id,
  listing_title,
  listing_rent_warm,
  listing_district,
  listing_city,
  status,
  sent_at,
  created_at,
  landlord_response,
}: ApplicationCardProps) {
  const config = statusConfig[status];
  const date = sent_at || created_at;

  return (
    <Link
      href={`/applications/${id}`}
      className="group block p-4 rounded-card bg-white shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 border border-gray-100"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-primary-900 text-sm truncate group-hover:text-primary-500 transition-colors">{listing_title}</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {listing_district}, {listing_city} &middot; €{listing_rent_warm}/mo
          </p>
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${config.color}`}>
          {config.label}
        </span>
      </div>

      {landlord_response && (
        <div className="mt-3 p-3 bg-success/5 border border-success/10 rounded-lg">
          <p className="text-xs font-semibold text-success mb-1 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
            Landlord Response
          </p>
          <p className="text-xs text-gray-700 line-clamp-2">{landlord_response}</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-400">
          {status === "draft" ? "Created" : "Sent"} {formatDate(date)}
        </span>
        <span className="text-xs text-primary-500 font-medium group-hover:translate-x-0.5 transition-transform">View details &rarr;</span>
      </div>
    </Link>
  );
}
