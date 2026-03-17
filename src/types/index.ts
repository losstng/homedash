// Core entity types based on PRD Section 3

export type City = "berlin" | "hamburg" | "munich";
export type ListingType = "apartment" | "wg_room" | "studio";
export type SubscriptionTier = "free" | "standard" | "premium";
export type ApplicationStatus = "draft" | "sent" | "viewed" | "responded" | "rejected" | "accepted";
export type MatchAction = "saved" | "dismissed" | "applied" | null;
export type SourcePlatform = "immoscout" | "wg_gesucht" | "idealista";
export type LanguagePreference = "en";
export type DocumentType = "schufa" | "id_scan" | "income_proof" | "employer_letter" | "other";

export interface UserDocument {
  id: string;
  userId: string;
  type: DocumentType;
  file_name: string;
  storage_path: string;
  uploaded_at: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  photoURL?: string;
  language_preference: LanguagePreference;
  nationality: string;
  relocation_city: City;
  budget_min: number;
  budget_max: number;
  move_in_date: string;
  preferred_districts: string[];
  documents: UserDocument[];
  subscription_tier: SubscriptionTier;
  stripe_customer_id: string | null;
  profile_completeness_score: number;
  role?: UserRole;
  created_at: Date;
  updated_at: Date;
}

export interface Listing {
  id: string;
  source_platform: SourcePlatform;
  source_url: string;
  title: string;
  description_raw: string;
  description_summary: string;
  address: string;
  lat: number;
  lng: number;
  city: City;
  district: string;
  rent_cold: number;
  rent_warm: number;
  deposit: number;
  sqm: number;
  rooms: number;
  available_from: string;
  listing_type: ListingType;
  scam_score: number;
  is_active: boolean;
  first_seen_at: Date;
  last_seen_at: Date;
  images: string[];
}

export interface Application {
  id: string;
  userId: string;
  listingId: string;
  listing_title: string;
  listing_rent_warm: number;
  listing_district: string;
  listing_city: string;
  generated_text_de: string;
  generated_text_en: string;
  status: ApplicationStatus;
  sent_at: Date | null;
  landlord_response: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Match {
  id: string;
  userId: string;
  listingId: string;
  relevance_score: number;
  match_reasons: Record<string, string>;
  user_action: MatchAction;
  created_at: Date;
}

// Notification types (PRD Section 4.6)

export type NotificationType =
  | "new_match"
  | "application_status"
  | "listing_expired"
  | "listing_removed"
  | "payment_confirmation"
  | "system";

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  href?: string;
  is_read: boolean;
  created_at: Date;
}

export interface NotificationPreference {
  type: NotificationType;
  label: string;
  description: string;
  channels: { push: boolean; email: boolean };
}

// Admin types

export type UserRole = "user" | "admin" | "super_admin";

export interface AdminStats {
  label: string;
  value: string | number;
  subtitle: string;
  trend?: { value: string; positive: boolean };
}

export interface ScrapingJob {
  id: string;
  platform: SourcePlatform;
  status: "running" | "completed" | "failed" | "scheduled";
  listings_found: number;
  last_run: Date;
  next_run: Date;
}

export interface ScamReport {
  id: string;
  listingId: string;
  listing_title: string;
  scam_score: number;
  reported_at: Date;
  status: "pending" | "confirmed_scam" | "cleared";
  reason: string;
}
