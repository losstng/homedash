"use client";

import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import StatCard from "@/components/ui/StatCard";
import CountUp from "@/components/motion/CountUp";
import FadeIn from "@/components/motion/FadeIn";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";
import { mockAdminStats, recentActivity } from "@/mocks/admin";
import { timeAgo } from "@/lib/date";

const quickActions = [
  { label: "View Users", href: "/admin/users" },
  { label: "Scam Queue", href: "/admin/scam-review" },
  { label: "Scraping Status", href: "/admin/scraping" },
  { label: "AI Monitoring", href: "/admin/ai-monitoring" },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <PageHeader
          title="Admin Dashboard"
          subtitle="Overview of platform metrics and activity"
        />
      </div>

      {/* Stats Grid */}
      <AnimatedList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockAdminStats.map((stat) => (
          <AnimatedItem key={stat.label}>
            <StatCard
              label={stat.label}
              value={
                typeof stat.value === "number" ? (
                  <CountUp end={stat.value} />
                ) : (
                  stat.value
                )
              }
              subtitle={stat.subtitle}
              trend={stat.trend}
            />
          </AnimatedItem>
        ))}
      </AnimatedList>

      {/* Recent Activity */}
      <FadeIn delay={0.2}>
        <div className="mt-8">
          <h2 className="text-lg font-bold text-primary-900 mb-4">Recent Activity</h2>
          <Card padding="md">
            <ul className="space-y-3">
              {recentActivity.map((event, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-primary-500 shrink-0" />
                  <span className="text-sm text-primary-900 flex-1">{event.text}</span>
                  <span className="text-xs text-gray-500 shrink-0">{timeAgo(event.date)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </FadeIn>

      {/* Quick Actions */}
      <FadeIn delay={0.3}>
        <div className="mt-8">
          <h2 className="text-lg font-bold text-primary-900 mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => (
              <Link key={action.href} href={action.href}>
                <Button variant="outline" size="md">
                  {action.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
