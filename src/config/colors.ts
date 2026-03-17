/**
 * Centralized color maps for badges and status indicators
 * Used across admin pages and components
 */

// Status colors (used across admin tables)
export const STATUS_COLORS = {
  active: 'bg-emerald-100 text-emerald-700',
  inactive: 'bg-gray-100 text-gray-500',
  pending: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-emerald-100 text-emerald-700',
  failed: 'bg-red-100 text-red-700',
  running: 'bg-blue-100 text-blue-700',
  scheduled: 'bg-yellow-100 text-yellow-700',
  suspended: 'bg-red-100 text-red-700',
  confirmed_scam: 'bg-red-100 text-red-700',
  cleared: 'bg-emerald-100 text-emerald-700',
  refunded: 'bg-red-100 text-red-700',
  processing: 'bg-blue-100 text-blue-700',
} as const;

// Tier colors (subscription/user tiers)
export const TIER_COLORS = {
  free: 'bg-gray-100 text-gray-600',
  standard: 'bg-blue-100 text-blue-700',
  premium: 'bg-purple-100 text-purple-700',
} as const;

// Scam score colors (listings)
export const SCAM_COLORS = {
  safe: 'bg-emerald-100 text-emerald-700',
  caution: 'bg-yellow-100 text-yellow-700',
  risk: 'bg-red-100 text-red-700',
} as const;

// Channel colors (notifications)
export const CHANNEL_COLORS = {
  push: 'bg-blue-100 text-blue-700',
  email: 'bg-purple-100 text-purple-700',
  both: 'bg-emerald-100 text-emerald-700',
  sms: 'bg-emerald-100 text-emerald-700',
} as const;

// GDPR request type colors
export const GDPR_TYPE_COLORS = {
  data_export: 'bg-blue-100 text-blue-700',
  deletion: 'bg-red-100 text-red-700',
  consent_update: 'bg-purple-100 text-purple-700',
} as const;

// Platform status colors
export const PLATFORM_STATUS_COLORS = {
  healthy: 'bg-emerald-500',
  degraded: 'bg-yellow-500',
  offline: 'bg-red-500',
} as const;

// Status dot colors (used with text labels)
export const STATUS_DOT_COLORS = {
  active: 'bg-emerald-500',
  suspended: 'bg-red-500',
  healthy: 'bg-emerald-500',
  degraded: 'bg-yellow-500',
  offline: 'bg-red-500',
} as const;

// Scam score thresholds (centralized)
export const SCAM_THRESHOLDS = {
  safe: 0.2,    // < 0.2 = safe
  caution: 0.5, // 0.2-0.5 = caution, >= 0.5 = risk
} as const;

// Scam score thresholds for admin listings page (higher threshold)
export const ADMIN_SCAM_THRESHOLDS = {
  low: 0.3,     // < 0.3 = low
  medium: 0.6,  // 0.3-0.6 = medium, >= 0.6 = high
} as const;

// Scam score level colors (for score text display)
export const SCAM_SCORE_TEXT_COLORS = {
  safe: 'text-emerald-600',
  caution: 'text-yellow-600',
  risk: 'text-red-600',
} as const;
