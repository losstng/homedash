"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label?: string;
  showPercent?: boolean;
  color?: "primary" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  className?: string;
}

export default function ProgressBar({
  value,
  label,
  showPercent = false,
  color = "primary",
  size = "md",
  className,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  const colorClasses = {
    primary: "bg-primary-500",
    success: "bg-success",
    warning: "bg-yellow-500",
    danger: "bg-danger",
  };

  const heightClasses = {
    sm: "h-1",
    md: "h-2",
  };

  return (
    <div className={cn("w-full", className)}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-1">
          {label && <span className="text-sm text-gray-600">{label}</span>}
          {showPercent && <span className="text-xs text-gray-500 font-medium">{clampedValue.toFixed(0)}%</span>}
        </div>
      )}
      <div className={cn("bg-gray-200 rounded-full overflow-hidden", heightClasses[size])}>
        <div
          className={cn("rounded-full transition-all duration-300 ease-out", colorClasses[color], heightClasses[size])}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
