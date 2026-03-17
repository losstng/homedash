/**
 * Notification utility functions
 * Centralized styling and labeling for notification types
 */

import type { NotificationType } from "@/types";

// Re-export date utilities commonly used with notifications
export { timeAgo } from "./date";

/**
 * Returns the Tailwind background color class for a notification type
 */
export function getTypeColor(type: NotificationType): string {
  switch (type) {
    case "new_match":
      return "bg-accent-500";
    case "application_status":
      return "bg-primary-500";
    case "listing_expired":
      return "bg-warning";
    case "listing_removed":
      return "bg-danger";
    case "payment_confirmation":
      return "bg-success";
    case "system":
      return "bg-gray-400";
    default:
      return "bg-gray-400";
  }
}

/**
 * Returns a human-readable label for a notification type
 */
export function getTypeLabel(type: NotificationType): string {
  switch (type) {
    case "new_match":
      return "Match";
    case "application_status":
      return "Application";
    case "listing_expired":
      return "Expired";
    case "listing_removed":
      return "Removed";
    case "payment_confirmation":
      return "Payment";
    case "system":
      return "System";
    default:
      return "Other";
  }
}
