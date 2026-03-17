"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { mockAdminUsers } from "@/mocks/admin";
import { TIER_COLORS, STATUS_DOT_COLORS } from "@/config/colors";
import AdminTable, { Column } from "@/components/admin/AdminTable";

export default function AdminUsersPage() {
  const [showSuspendDialog, setShowSuspendDialog] = useState(false);
  const [userToSuspend, setUserToSuspend] = useState<{ id: string; name: string } | null>(null);
  const [suspendLoading, setSuspendLoading] = useState(false);

  const handleSuspendClick = (userId: string, userName: string) => {
    setUserToSuspend({ id: userId, name: userName });
    setShowSuspendDialog(true);
  };

  const confirmSuspend = async () => {
    setSuspendLoading(true);
    // Mock suspend — will be replaced with Firestore update
    await new Promise((r) => setTimeout(r, 1000));
    setSuspendLoading(false);
    setShowSuspendDialog(false);
    setUserToSuspend(null);
    // In production, this would update Firestore and refresh the user list
  };

  const columns: Column<any>[] = [
    {
      key: "name",
      label: "Name",
      sortable: true,
      render: (user) => <span className="font-medium text-primary-900">{user.name}</span>,
    },
    {
      key: "email",
      label: "Email",
      sortable: true,
    },
    {
      key: "tier",
      label: "Tier",
      sortable: true,
      render: (user) => (
        <Badge colorClass={TIER_COLORS[user.tier as keyof typeof TIER_COLORS]}>
          {user.tier}
        </Badge>
      ),
    },
    {
      key: "applications_count",
      label: "Applications",
      sortable: true,
      render: (user) => <span className="font-mono">{user.applications_count}</span>,
    },
    {
      key: "signup_date",
      label: "Signup Date",
      sortable: true,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (user) => (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium">
          <span
            className={`h-2 w-2 rounded-full ${
              user.status === "active" ? STATUS_DOT_COLORS.active : STATUS_DOT_COLORS.suspended
            }`}
          />
          <span className={user.status === "active" ? "text-emerald-700" : "text-red-700"}>
            {user.status === "active" ? "Active" : "Suspended"}
          </span>
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (user) =>
        user.status === "active" ? (
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleSuspendClick(user.id, user.name)}
          >
            Suspend
          </Button>
        ) : (
          <Button variant="outline" size="sm">
            Activate
          </Button>
        ),
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">User Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          {mockAdminUsers.length} registered users
        </p>
      </div>

      <Card padding="sm">
        <AdminTable
          columns={columns}
          data={mockAdminUsers}
          searchable
          searchPlaceholder="Search by name or email..."
          searchKeys={["name", "email"]}
          emptyMessage="No users found"
        />
      </Card>

      {/* Suspend User Confirmation */}
      <ConfirmDialog
        isOpen={showSuspendDialog}
        onClose={() => {
          setShowSuspendDialog(false);
          setUserToSuspend(null);
        }}
        onConfirm={confirmSuspend}
        title="Suspend user?"
        message={userToSuspend ? `${userToSuspend.name} will lose access to their account.` : "This user will lose access to their account."}
        confirmLabel="Suspend"
        cancelLabel="Cancel"
        variant="danger"
        loading={suspendLoading}
      />
    </div>
  );
}
