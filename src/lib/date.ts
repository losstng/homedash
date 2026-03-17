/**
 * Date and time formatting utilities
 * Centralized to ensure consistent date handling across the app
 */

/**
 * Returns a human-readable relative time string
 * Examples: "Just now", "5m ago", "3h ago", "2d ago"
 */
export function timeAgo(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "1d ago";
  return `${diffDays}d ago`;
}

/**
 * Returns a compact relative date string for match cards
 * Examples: "Today", "Yesterday", "5d ago"
 */
export function daysAgo(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const days = Math.floor(
    (Date.now() - dateObj.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days}d ago`;
}

/**
 * Returns a short absolute date string
 * Format: "Jan 15, 2026"
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

/**
 * Returns a short date string without year (for recent dates)
 * Format: "Jan 15"
 */
export function formatShortDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric"
  });
}

/**
 * Returns date and time string
 * Format: "Jan 15, 2026 09:42"
 */
export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
