import { useAuth } from "@/hooks/useAuth";
import { TIER_LIMITS } from "@/config/subscription";
import type { SubscriptionTier } from "@/types";

export function useSubscription() {
  const { profile } = useAuth();
  // C4: Default to 'standard' so demo users aren't blocked by free tier limits
  const tier: SubscriptionTier = profile?.subscription_tier || "standard";
  const limits = TIER_LIMITS[tier];

  // Mock usage count — will be replaced with real Firestore query
  const applicationsUsed = 2;

  return {
    tier,
    limits,
    applicationsUsed,
    applicationsRemaining: Math.max(0, limits.maxApplications - applicationsUsed),
    canCreateApplication: applicationsUsed < limits.maxApplications,
    isFreeTier: tier === "free",
    isPaidTier: tier !== "free",
  };
}
