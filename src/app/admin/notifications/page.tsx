"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockNotificationTemplates } from "@/mocks/admin";
import { CHANNEL_COLORS } from "@/config/colors";

const deliveryStats = [
  { label: "Total Sent", value: "5,870" },
  { label: "Open Rate", value: "72%" },
  { label: "Click Rate", value: "34%" },
];

export default function NotificationManagementPage() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState<"push" | "email" | "both">("push");

  const handleSendBroadcast = () => {
    const userCount = 1247; // From mockAdminStats
    alert(`Broadcast sent to ${userCount} users`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Notification Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          Send broadcasts, manage templates, and track delivery
        </p>
      </div>

      {/* Send Broadcast */}
      <Card padding="md" className="mb-6">
        <p className="text-sm font-semibold text-primary-900 mb-4">Send Broadcast</p>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Notification title"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-primary-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Notification message"
              rows={3}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-primary-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Channel</label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value as "push" | "email" | "both")}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="push">Push</option>
              <option value="email">Email</option>
              <option value="both">Both</option>
            </select>
          </div>
          <Button variant="primary" size="sm" onClick={handleSendBroadcast}>
            Send
          </Button>
        </div>
      </Card>

      {/* Templates */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-primary-900 mb-3">Templates</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockNotificationTemplates.map((tpl) => (
            <Card key={tpl.id} padding="md">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-primary-900">{tpl.name}</p>
                <Badge colorClass={CHANNEL_COLORS[tpl.channel as keyof typeof CHANNEL_COLORS]}>
                  {tpl.channel}
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mb-1">
                Trigger: <span className="font-mono">{tpl.trigger}</span>
              </p>
              <p className="text-xs text-gray-500">Last sent: {tpl.last_sent}</p>
              <p className="text-xs text-gray-500">
                Delivery count:{" "}
                <span className="font-mono font-medium text-primary-900">
                  {tpl.delivery_count.toLocaleString()}
                </span>
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Delivery Stats */}
      <Card padding="md">
        <p className="text-sm font-semibold text-primary-900 mb-4">Delivery Stats</p>
        <div className="space-y-3">
          {deliveryStats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between text-sm border-b border-gray-100 pb-3 last:border-0 last:pb-0"
            >
              <p className="text-gray-500">{stat.label}</p>
              <p className="font-bold text-primary-900 font-mono">{stat.value}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
