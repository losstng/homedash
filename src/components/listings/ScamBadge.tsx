import { cn } from "@/lib/utils";
import { SCAM_THRESHOLDS } from "@/config/colors";

interface ScamBadgeProps {
  score: number;
  size?: "sm" | "md";
}

export default function ScamBadge({ score, size = "sm" }: ScamBadgeProps) {
  const level = score < SCAM_THRESHOLDS.safe ? "low" : score < SCAM_THRESHOLDS.caution ? "medium" : "high";

  const labels = { low: "Safe", medium: "Caution", high: "Risk" };
  const colors = {
    low: "bg-green-100 text-success",
    medium: "bg-yellow-100 text-warning",
    high: "bg-red-100 text-danger",
  };
  const tooltips = {
    low: "Safe: Low risk of scam",
    medium: "Caution: Some warning signs detected",
    high: "Risk: Multiple scam indicators found",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        colors[level],
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      )}
      title={tooltips[level]}
    >
      <span
        className={cn(
          "rounded-full mr-1",
          size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2",
          level === "low" ? "bg-success" : level === "medium" ? "bg-warning" : "bg-danger"
        )}
      />
      {labels[level]}
    </span>
  );
}
