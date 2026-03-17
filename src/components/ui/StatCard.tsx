"use client";

import Link from "next/link";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: React.ReactNode;
  subtitle?: string;
  trend?: { value: string; positive: boolean };
  icon?: React.ReactNode;
  href?: string;
  className?: string;
}

export default function StatCard({ label, value, subtitle, trend, icon, href, className }: StatCardProps) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</h3>
        {icon && <div className="text-gray-400">{icon}</div>}
      </div>
      <div className="flex items-end gap-2 mt-2">
        <p className="text-3xl font-bold text-primary-900">{value}</p>
        {trend && (
          <span
            className={cn(
              "text-xs font-medium mb-1",
              trend.positive ? "text-success" : "text-danger"
            )}
          >
            {trend.positive ? "+" : ""}{trend.value}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </>
  );

  if (href) {
    return (
      <Link href={href}>
        <Card padding="sm" className={cn("hover:shadow-card-hover transition-shadow cursor-pointer", className)}>
          {content}
        </Card>
      </Link>
    );
  }

  return (
    <Card padding="sm" className={className}>
      {content}
    </Card>
  );
}
