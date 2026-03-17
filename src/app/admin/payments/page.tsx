"use client";

import { useMemo } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { mockPayments } from "@/mocks/admin";
import { STATUS_COLORS } from "@/config/colors";
import AdminTable, { Column } from "@/components/admin/AdminTable";

export default function AdminPaymentsPage() {
  const summary = useMemo(() => {
    const totals = { revenue: 0, completed: 0, refunded: 0, pending: 0 };
    for (const p of mockPayments) {
      if (p.status === "completed") {
        totals.revenue += p.amount;
        totals.completed += 1;
      } else if (p.status === "refunded") {
        totals.refunded += 1;
      } else {
        totals.pending += 1;
      }
    }
    return totals;
  }, []);

  const columns: Column<any>[] = [
    {
      key: "user_name",
      label: "User",
      sortable: true,
      render: (payment) => <span className="font-medium text-primary-900">{payment.user_name}</span>,
    },
    {
      key: "tier",
      label: "Tier",
      sortable: true,
      render: (payment) => <span className="capitalize">{payment.tier}</span>,
    },
    {
      key: "amount",
      label: "Amount",
      sortable: true,
      render: (payment) => <span className="font-mono">&euro;{payment.amount}</span>,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (payment) => (
        <Badge colorClass={STATUS_COLORS[payment.status as keyof typeof STATUS_COLORS]}>
          {payment.status}
        </Badge>
      ),
    },
    {
      key: "date",
      label: "Date",
      sortable: true,
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Payments &amp; Revenue</h1>
        <p className="text-sm text-gray-500 mt-1">
          {mockPayments.length} payment records
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card padding="md">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Revenue</p>
          <p className="text-2xl font-bold text-primary-900 mt-2 font-mono">
            &euro;{summary.revenue.toLocaleString()}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Completed</p>
          <p className="text-2xl font-bold text-emerald-600 mt-2">{summary.completed}</p>
        </Card>
        <Card padding="md">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Refunded</p>
          <p className="text-2xl font-bold text-red-600 mt-2">{summary.refunded}</p>
        </Card>
        <Card padding="md">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Pending</p>
          <p className="text-2xl font-bold text-yellow-600 mt-2">{summary.pending}</p>
        </Card>
      </div>

      {/* Payments table */}
      <Card padding="sm">
        <AdminTable
          columns={columns}
          data={mockPayments}
          searchable
          searchPlaceholder="Search by user..."
          searchKeys={["user_name"]}
          emptyMessage="No payments found"
        />
      </Card>
    </div>
  );
}
