import type { AdminStats, ScrapingJob, ScamReport } from "@/types";

// --- Admin Dashboard Recent Activity ---

export const recentActivity = [
  { text: "New user signup: Elena Petrova", date: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  { text: "Scam report flagged: Bright 2-room in Mitte", date: new Date(Date.now() - 3 * 60 * 60 * 1000) },
  { text: "Payment received: \u20AC249 from Lena M\u00FCller", date: new Date(Date.now() - 5 * 60 * 60 * 1000) },
  { text: "Application generated for Marco Rossi", date: new Date(Date.now() - 6 * 60 * 60 * 1000) },
  { text: "Scraping completed: ImmoScout24 (142 listings)", date: new Date(Date.now() - 8 * 60 * 60 * 1000) },
  { text: "User upgraded to Premium: Anna Schmidt", date: new Date(Date.now() - 12 * 60 * 60 * 1000) },
];

// --- Admin Dashboard Stats ---

export const mockAdminStats: AdminStats[] = [
  { label: "Total Users", value: 1247, subtitle: "Registered accounts", trend: { value: "+8%", positive: true } },
  { label: "Active Listings", value: 3842, subtitle: "Across 3 cities", trend: { value: "+12%", positive: true } },
  { label: "Applications Sent", value: 892, subtitle: "This month", trend: { value: "+23%", positive: true } },
  { label: "Monthly Revenue", value: "€18,450", subtitle: "Feb 2026", trend: { value: "+15%", positive: true } },
];

// --- Admin User List ---

export interface MockAdminUser {
  id: string;
  name: string;
  email: string;
  tier: "free" | "standard" | "premium";
  applications_count: number;
  signup_date: string;
  status: "active" | "suspended";
}

export const mockAdminUsers: MockAdminUser[] = [
  { id: "u-1", name: "Anna Schmidt", email: "anna@example.com", tier: "premium", applications_count: 28, signup_date: "2026-01-05", status: "active" },
  { id: "u-2", name: "Marco Rossi", email: "marco@example.com", tier: "standard", applications_count: 14, signup_date: "2026-01-12", status: "active" },
  { id: "u-3", name: "Sophie Chen", email: "sophie@example.com", tier: "free", applications_count: 3, signup_date: "2026-01-20", status: "active" },
  { id: "u-4", name: "James Wilson", email: "james@example.com", tier: "standard", applications_count: 9, signup_date: "2026-01-28", status: "active" },
  { id: "u-5", name: "Lena Müller", email: "lena@example.com", tier: "premium", applications_count: 31, signup_date: "2026-02-01", status: "active" },
  { id: "u-6", name: "David Park", email: "david@example.com", tier: "free", applications_count: 1, signup_date: "2026-02-05", status: "suspended" },
  { id: "u-7", name: "Elena Petrova", email: "elena@example.com", tier: "standard", applications_count: 7, signup_date: "2026-02-08", status: "active" },
  { id: "u-8", name: "Tom Baker", email: "tom@example.com", tier: "free", applications_count: 2, signup_date: "2026-02-10", status: "active" },
];

// --- Scraping Jobs ---

export const mockScrapingJobs: ScrapingJob[] = [
  { id: "sj-1", platform: "immoscout", status: "completed", listings_found: 142, last_run: new Date("2026-02-15T10:00:00"), next_run: new Date("2026-02-15T10:15:00") },
  { id: "sj-2", platform: "wg_gesucht", status: "running", listings_found: 0, last_run: new Date("2026-02-15T09:45:00"), next_run: new Date("2026-02-15T10:00:00") },
  { id: "sj-3", platform: "idealista", status: "scheduled", listings_found: 87, last_run: new Date("2026-02-15T09:00:00"), next_run: new Date("2026-02-15T10:00:00") },
];

// --- Scam Reports ---

export const mockScamReports: ScamReport[] = [
  { id: "sr-1", listingId: "l-42", listing_title: "Bright 2-room in Mitte — No Deposit!", scam_score: 0.82, reported_at: new Date("2026-02-14T14:30:00"), status: "pending", reason: "No deposit required, urgency language, wire transfer requested" },
  { id: "sr-2", listingId: "l-67", listing_title: "Luxury Studio Kreuzberg €400 warm", scam_score: 0.71, reported_at: new Date("2026-02-14T10:15:00"), status: "pending", reason: "Price significantly below district average" },
  { id: "sr-3", listingId: "l-89", listing_title: "3-room Schwabing from abroad", scam_score: 0.65, reported_at: new Date("2026-02-13T16:45:00"), status: "confirmed_scam", reason: "Landlord claims to be abroad, requests advance payment" },
  { id: "sr-4", listingId: "l-12", listing_title: "Cozy flat near Hbf", scam_score: 0.45, reported_at: new Date("2026-02-12T09:00:00"), status: "cleared", reason: "Duplicate listing with different contact info — verified as legitimate by owner" },
];

// --- Payment Overview ---

export interface MockPaymentRecord {
  id: string;
  user_name: string;
  tier: "standard" | "premium";
  amount: number;
  status: "completed" | "refunded" | "pending";
  date: string;
}

export const mockPayments: MockPaymentRecord[] = [
  { id: "pay-1", user_name: "Lena Müller", tier: "premium", amount: 249, status: "completed", date: "2026-02-14" },
  { id: "pay-2", user_name: "Marco Rossi", tier: "standard", amount: 99, status: "completed", date: "2026-02-13" },
  { id: "pay-3", user_name: "James Wilson", tier: "standard", amount: 99, status: "completed", date: "2026-02-12" },
  { id: "pay-4", user_name: "Anna Schmidt", tier: "premium", amount: 249, status: "completed", date: "2026-02-10" },
  { id: "pay-5", user_name: "David Park", tier: "standard", amount: 99, status: "refunded", date: "2026-02-08" },
  { id: "pay-6", user_name: "Elena Petrova", tier: "standard", amount: 99, status: "completed", date: "2026-02-07" },
];

// --- AI / LLM Stats ---

export interface MockAIStats {
  label: string;
  value: string | number;
  subtitle: string;
}

export const mockAIStats: MockAIStats[] = [
  { label: "Applications Generated", value: 892, subtitle: "This month" },
  { label: "Total Tokens Used", value: "2.4M", subtitle: "Input + output" },
  { label: "Avg. Latency", value: "4.2s", subtitle: "Per application" },
  { label: "Error Rate", value: "0.3%", subtitle: "API failures" },
  { label: "Scam Detections", value: 47, subtitle: "Flagged this month" },
  { label: "Model", value: "Sonnet 4.5", subtitle: "Primary model" },
];

// --- Prompt Templates ---

export interface MockPromptTemplate {
  id: string;
  name: string;
  model: string;
  version: string;
  last_modified: string;
  description: string;
}

export const mockPromptTemplates: MockPromptTemplate[] = [
  { id: "pt-1", name: "Application Generation", model: "claude-sonnet-4-5", version: "v2.3", last_modified: "2026-02-10", description: "Generates German rental application letters from user profile + listing details" },
  { id: "pt-2", name: "Scam Detection", model: "claude-sonnet-4-5", version: "v1.8", last_modified: "2026-02-08", description: "Scores listings for scam probability using heuristic + LLM analysis" },
  { id: "pt-3", name: "Listing Summary", model: "claude-haiku-4-5", version: "v1.2", last_modified: "2026-01-25", description: "Generates concise summaries for listing detail pages" },
  { id: "pt-4", name: "Match Reasoning", model: "claude-haiku-4-5", version: "v1.0", last_modified: "2026-01-20", description: "Explains why a listing matches a user profile" },
];

// --- Subscription Overview ---

export interface MockSubscriptionOverview {
  tier: "free" | "standard" | "premium";
  count: number;
  revenue: number;
}

export const mockSubscriptionOverview: MockSubscriptionOverview[] = [
  { tier: "free", count: 894, revenue: 0 },
  { tier: "standard", count: 285, revenue: 28215 },
  { tier: "premium", count: 68, revenue: 16932 },
];

// --- Platform Adapters ---

export interface MockPlatformAdapter {
  id: string;
  name: string;
  platform_id: string;
  enabled: boolean;
  listings_count: number;
  last_scrape: string;
  status: "healthy" | "degraded" | "offline";
}

export const mockPlatformAdapters: MockPlatformAdapter[] = [
  { id: "pa-1", name: "ImmoScout24", platform_id: "immoscout", enabled: true, listings_count: 1854, last_scrape: "2026-02-15T10:00:00", status: "healthy" },
  { id: "pa-2", name: "WG-Gesucht", platform_id: "wg_gesucht", enabled: true, listings_count: 1247, last_scrape: "2026-02-15T09:45:00", status: "healthy" },
  { id: "pa-3", name: "Idealista", platform_id: "idealista", enabled: true, listings_count: 741, last_scrape: "2026-02-15T09:00:00", status: "degraded" },
];

// --- GDPR Requests ---

export interface MockGDPRRequest {
  id: string;
  user_name: string;
  type: "data_export" | "deletion" | "consent_update";
  status: "pending" | "processing" | "completed";
  requested_at: string;
  completed_at: string | null;
}

export const mockGDPRRequests: MockGDPRRequest[] = [
  { id: "gdpr-1", user_name: "David Park", type: "deletion", status: "pending", requested_at: "2026-02-14", completed_at: null },
  { id: "gdpr-2", user_name: "Tom Baker", type: "data_export", status: "processing", requested_at: "2026-02-13", completed_at: null },
  { id: "gdpr-3", user_name: "Sophie Chen", type: "consent_update", status: "completed", requested_at: "2026-02-10", completed_at: "2026-02-10" },
];

// --- Notification Templates (Admin) ---

export interface MockNotificationTemplate {
  id: string;
  name: string;
  channel: "push" | "email" | "both";
  trigger: string;
  last_sent: string;
  delivery_count: number;
}

export const mockNotificationTemplates: MockNotificationTemplate[] = [
  { id: "nt-1", name: "New Match Alert", channel: "both", trigger: "match.created", last_sent: "2026-02-15", delivery_count: 3420 },
  { id: "nt-2", name: "Application Viewed", channel: "push", trigger: "application.viewed", last_sent: "2026-02-15", delivery_count: 892 },
  { id: "nt-3", name: "Payment Receipt", channel: "email", trigger: "payment.completed", last_sent: "2026-02-14", delivery_count: 353 },
  { id: "nt-4", name: "Listing Expired", channel: "push", trigger: "listing.expired", last_sent: "2026-02-14", delivery_count: 1205 },
];
