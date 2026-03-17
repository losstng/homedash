import type { ApplicationStatus } from "@/types";

// Dashboard widget mock data — centralized here instead of inline in each widget

export const mockDashboardApplications = [
  { id: "app-1", listing_title: "Bright 2-room apartment in Prenzlauer Berg", listing_rent_warm: 950, listing_district: "Prenzlauer Berg", listing_city: "Berlin", status: "sent" as ApplicationStatus, sent_at: "2026-02-13" },
  { id: "app-2", listing_title: "Cozy studio near Schanzenviertel", listing_rent_warm: 720, listing_district: "Schanzenviertel", listing_city: "Hamburg", status: "viewed" as ApplicationStatus, sent_at: "2026-02-12" },
  { id: "app-3", listing_title: "Spacious 3-room flat in Schwabing", listing_rent_warm: 1450, listing_district: "Schwabing", listing_city: "Munich", status: "responded" as ApplicationStatus, sent_at: "2026-02-10" },
  { id: "app-4", listing_title: "Modern apartment near Kreuzberg", listing_rent_warm: 890, listing_district: "Kreuzberg", listing_city: "Berlin", status: "draft" as ApplicationStatus, sent_at: null },
];

export const mockDashboardMatches = [
  { id: "match-1", listing_title: "Sunny 2-room apartment near Volkspark", listing_district: "Friedrichshain", listing_city: "Berlin", listing_rent_warm: 920, relevance_score: 0.94, match_reasons: ["Budget match", "Preferred district", "Available now"], created_at: "2026-02-14" },
  { id: "match-2", listing_title: "Renovated flat with balcony", listing_district: "Neukölln", listing_city: "Berlin", listing_rent_warm: 850, relevance_score: 0.87, match_reasons: ["Budget match", "Size match"], created_at: "2026-02-14" },
  { id: "match-3", listing_title: "Charming studio in Eimsbüttel", listing_district: "Eimsbüttel", listing_city: "Hamburg", listing_rent_warm: 680, relevance_score: 0.72, match_reasons: ["Budget match"], created_at: "2026-02-13" },
];

export const mockDashboardSaved = [
  { id: "listing-5", title: "Renovated Altbau in Friedrichshain", district: "Friedrichshain", city: "Berlin", rent_warm: 1100, sqm: 65, rooms: 2, scam_score: 0.15, saved_at: "2026-02-14" },
  { id: "listing-12", title: "Quiet flat near Alster", district: "Eppendorf", city: "Hamburg", rent_warm: 980, sqm: 55, rooms: 2, scam_score: 0.08, saved_at: "2026-02-13" },
  { id: "listing-20", title: "WG room in Maxvorstadt", district: "Maxvorstadt", city: "Munich", rent_warm: 620, sqm: 18, rooms: 1, scam_score: 0.42, saved_at: "2026-02-12" },
];

export const mockDashboardStats = [
  { label: "New Listings Today", value: 24, subtitle: "In your criteria", trend: { value: "12%", positive: true } },
  { label: "Applications Pending", value: 3, subtitle: "Awaiting response" },
  { label: "Match Rate", value: "78%", subtitle: "Based on your profile", trend: { value: "5%", positive: true } },
  { label: "Saved Listings", value: 7, subtitle: "2 expiring soon" },
];
