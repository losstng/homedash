"use client";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockGDPRRequests } from "@/mocks/admin";
import type { MockGDPRRequest } from "@/mocks/admin";
import { GDPR_TYPE_COLORS, STATUS_COLORS } from "@/config/colors";
import AdminTable, { Column } from "@/components/admin/AdminTable";

const typeLabels: Record<MockGDPRRequest["type"], string> = {
  data_export: "Data Export",
  deletion: "Deletion",
  consent_update: "Consent Update",
};

const consentLog = [
  { user: "Sophie Chen", action: "Updated cookie preferences", date: "2026-02-10" },
  { user: "Marco Rossi", action: "Opted out of marketing emails", date: "2026-02-08" },
  { user: "Anna Schmidt", action: "Accepted updated privacy policy", date: "2026-02-05" },
];

export default function GDPRCompliancePage() {
  const columns: Column<MockGDPRRequest>[] = [
    {
      key: "user_name",
      label: "User",
      sortable: true,
      render: (req) => <span className="font-medium text-primary-900">{req.user_name}</span>,
    },
    {
      key: "type",
      label: "Type",
      sortable: true,
      render: (req) => (
        <Badge colorClass={GDPR_TYPE_COLORS[req.type]}>
          {typeLabels[req.type]}
        </Badge>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (req) => (
        <Badge colorClass={STATUS_COLORS[req.status]}>
          {req.status}
        </Badge>
      ),
    },
    {
      key: "requested_at",
      label: "Requested",
      sortable: true,
    },
    {
      key: "completed_at",
      label: "Completed",
      sortable: true,
      render: (req) => <span>{req.completed_at ?? "—"}</span>,
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">GDPR Compliance</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage data requests and consent records
        </p>
      </div>

      {/* Data Export */}
      <Card padding="md" className="mb-6">
        <p className="text-sm font-semibold text-primary-900 mb-2">Data Export</p>
        <p className="text-sm text-gray-500 mb-4">Export all user data as JSON</p>
        <Button variant="primary" size="sm">
          Generate Full Export
        </Button>
      </Card>

      {/* Requests table */}
      <Card padding="sm" className="mb-6">
        <p className="text-sm font-semibold text-primary-900 px-4 pt-3 pb-2">Requests</p>
        <AdminTable
          columns={columns}
          data={mockGDPRRequests}
          searchable
          searchPlaceholder="Search by user..."
          searchKeys={["user_name"]}
          emptyMessage="No GDPR requests found"
        />
      </Card>

      {/* Consent Log */}
      <Card padding="md">
        <p className="text-sm font-semibold text-primary-900 mb-4">Consent Log</p>
        <div className="space-y-3">
          {consentLog.map((entry, i) => (
            <div
              key={i}
              className="flex items-center justify-between text-sm border-b border-gray-100 pb-3 last:border-0 last:pb-0"
            >
              <div>
                <p className="font-medium text-primary-900">{entry.user}</p>
                <p className="text-gray-500 text-xs">{entry.action}</p>
              </div>
              <p className="text-xs text-gray-400 shrink-0">{entry.date}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
