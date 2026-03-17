"use client";

import { mockDashboardStats } from "@/mocks/dashboard";
import StatCard from "@/components/ui/StatCard";
import CountUp from "@/components/motion/CountUp";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";

export default function QuickStats() {
  // Mock data — will be replaced with real Firestore queries
  const stats = [
    { ...mockDashboardStats[0], href: "/listings" },
    { ...mockDashboardStats[1], href: "/applications" },
    { ...mockDashboardStats[2], href: "/matches" },
    { ...mockDashboardStats[3], href: "/saved" },
  ];

  return (
    <AnimatedList>
      <div data-demo="dashboard-stats" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          // Parse numeric value for CountUp
          const numericValue = typeof stat.value === 'number' ? stat.value : parseInt(stat.value.toString(), 10);
          const valueComponent = !isNaN(numericValue) ? (
            <CountUp end={numericValue} />
          ) : stat.value;

          return (
            <AnimatedItem key={stat.label}>
              <StatCard
                label={stat.label}
                value={valueComponent}
                subtitle={stat.subtitle}
                trend={stat.trend}
                href={stat.href}
              />
            </AnimatedItem>
          );
        })}
      </div>
    </AnimatedList>
  );
}
