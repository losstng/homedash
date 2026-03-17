"use client";

import Link from "next/link";
import type { Notification } from "@/types";
import { timeAgo, getTypeColor } from "@/lib/notifications";

interface NotificationDropdownProps {
  notifications: Notification[];
  onMarkAllRead: () => void;
  onMarkRead: (id: string) => void;
  onClose: () => void;
}

export default function NotificationDropdown({
  notifications,
  onMarkAllRead,
  onMarkRead,
  onClose,
}: NotificationDropdownProps) {
  const recent = notifications.slice(0, 8);
  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200 z-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900">
          Notifications{unreadCount > 0 && ` (${unreadCount})`}
        </h3>
        {unreadCount > 0 && (
          <button
            onClick={onMarkAllRead}
            className="text-xs text-accent-500 hover:text-primary-700 font-medium transition-colors"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Notification list */}
      <div className="flex-1 overflow-y-auto max-h-[70vh]">
        {recent.length === 0 ? (
          <div className="px-4 py-8 text-center text-sm text-gray-400">
            No notifications yet
          </div>
        ) : (
          recent.map((notification) => (
            <button
              key={notification.id}
              onClick={() => {
                onMarkRead(notification.id);
                onClose();
              }}
              className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                !notification.is_read ? "bg-primary-100/50" : ""
              }`}
            >
              <div className="flex gap-3">
                {/* Type dot */}
                <div className="flex-shrink-0 pt-1.5">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${getTypeColor(
                      notification.type
                    )}`}
                  />
                </div>
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm ${
                      !notification.is_read
                        ? "font-medium text-gray-900"
                        : "text-gray-600"
                    }`}
                  >
                    {notification.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                    {notification.body}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {timeAgo(notification.created_at)}
                  </p>
                </div>
                {/* Unread indicator */}
                {!notification.is_read && (
                  <div className="flex-shrink-0 pt-1.5">
                    <div className="w-2 h-2 rounded-full bg-accent-500" />
                  </div>
                )}
              </div>
            </button>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 px-4 py-2.5">
        <Link
          href="/notifications"
          onClick={onClose}
          className="block text-center text-sm text-accent-500 hover:text-primary-700 font-medium transition-colors"
        >
          View all notifications
        </Link>
      </div>
    </div>
  );
}
