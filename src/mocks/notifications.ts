import type { Notification, NotificationPreference } from "@/types";

export function generateMockNotifications(): Notification[] {
  const now = new Date();
  return [
    {
      id: "notif-1",
      userId: "mock-user-1",
      type: "new_match",
      title: "New match in Kreuzberg",
      body: "A 2-room apartment (€850 warm) matches your criteria — 92% relevance.",
      href: "/matches",
      is_read: false,
      created_at: new Date(now.getTime() - 15 * 60 * 1000),
    },
    {
      id: "notif-2",
      userId: "mock-user-1",
      type: "application_status",
      title: "Application viewed",
      body: "Your application for Mitte Studio was viewed by the landlord.",
      href: "/applications/mock-app-1",
      is_read: false,
      created_at: new Date(now.getTime() - 2 * 60 * 60 * 1000),
    },
    {
      id: "notif-3",
      userId: "mock-user-1",
      type: "new_match",
      title: "3 new matches in Hamburg",
      body: "New listings in Eimsbüttel and Altona match your budget and preferences.",
      href: "/matches",
      is_read: false,
      created_at: new Date(now.getTime() - 5 * 60 * 60 * 1000),
    },
    {
      id: "notif-4",
      userId: "mock-user-1",
      type: "application_status",
      title: "Landlord responded",
      body: "You received a response for your Schwabing apartment application.",
      href: "/applications/mock-app-3",
      is_read: true,
      created_at: new Date(now.getTime() - 24 * 60 * 60 * 1000),
    },
    {
      id: "notif-5",
      userId: "mock-user-1",
      type: "listing_expired",
      title: "Saved listing expired",
      body: "The 3-room apartment in Prenzlauer Berg is no longer available.",
      href: "/saved",
      is_read: true,
      created_at: new Date(now.getTime() - 36 * 60 * 60 * 1000),
    },
    {
      id: "notif-6",
      userId: "mock-user-1",
      type: "payment_confirmation",
      title: "Payment confirmed",
      body: "Your Standard Search Pass (€99) is now active for 30 days.",
      href: "/pricing",
      is_read: true,
      created_at: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      id: "notif-7",
      userId: "mock-user-1",
      type: "listing_removed",
      title: "Listing removed",
      body: "A listing you applied to in Friedrichshain was removed by the landlord.",
      href: "/applications",
      is_read: true,
      created_at: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
    },
    {
      id: "notif-8",
      userId: "mock-user-1",
      type: "system",
      title: "Welcome to HomeDash",
      body: "Complete your profile to get better matches and generate stronger applications.",
      href: "/onboarding",
      is_read: true,
      created_at: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    },
  ];
}

export function generateMockNotificationPreferences(): NotificationPreference[] {
  return [
    {
      type: "new_match",
      label: "New match alerts",
      description: "When new listings match your search preferences",
      channels: { push: true, email: true },
    },
    {
      type: "application_status",
      label: "Application updates",
      description: "Status changes on your sent applications (viewed, responded, etc.)",
      channels: { push: true, email: true },
    },
    {
      type: "listing_expired",
      label: "Listing expiration",
      description: "When saved listings are about to expire or become unavailable",
      channels: { push: true, email: false },
    },
    {
      type: "listing_removed",
      label: "Listing removal",
      description: "When a listing you applied to or saved is removed",
      channels: { push: true, email: false },
    },
    {
      type: "payment_confirmation",
      label: "Payment & billing",
      description: "Payment receipts and subscription renewal reminders",
      channels: { push: false, email: true },
    },
  ];
}
