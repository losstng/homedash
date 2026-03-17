export interface NavItem {
  href: string;
  label: string;
  icon: string;
  showInNavbar: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "grid", showInNavbar: true },
  { href: "/listings", label: "Listings", icon: "search", showInNavbar: true },
  { href: "/matches", label: "Matches", icon: "sparkles", showInNavbar: false },
  { href: "/saved", label: "Saved", icon: "bookmark", showInNavbar: false },
  { href: "/applications", label: "Applications", icon: "file", showInNavbar: true },
  { href: "/pricing", label: "Pricing", icon: "credit-card", showInNavbar: false },
  { href: "/settings", label: "Settings", icon: "settings", showInNavbar: false },
  { href: "/profile", label: "Profile", icon: "user", showInNavbar: true },
];

export const APP_NAME = "HomeDash";

// Admin navigation (separate sidebar)

export interface AdminNavItem {
  href: string;
  label: string;
  icon: string;
  group: string;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { href: "/admin", label: "Dashboard", icon: "bar-chart", group: "Overview" },
  { href: "/admin/listings", label: "Listings", icon: "search", group: "Content" },
  { href: "/admin/users", label: "Users", icon: "user", group: "Content" },
  { href: "/admin/scraping", label: "Scraping", icon: "refresh", group: "Content" },
  { href: "/admin/scam-review", label: "Scam Review", icon: "shield", group: "Content" },
  { href: "/admin/applications", label: "Applications", icon: "file", group: "Analytics" },
  { href: "/admin/payments", label: "Payments", icon: "credit-card", group: "Analytics" },
  { href: "/admin/ai-monitoring", label: "AI / LLM", icon: "sparkles", group: "AI" },
  { href: "/admin/prompts", label: "Prompts", icon: "edit", group: "AI" },
  { href: "/admin/notifications", label: "Notifications", icon: "bell", group: "System" },
  { href: "/admin/subscriptions", label: "Subscriptions", icon: "credit-card", group: "System" },
  { href: "/admin/gdpr", label: "GDPR", icon: "shield", group: "System" },
  { href: "/admin/platforms", label: "Platforms", icon: "globe", group: "System" },
  { href: "/admin/settings", label: "Settings", icon: "settings", group: "System" },
];
