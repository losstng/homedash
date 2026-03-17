"use client";

import { useState, useMemo } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { generateMockNotifications } from "@/mocks/notifications";
import { timeAgo, getTypeColor, getTypeLabel } from "@/lib/notifications";
import type { Notification } from "@/types";

type FilterTab = "all" | "unread" | "read";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    generateMockNotifications()
  );
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filteredNotifications = useMemo(() => {
    switch (activeTab) {
      case "unread":
        return notifications.filter((n) => !n.is_read);
      case "read":
        return notifications.filter((n) => n.is_read);
      default:
        return notifications;
    }
  }, [notifications, activeTab]);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, is_read: true }))
    );
  };

  const tabs: { key: FilterTab; label: string; count?: number }[] = [
    { key: "all", label: "All", count: notifications.length },
    { key: "unread", label: "Unread", count: unreadCount },
    { key: "read", label: "Read", count: notifications.length - unreadCount },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-900">Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">
            Stay updated on your matches, applications, and account activity.
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
            Mark all as read
          </Button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab.key
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={`ml-1.5 text-xs ${
                  activeTab === tab.key ? "text-gray-500" : "text-gray-400"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification list */}
      <Card padding="sm" className="divide-y divide-gray-100">
        {filteredNotifications.length === 0 ? (
          <EmptyState
            icon="bell"
            title="No notifications"
            description={
              activeTab === "unread"
                ? "You're all caught up! No unread notifications."
                : activeTab === "read"
                ? "No read notifications yet."
                : "You don't have any notifications yet."
            }
          />
        ) : (
          filteredNotifications.map((notification) => (
            <button
              key={notification.id}
              onClick={() => handleMarkRead(notification.id)}
              className={`w-full text-left px-4 py-4 hover:bg-gray-50 transition-colors flex gap-4 items-start ${
                !notification.is_read ? "bg-primary-100/30" : ""
              }`}
            >
              {/* Type indicator */}
              <div className="flex-shrink-0 pt-1">
                <div
                  className={`w-3 h-3 rounded-full ${getTypeColor(
                    notification.type
                  )}`}
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p
                    className={`text-sm ${
                      !notification.is_read
                        ? "font-semibold text-gray-900"
                        : "font-medium text-gray-700"
                    }`}
                  >
                    {notification.title}
                  </p>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      !notification.is_read
                        ? "bg-primary-100 text-primary-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {getTypeLabel(notification.type)}
                  </span>
                </div>
                <p
                  className={`text-sm mt-0.5 ${
                    !notification.is_read ? "text-gray-600" : "text-gray-500"
                  }`}
                >
                  {notification.body}
                </p>
                <p className="text-xs text-gray-400 mt-1.5">
                  {timeAgo(notification.created_at)}
                </p>
              </div>

              {/* Unread dot */}
              {!notification.is_read && (
                <div className="flex-shrink-0 pt-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-500" />
                </div>
              )}
            </button>
          ))
        )}
      </Card>
    </div>
  );
}
