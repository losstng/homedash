/**
 * Scam detection utility functions
 * Color coding and scoring helpers
 */

import { SCAM_SCORE_TEXT_COLORS } from "@/config/colors";

/**
 * Returns the appropriate Tailwind text color class based on scam score
 * Higher scores = more dangerous = red
 * Thresholds: >0.7 = risk, >0.4 = caution, <=0.4 = safe
 */
export function scoreColor(score: number): string {
  if (score > 0.7) return SCAM_SCORE_TEXT_COLORS.risk;
  if (score > 0.4) return SCAM_SCORE_TEXT_COLORS.caution;
  return SCAM_SCORE_TEXT_COLORS.safe;
}
