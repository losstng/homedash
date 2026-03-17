import type { Match, MatchAction } from "@/types";

export interface MockMatchWithListing extends Match {
  listing_title: string;
  listing_rent_warm: number;
  listing_district: string;
  listing_city: string;
  listing_sqm: number;
  listing_rooms: number;
  listing_type: string;
  match_reason_tags: string[];
}

export function generateMockMatches(): MockMatchWithListing[] {
  return [
    {
      id: "match-1", userId: "mock-user", listingId: "seed-1", relevance_score: 0.94,
      match_reasons: { budget: "Within €500-1200 range", district: "Mitte is a preferred district", availability: "Available within move-in window" },
      user_action: null, created_at: new Date("2026-02-14"),
      listing_title: "2-Room Apartment in Mitte", listing_rent_warm: 960, listing_district: "Mitte", listing_city: "Berlin",
      listing_sqm: 55, listing_rooms: 2, listing_type: "apartment", match_reason_tags: ["Budget match", "Preferred district", "Available now"],
    },
    {
      id: "match-2", userId: "mock-user", listingId: "seed-3", relevance_score: 0.91,
      match_reasons: { budget: "Well under budget ceiling", size: "60 m² fits requirements", district: "Friedrichshain preferred" },
      user_action: null, created_at: new Date("2026-02-14"),
      listing_title: "Sunny 2-room near Volkspark", listing_rent_warm: 920, listing_district: "Friedrichshain", listing_city: "Berlin",
      listing_sqm: 60, listing_rooms: 2, listing_type: "apartment", match_reason_tags: ["Budget match", "Size match", "Preferred district"],
    },
    {
      id: "match-3", userId: "mock-user", listingId: "seed-5", relevance_score: 0.87,
      match_reasons: { budget: "Affordable at €850", area: "Neukölln is trendy and well-connected" },
      user_action: null, created_at: new Date("2026-02-14"),
      listing_title: "Renovated Flat with Balcony", listing_rent_warm: 850, listing_district: "Neukölln", listing_city: "Berlin",
      listing_sqm: 48, listing_rooms: 2, listing_type: "apartment", match_reason_tags: ["Budget match", "Good transport"],
    },
    {
      id: "match-4", userId: "mock-user", listingId: "seed-7", relevance_score: 0.82,
      match_reasons: { budget: "Within budget", city: "Munich option for comparison" },
      user_action: "saved" as MatchAction, created_at: new Date("2026-02-13"),
      listing_title: "Studio in Schwabing", listing_rent_warm: 890, listing_district: "Schwabing", listing_city: "Munich",
      listing_sqm: 32, listing_rooms: 1, listing_type: "studio", match_reason_tags: ["Budget match", "Central location"],
    },
    {
      id: "match-5", userId: "mock-user", listingId: "seed-4", relevance_score: 0.78,
      match_reasons: { budget: "Affordable WG option", social: "Good for networking" },
      user_action: null, created_at: new Date("2026-02-13"),
      listing_title: "WG Room in Prenzlauer Berg", listing_rent_warm: 720, listing_district: "Prenzlauer Berg", listing_city: "Berlin",
      listing_sqm: 18, listing_rooms: 1, listing_type: "wg_room", match_reason_tags: ["Budget match", "Popular area"],
    },
    {
      id: "match-6", userId: "mock-user", listingId: "seed-10", relevance_score: 0.74,
      match_reasons: { budget: "Under budget", city: "Hamburg alternative" },
      user_action: "saved" as MatchAction, created_at: new Date("2026-02-12"),
      listing_title: "2-Room in Eimsbüttel", listing_rent_warm: 980, listing_district: "Eimsbüttel", listing_city: "Hamburg",
      listing_sqm: 52, listing_rooms: 2, listing_type: "apartment", match_reason_tags: ["Budget match", "Quiet neighborhood"],
    },
    {
      id: "match-7", userId: "mock-user", listingId: "seed-2", relevance_score: 0.69,
      match_reasons: { size: "Spacious 3-room", area: "Kreuzberg is vibrant" },
      user_action: "dismissed" as MatchAction, created_at: new Date("2026-02-12"),
      listing_title: "3-Room Apartment in Kreuzberg", listing_rent_warm: 1150, listing_district: "Kreuzberg", listing_city: "Berlin",
      listing_sqm: 75, listing_rooms: 3, listing_type: "apartment", match_reason_tags: ["Size match", "Vibrant area"],
    },
    {
      id: "match-8", userId: "mock-user", listingId: "seed-8", relevance_score: 0.65,
      match_reasons: { budget: "Budget stretch but possible", location: "Premium location" },
      user_action: "applied" as MatchAction, created_at: new Date("2026-02-11"),
      listing_title: "Modern Flat in Maxvorstadt", listing_rent_warm: 1100, listing_district: "Maxvorstadt", listing_city: "Munich",
      listing_sqm: 45, listing_rooms: 2, listing_type: "apartment", match_reason_tags: ["Premium location", "Modern finishes"],
    },
  ];
}
