import type { SubscriptionTier } from "@/types";

// --- Tier Limits (access control) ---

export interface SubscriptionLimits {
  maxApplications: number;
  canBatchApply: boolean;
  maxSavedListings: number;
  hasPriorityNotifications: boolean;
  hasNegotiationSupport: boolean;
  hasPriorityScraping: boolean;
}

export const TIER_LIMITS: Record<SubscriptionTier, SubscriptionLimits> = {
  free: {
    maxApplications: 3,
    canBatchApply: false,
    maxSavedListings: 10,
    hasPriorityNotifications: false,
    hasNegotiationSupport: false,
    hasPriorityScraping: false,
  },
  standard: {
    maxApplications: Infinity,
    canBatchApply: true,
    maxSavedListings: Infinity,
    hasPriorityNotifications: true,
    hasNegotiationSupport: false,
    hasPriorityScraping: false,
  },
  premium: {
    maxApplications: Infinity,
    canBatchApply: true,
    maxSavedListings: Infinity,
    hasPriorityNotifications: true,
    hasNegotiationSupport: true,
    hasPriorityScraping: true,
  },
};

// --- Tier Display Info (UI) ---

export interface TierInfo {
  tier: SubscriptionTier;
  name: string;
  price: string;
  priceDetail: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
}

export const TIERS: TierInfo[] = [
  {
    tier: "free",
    name: "Free",
    price: "€0",
    priceDetail: "forever",
    description: "Get started with basic apartment search",
    features: [
      "Browse all listings",
      `${TIER_LIMITS.free.maxApplications} AI-generated applications`,
      "Basic search & filters",
      "Scam score visibility",
      `Save up to ${TIER_LIMITS.free.maxSavedListings} listings`,
    ],
    highlighted: false,
  },
  {
    tier: "standard",
    name: "Standard",
    price: "€99",
    priceDetail: "per month",
    description: "For active apartment hunters",
    features: [
      "Everything in Free",
      "Unlimited AI applications",
      "Batch apply (up to 20)",
      "Priority match notifications",
      "Application tracking dashboard",
      "Email + push notifications",
    ],
    highlighted: true,
    badge: "Most Popular",
  },
  {
    tier: "premium",
    name: "Premium",
    price: "€249",
    priceDetail: "per month",
    description: "Maximum advantage in competitive markets",
    features: [
      "Everything in Standard",
      "AI negotiation support",
      "Priority listing scraping",
      "Dedicated support",
      "Document preparation assistant",
      "Landlord response insights",
      "Custom match tuning",
    ],
    highlighted: false,
  },
];

// --- Dashboard-friendly tier config ---

export const TIER_DISPLAY: Record<SubscriptionTier, { label: string; color: string; features: string[] }> = {
  free: {
    label: "Free",
    color: "bg-gray-100 text-gray-700",
    features: [
      `${TIER_LIMITS.free.maxApplications} AI applications`,
      "View listings",
      "Basic search",
    ],
  },
  standard: {
    label: "Standard",
    color: "bg-accent-500 text-white",
    features: ["Unlimited applications", "Batch apply (20)", "Priority notifications"],
  },
  premium: {
    label: "Premium",
    color: "bg-primary-900 text-white",
    features: ["Everything in Standard", "Negotiation support", "Priority scraping"],
  },
};

export function getUpgradePrice(): string {
  const standard = TIERS.find((t) => t.tier === "standard");
  return standard?.price ?? "€99";
}
