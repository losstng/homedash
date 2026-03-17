"use client";

import { useMemo } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { generateSeedListings } from "@/mocks/listings";
import { SCAM_COLORS, STATUS_COLORS, ADMIN_SCAM_THRESHOLDS } from "@/config/colors";
import AdminTable, { Column } from "@/components/admin/AdminTable";

function scamBadge(score: number) {
  if (score >= ADMIN_SCAM_THRESHOLDS.medium) {
    return { label: "High", colorClass: SCAM_COLORS.risk };
  }
  if (score >= ADMIN_SCAM_THRESHOLDS.low) {
    return { label: "Medium", colorClass: SCAM_COLORS.caution };
  }
  return { label: "Low", colorClass: SCAM_COLORS.safe };
}

export default function AdminListingsPage() {
  const listings = useMemo(() => generateSeedListings(), []);

  const columns: Column<any>[] = [
    {
      key: "title",
      label: "Title",
      sortable: true,
      className: "max-w-[200px]",
      render: (listing) => (
        <span className="font-medium text-primary-900 truncate block">{listing.title}</span>
      ),
    },
    {
      key: "city",
      label: "City",
      sortable: true,
      render: (listing) => <span className="capitalize">{listing.city}</span>,
    },
    {
      key: "rent_warm",
      label: "Price",
      sortable: true,
      render: (listing) => <span className="font-mono">&euro;{listing.rent_warm}</span>,
    },
    {
      key: "rooms",
      label: "Rooms",
      sortable: true,
    },
    {
      key: "scam_score",
      label: "Scam Score",
      sortable: true,
      render: (listing) => {
        const badge = scamBadge(listing.scam_score);
        return (
          <Badge colorClass={badge.colorClass}>
            {badge.label} ({listing.scam_score.toFixed(2)})
          </Badge>
        );
      },
    },
    {
      key: "source_platform",
      label: "Source",
      sortable: true,
    },
    {
      key: "is_active",
      label: "Status",
      sortable: true,
      render: (listing) => (
        <Badge colorClass={listing.is_active ? STATUS_COLORS.active : STATUS_COLORS.inactive}>
          {listing.is_active ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: () => (
        <Button variant="ghost" size="sm">
          View
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Listing Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          {listings.length} listings across all platforms
        </p>
      </div>

      <Card padding="sm">
        <AdminTable
          columns={columns}
          data={listings}
          searchable
          searchPlaceholder="Search by title or city..."
          searchKeys={["title", "city"]}
          emptyMessage="No listings found"
        />
      </Card>
    </div>
  );
}
